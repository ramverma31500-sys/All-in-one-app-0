import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_WORLD_CITY_IDS } from '../data/worldCities';
import {
  cancelNativeAlarm,
  isAndroidNativeBridgeAvailable,
  scheduleNativeAlarm,
} from '../utils/androidBridge';
import {
  AlertToneId,
  sendLocalDeviceNotification,
  stopDeviceVibration,
  timeAudio,
  triggerDeviceVibration,
} from '../utils/timeAudio';

const STORAGE_KEY = 'aio_time_tools_v1';

export interface StopwatchLap {
  id: string;
  number: number;
  lapMs: number;
  totalMs: number;
}

export interface StopwatchState {
  accumulatedMs: number;
  startedAt: number | null;
  laps: StopwatchLap[];
  showMilliseconds: boolean;
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerState {
  presetDurationMs: number;
  remainingBeforeRunMs: number;
  endAt: number | null;
  status: TimerStatus;
  soundEnabled: boolean;
  tone: AlertToneId;
}

export interface AlarmItem {
  id: string;
  hour: number; // 0-23
  minute: number; // 0-59
  label: string;
  enabled: boolean;
  repeatDays: number[]; // 0 (Sun) - 6 (Sat); empty = once
  tone: AlertToneId;
  vibrate: boolean;
  snoozedUntil: number | null;
  lastTriggeredKey?: string;
}

export interface WorldClockSettings {
  pinnedCityIds: string[];
  showSeconds: boolean;
}

export interface TimeToolsPersistedData {
  stopwatch: StopwatchState;
  timer: TimerState;
  alarms: AlarmItem[];
  alarmSnoozeMinutes: number;
  worldClock: WorldClockSettings;
}

export interface RingingAlert {
  kind: 'alarm' | 'timer';
  id: string;
  title: string;
  subtitle: string;
  tone: AlertToneId;
  vibrate: boolean;
}

const DEFAULT_DATA: TimeToolsPersistedData = {
  stopwatch: {
    accumulatedMs: 0,
    startedAt: null,
    laps: [],
    showMilliseconds: false,
  },
  timer: {
    presetDurationMs: 5 * 60 * 1000,
    remainingBeforeRunMs: 5 * 60 * 1000,
    endAt: null,
    status: 'idle',
    soundEnabled: true,
    tone: 'chime',
  },
  alarms: [
    {
      id: 'default-morning',
      hour: 7,
      minute: 0,
      label: 'Morning Wake Up',
      enabled: false,
      repeatDays: [1, 2, 3, 4, 5],
      tone: 'chime',
      vibrate: true,
      snoozedUntil: null,
    },
  ],
  alarmSnoozeMinutes: 5,
  worldClock: {
    pinnedCityIds: DEFAULT_WORLD_CITY_IDS,
    showSeconds: true,
  },
};

function loadPersistedData(): TimeToolsPersistedData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as Partial<TimeToolsPersistedData>;

    const timer = { ...DEFAULT_DATA.timer, ...(parsed.timer || {}) };
    // If a timer completed while closed, reset endAt cleanly
    if (timer.status === 'running' && timer.endAt && timer.endAt <= Date.now()) {
      timer.status = 'completed';
      timer.remainingBeforeRunMs = 0;
      timer.endAt = null;
    }

    return {
      stopwatch: { ...DEFAULT_DATA.stopwatch, ...(parsed.stopwatch || {}) },
      timer,
      alarms: Array.isArray(parsed.alarms) ? parsed.alarms : DEFAULT_DATA.alarms,
      alarmSnoozeMinutes:
        typeof parsed.alarmSnoozeMinutes === 'number' && parsed.alarmSnoozeMinutes >= 1
          ? parsed.alarmSnoozeMinutes
          : 5,
      worldClock: {
        pinnedCityIds:
          Array.isArray(parsed.worldClock?.pinnedCityIds) && parsed.worldClock.pinnedCityIds.length > 0
            ? parsed.worldClock.pinnedCityIds
            : DEFAULT_WORLD_CITY_IDS,
        showSeconds:
          typeof parsed.worldClock?.showSeconds === 'boolean'
            ? parsed.worldClock.showSeconds
            : true,
      },
    };
  } catch {
    return DEFAULT_DATA;
  }
}

interface TimeToolsContextValue {
  data: TimeToolsPersistedData;
  ringingAlert: RingingAlert | null;
  // Stopwatch
  startStopwatch: () => void;
  pauseStopwatch: () => void;
  resumeStopwatch: () => void;
  resetStopwatch: () => void;
  lapStopwatch: () => void;
  toggleStopwatchPrecision: () => void;
  // Timer
  setTimerDuration: (ms: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: () => void;
  addOneMinuteToTimer: () => void;
  setTimerSoundEnabled: (enabled: boolean) => void;
  setTimerTone: (tone: AlertToneId) => void;
  // Alarms
  addAlarm: (alarm: Omit<AlarmItem, 'id' | 'snoozedUntil' | 'lastTriggeredKey'>) => void;
  updateAlarm: (id: string, patch: Partial<AlarmItem>) => void;
  toggleAlarm: (id: string) => void;
  deleteAlarm: (id: string) => void;
  setAlarmSnoozeMinutes: (mins: number) => void;
  // World Clock
  addWorldCity: (cityId: string) => void;
  removeWorldCity: (cityId: string) => void;
  toggleWorldClockSeconds: () => void;
  // Ringing control
  dismissRinging: () => void;
  snoozeRinging: () => void;
  // Reset all
  clearAllTimeToolsData: () => void;
}

const TimeToolsContext = createContext<TimeToolsContextValue | null>(null);

export const TimeToolsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<TimeToolsPersistedData>(() => loadPersistedData());
  const [ringingAlert, setRingingAlert] = useState<RingingAlert | null>(null);
  const dataRef = useRef(data);
  dataRef.current = data;
  const scheduledNativeAlarmIdsRef = useRef<Set<string>>(new Set());

  // Save to localStorage whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  // Sync active alarms and running timer with native Android AlarmManager (for background/lock-screen alerts)
  useEffect(() => {
    if (!isAndroidNativeBridgeAvailable()) return;

    const nowMs = Date.now();
    const desired = new Map<string, { triggerAtMs: number; title: string; body: string }>();

    for (const alarm of data.alarms) {
      if (!alarm.enabled) continue;
      let triggerAtMs: number | null = null;
      if (alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs) {
        triggerAtMs = alarm.snoozedUntil;
      } else {
        for (let offset = 0; offset <= 7; offset += 1) {
          const candidate = new Date(nowMs);
          candidate.setDate(candidate.getDate() + offset);
          candidate.setHours(alarm.hour, alarm.minute, 0, 0);
          const candidateMs = candidate.getTime();
          if (candidateMs <= nowMs) continue;
          const minuteKey = `${candidate.getFullYear()}-${candidate.getMonth()}-${candidate.getDate()}-${candidate.getHours()}:${candidate.getMinutes()}`;
          if (alarm.lastTriggeredKey === minuteKey) continue;
          if (alarm.repeatDays.length === 0 || alarm.repeatDays.includes(candidate.getDay())) {
            triggerAtMs = candidateMs;
            break;
          }
        }
      }

      if (triggerAtMs !== null) {
        const hh = alarm.hour.toString().padStart(2, '0');
        const mm = alarm.minute.toString().padStart(2, '0');
        desired.set(`alarm-${alarm.id}`, {
          triggerAtMs,
          title: alarm.label.trim() || 'ALL IN ONE APP Alarm',
          body:
            alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs
              ? `Snoozed alarm (${hh}:${mm})`
              : `Scheduled alarm for ${hh}:${mm}`,
        });
      }
    }

    if (data.timer.status === 'running' && data.timer.endAt !== null && data.timer.endAt > nowMs) {
      desired.set('timer-countdown', {
        triggerAtMs: data.timer.endAt,
        title: 'Timer Finished',
        body: 'Your countdown timer has ended.',
      });
    }

    for (const prevId of scheduledNativeAlarmIdsRef.current) {
      if (!desired.has(prevId)) {
        cancelNativeAlarm(prevId);
      }
    }

    for (const [id, entry] of desired.entries()) {
      scheduleNativeAlarm(id, entry.triggerAtMs, entry.title, entry.body);
    }

    scheduledNativeAlarmIdsRef.current = new Set(desired.keys());
  }, [data.alarms, data.timer]);

  const stopAlertOutputs = useCallback(() => {
    timeAudio.stopLoop();
    stopDeviceVibration();
  }, []);

  const triggerRing = useCallback((alert: RingingAlert, playAudio: boolean) => {
    setRingingAlert(alert);
    if (playAudio) {
      timeAudio.startLoop(alert.tone);
    }
    if (alert.vibrate) {
      triggerDeviceVibration([320, 140, 320, 140, 320]);
    }
    void sendLocalDeviceNotification(alert.title, alert.subtitle, `aio-${alert.kind}-${alert.id}`);
  }, []);

  // Background checker for running Timer completion & active Alarms
  useEffect(() => {
    const checkTick = () => {
      const current = dataRef.current;
      const nowMs = Date.now();
      const nowDate = new Date(nowMs);

      // 1. Check Timer completion
      if (current.timer.status === 'running' && current.timer.endAt !== null && nowMs >= current.timer.endAt) {
        setData((prev) => {
          if (prev.timer.status !== 'running') return prev;
          return {
            ...prev,
            timer: {
              ...prev.timer,
              remainingBeforeRunMs: 0,
              endAt: null,
              status: 'completed',
            },
          };
        });
        triggerRing(
          {
            kind: 'timer',
            id: 'countdown-timer',
            title: 'Timer Finished',
            subtitle: 'Your countdown timer has ended.',
            tone: current.timer.tone,
            vibrate: true,
          },
          current.timer.soundEnabled
        );
      }

      // 2. Check Alarms (minute precision + snooze timestamps)
      const minuteKey = `${nowDate.getFullYear()}-${nowDate.getMonth()}-${nowDate.getDate()}-${nowDate.getHours()}:${nowDate.getMinutes()}`;
      const dayOfWeek = nowDate.getDay();
      const hr = nowDate.getHours();
      const min = nowDate.getMinutes();

      for (const alarm of current.alarms) {
        if (!alarm.enabled) continue;

        const isSnoozeDue = alarm.snoozedUntil !== null && nowMs >= alarm.snoozedUntil;
        const isRegularDue =
          alarm.hour === hr &&
          alarm.minute === min &&
          alarm.lastTriggeredKey !== minuteKey &&
          (alarm.repeatDays.length === 0 || alarm.repeatDays.includes(dayOfWeek));

        if (isSnoozeDue || isRegularDue) {
          const timeStr = `${hr.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
          setData((prev) => ({
            ...prev,
            alarms: prev.alarms.map((a) => {
              if (a.id !== alarm.id) return a;
              const isOneTime = a.repeatDays.length === 0 && !isSnoozeDue;
              return {
                ...a,
                snoozedUntil: null,
                lastTriggeredKey: minuteKey,
                enabled: isOneTime ? false : a.enabled,
              };
            }),
          }));
          triggerRing(
            {
              kind: 'alarm',
              id: alarm.id,
              title: alarm.label.trim() || 'Alarm',
              subtitle: isSnoozeDue ? `Snoozed alarm (${timeStr})` : `Scheduled alarm for ${timeStr}`,
              tone: alarm.tone,
              vibrate: alarm.vibrate,
            },
            true
          );
          break;
        }
      }
    };

    const interval = window.setInterval(checkTick, 500);
    return () => window.clearInterval(interval);
  }, [triggerRing]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      stopAlertOutputs();
    };
  }, [stopAlertOutputs]);

  // ---- STOPWATCH ----
  const startStopwatch = useCallback(() => {
    setData((prev) => {
      if (prev.stopwatch.startedAt !== null) return prev;
      return {
        ...prev,
        stopwatch: {
          ...prev.stopwatch,
          startedAt: Date.now(),
        },
      };
    });
  }, []);

  const pauseStopwatch = useCallback(() => {
    setData((prev) => {
      if (prev.stopwatch.startedAt === null) return prev;
      const elapsed = prev.stopwatch.accumulatedMs + (Date.now() - prev.stopwatch.startedAt);
      return {
        ...prev,
        stopwatch: {
          ...prev.stopwatch,
          accumulatedMs: elapsed,
          startedAt: null,
        },
      };
    });
  }, []);

  const resumeStopwatch = useCallback(() => {
    startStopwatch();
  }, [startStopwatch]);

  const resetStopwatch = useCallback(() => {
    setData((prev) => ({
      ...prev,
      stopwatch: {
        ...prev.stopwatch,
        accumulatedMs: 0,
        startedAt: null,
        laps: [],
      },
    }));
  }, []);

  const lapStopwatch = useCallback(() => {
    setData((prev) => {
      const now = Date.now();
      const totalMs =
        prev.stopwatch.accumulatedMs +
        (prev.stopwatch.startedAt !== null ? now - prev.stopwatch.startedAt : 0);
      if (totalMs <= 0) return prev;
      const previousTotal = prev.stopwatch.laps.length > 0 ? prev.stopwatch.laps[0].totalMs : 0;
      const lapMs = Math.max(0, totalMs - previousTotal);
      const nextLap: StopwatchLap = {
        id: `${now}_${Math.random().toString(36).slice(2, 6)}`,
        number: prev.stopwatch.laps.length + 1,
        lapMs,
        totalMs,
      };
      return {
        ...prev,
        stopwatch: {
          ...prev.stopwatch,
          laps: [nextLap, ...prev.stopwatch.laps],
        },
      };
    });
  }, []);

  const toggleStopwatchPrecision = useCallback(() => {
    setData((prev) => ({
      ...prev,
      stopwatch: {
        ...prev.stopwatch,
        showMilliseconds: !prev.stopwatch.showMilliseconds,
      },
    }));
  }, []);

  // ---- TIMER ----
  const setTimerDuration = useCallback(
    (ms: number) => {
      const safeMs = Math.max(1000, Math.min(ms, 24 * 60 * 60 * 1000 - 1000));
      stopAlertOutputs();
      setRingingAlert((curr) => (curr?.kind === 'timer' ? null : curr));
      setData((prev) => ({
        ...prev,
        timer: {
          ...prev.timer,
          presetDurationMs: safeMs,
          remainingBeforeRunMs: safeMs,
          endAt: null,
          status: 'idle',
        },
      }));
    },
    [stopAlertOutputs]
  );

  const startTimer = useCallback(() => {
    stopAlertOutputs();
    setRingingAlert((curr) => (curr?.kind === 'timer' ? null : curr));
    setData((prev) => {
      const baseMs =
        prev.timer.status === 'idle' || prev.timer.status === 'completed'
          ? prev.timer.presetDurationMs
          : prev.timer.remainingBeforeRunMs;
      if (baseMs <= 0) return prev;
      return {
        ...prev,
        timer: {
          ...prev.timer,
          remainingBeforeRunMs: baseMs,
          endAt: Date.now() + baseMs,
          status: 'running',
        },
      };
    });
  }, [stopAlertOutputs]);

  const pauseTimer = useCallback(() => {
    setData((prev) => {
      if (prev.timer.status !== 'running' || prev.timer.endAt === null) return prev;
      const rem = Math.max(0, prev.timer.endAt - Date.now());
      return {
        ...prev,
        timer: {
          ...prev.timer,
          remainingBeforeRunMs: rem,
          endAt: null,
          status: 'paused',
        },
      };
    });
  }, []);

  const resumeTimer = useCallback(() => {
    setData((prev) => {
      if (prev.timer.status !== 'paused' || prev.timer.remainingBeforeRunMs <= 0) return prev;
      return {
        ...prev,
        timer: {
          ...prev.timer,
          endAt: Date.now() + prev.timer.remainingBeforeRunMs,
          status: 'running',
        },
      };
    });
  }, []);

  const resetTimer = useCallback(() => {
    stopAlertOutputs();
    setRingingAlert((curr) => (curr?.kind === 'timer' ? null : curr));
    setData((prev) => ({
      ...prev,
      timer: {
        ...prev.timer,
        remainingBeforeRunMs: prev.timer.presetDurationMs,
        endAt: null,
        status: 'idle',
      },
    }));
  }, [stopAlertOutputs]);

  const addOneMinuteToTimer = useCallback(() => {
    setData((prev) => {
      const addMs = 60 * 1000;
      if (prev.timer.status === 'running' && prev.timer.endAt !== null) {
        return {
          ...prev,
          timer: {
            ...prev.timer,
            endAt: prev.timer.endAt + addMs,
            presetDurationMs: prev.timer.presetDurationMs + addMs,
          },
        };
      }
      if (prev.timer.status === 'paused') {
        return {
          ...prev,
          timer: {
            ...prev.timer,
            remainingBeforeRunMs: prev.timer.remainingBeforeRunMs + addMs,
            presetDurationMs: prev.timer.presetDurationMs + addMs,
          },
        };
      }
      return prev;
    });
  }, []);

  const setTimerSoundEnabled = useCallback((enabled: boolean) => {
    setData((prev) => ({
      ...prev,
      timer: { ...prev.timer, soundEnabled: enabled },
    }));
  }, []);

  const setTimerTone = useCallback((tone: AlertToneId) => {
    setData((prev) => ({
      ...prev,
      timer: { ...prev.timer, tone },
    }));
  }, []);

  // ---- ALARMS ----
  const addAlarm = useCallback(
    (alarm: Omit<AlarmItem, 'id' | 'snoozedUntil' | 'lastTriggeredKey'>) => {
      const newAlarm: AlarmItem = {
        ...alarm,
        id: `alarm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        snoozedUntil: null,
      };
      setData((prev) => ({
        ...prev,
        alarms: [...prev.alarms, newAlarm].sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute)),
      }));
    },
    []
  );

  const updateAlarm = useCallback((id: string, patch: Partial<AlarmItem>) => {
    setData((prev) => ({
      ...prev,
      alarms: prev.alarms
        .map((a) => (a.id === id ? { ...a, ...patch, snoozedUntil: null } : a))
        .sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute)),
    }));
  }, []);

  const toggleAlarm = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      alarms: prev.alarms.map((a) =>
        a.id === id ? { ...a, enabled: !a.enabled, snoozedUntil: null } : a
      ),
    }));
  }, []);

  const deleteAlarm = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      alarms: prev.alarms.filter((a) => a.id !== id),
    }));
  }, []);

  const setAlarmSnoozeMinutes = useCallback((mins: number) => {
    setData((prev) => ({
      ...prev,
      alarmSnoozeMinutes: Math.max(1, Math.min(30, mins)),
    }));
  }, []);

  // ---- WORLD CLOCK ----
  const addWorldCity = useCallback((cityId: string) => {
    setData((prev) => {
      if (prev.worldClock.pinnedCityIds.includes(cityId)) return prev;
      return {
        ...prev,
        worldClock: {
          ...prev.worldClock,
          pinnedCityIds: [...prev.worldClock.pinnedCityIds, cityId],
        },
      };
    });
  }, []);

  const removeWorldCity = useCallback((cityId: string) => {
    setData((prev) => ({
      ...prev,
      worldClock: {
        ...prev.worldClock,
        pinnedCityIds: prev.worldClock.pinnedCityIds.filter((id) => id !== cityId),
      },
    }));
  }, []);

  const toggleWorldClockSeconds = useCallback(() => {
    setData((prev) => ({
      ...prev,
      worldClock: {
        ...prev.worldClock,
        showSeconds: !prev.worldClock.showSeconds,
      },
    }));
  }, []);

  // ---- RINGING CONTROL ----
  const dismissRinging = useCallback(() => {
    stopAlertOutputs();
    const active = ringingAlert;
    setRingingAlert(null);
    if (active?.kind === 'timer') {
      setData((prev) => ({
        ...prev,
        timer: {
          ...prev.timer,
          status: 'idle',
          remainingBeforeRunMs: prev.timer.presetDurationMs,
          endAt: null,
        },
      }));
    }
  }, [ringingAlert, stopAlertOutputs]);

  const snoozeRinging = useCallback(() => {
    const active = ringingAlert;
    stopAlertOutputs();
    setRingingAlert(null);
    if (active?.kind === 'alarm') {
      const snoozeMs = dataRef.current.alarmSnoozeMinutes * 60 * 1000;
      setData((prev) => ({
        ...prev,
        alarms: prev.alarms.map((a) =>
          a.id === active.id ? { ...a, enabled: true, snoozedUntil: Date.now() + snoozeMs } : a
        ),
      }));
    }
  }, [ringingAlert, stopAlertOutputs]);

  const clearAllTimeToolsData = useCallback(() => {
    stopAlertOutputs();
    setRingingAlert(null);
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_DATA);
  }, [stopAlertOutputs]);

  return (
    <TimeToolsContext.Provider
      value={{
        data,
        ringingAlert,
        startStopwatch,
        pauseStopwatch,
        resumeStopwatch,
        resetStopwatch,
        lapStopwatch,
        toggleStopwatchPrecision,
        setTimerDuration,
        startTimer,
        pauseTimer,
        resumeTimer,
        resetTimer,
        addOneMinuteToTimer,
        setTimerSoundEnabled,
        setTimerTone,
        addAlarm,
        updateAlarm,
        toggleAlarm,
        deleteAlarm,
        setAlarmSnoozeMinutes,
        addWorldCity,
        removeWorldCity,
        toggleWorldClockSeconds,
        dismissRinging,
        snoozeRinging,
        clearAllTimeToolsData,
      }}
    >
      {children}
    </TimeToolsContext.Provider>
  );
};

export function useTimeTools() {
  const ctx = useContext(TimeToolsContext);
  if (!ctx) {
    throw new Error('useTimeTools must be used inside TimeToolsProvider');
  }
  return ctx;
}
