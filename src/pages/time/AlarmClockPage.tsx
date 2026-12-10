import React, { useEffect, useState } from 'react';
import {
  AlarmClock,
  ArrowLeft,
  Bell,
  BellOff,
  Edit3,
  Plus,
  Trash2,
  Vibrate,
  Volume2,
  X,
} from 'lucide-react';
import { AlarmItem, useTimeTools } from '../../contexts/TimeToolsContext';
import { ClockFormat } from '../../types/app';
import {
  AlertToneId,
  getLocalNotificationPermission,
  requestLocalNotificationPermission,
  sendLocalDeviceNotification,
  timeAudio,
} from '../../utils/timeAudio';

interface AlarmClockPageProps {
  clockFormat: ClockFormat;
  onBack: () => void;
}

const WEEKDAYS = [
  { id: 0, short: 'Su' },
  { id: 1, short: 'Mo' },
  { id: 2, short: 'Tu' },
  { id: 3, short: 'We' },
  { id: 4, short: 'Th' },
  { id: 5, short: 'Fr' },
  { id: 6, short: 'Sa' },
];

const TONES: { id: AlertToneId; label: string }[] = [
  { id: 'chime', label: 'Gentle Chime' },
  { id: 'bell', label: 'Classic Bell' },
  { id: 'pulse', label: 'Crisp Pulse' },
];

function formatAlarmTime(hour: number, minute: number, clockFormat: ClockFormat) {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  if (clockFormat === '24h') {
    return {
      time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
      period: '',
    };
  }
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 || 12;
  return {
    time: `${h12.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
    period,
  };
}

function formatRepeatSummary(days: number[]): string {
  if (days.length === 0) return 'Once';
  if (days.length === 7) return 'Every day';
  const sorted = [...days].sort((a, b) => a - b);
  if (sorted.join(',') === '1,2,3,4,5') return 'Weekdays';
  if (sorted.join(',') === '0,6') return 'Weekends';
  return sorted.map((d) => WEEKDAYS.find((w) => w.id === d)?.short || '').join(' ');
}

function getNextAlarmMs(alarm: AlarmItem, nowMs: number): number | null {
  if (!alarm.enabled) return null;
  if (alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs) {
    return alarm.snoozedUntil;
  }
  const now = new Date(nowMs);
  for (let offset = 0; offset <= 7; offset += 1) {
    const candidate = new Date(now);
    candidate.setDate(now.getDate() + offset);
    candidate.setHours(alarm.hour, alarm.minute, 0, 0);
    if (candidate.getTime() <= nowMs) continue;
    if (alarm.repeatDays.length === 0 || alarm.repeatDays.includes(candidate.getDay())) {
      return candidate.getTime();
    }
  }
  return null;
}

function formatCountdownUntil(targetMs: number, nowMs: number): string {
  const diffMin = Math.max(1, Math.ceil((targetMs - nowMs) / 60000));
  const days = Math.floor(diffMin / (24 * 60));
  const hrs = Math.floor((diffMin % (24 * 60)) / 60);
  const mins = diffMin % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hrs > 0) parts.push(`${hrs}h`);
  if (mins > 0 || parts.length === 0) parts.push(`${mins}m`);
  return `in ${parts.join(' ')}`;
}

export const AlarmClockPage: React.FC<AlarmClockPageProps> = ({ clockFormat, onBack }) => {
  const {
    data,
    addAlarm,
    updateAlarm,
    toggleAlarm,
    deleteAlarm,
    setAlarmSnoozeMinutes,
  } = useTimeTools();

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [notifPermission, setNotifPermission] = useState(() => getLocalNotificationPermission());

  // Modal state for creating / editing alarms
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [timeInput, setTimeInput] = useState('07:30');
  const [labelInput, setLabelInput] = useState('');
  const [repeatDays, setRepeatDays] = useState<number[]>([]);
  const [toneInput, setToneInput] = useState<AlertToneId>('chime');
  const [vibrateInput, setVibrateInput] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Ensure phone notification permission is requested when entering Alarm Clock
  useEffect(() => {
    if (getLocalNotificationPermission() === 'default') {
      void requestLocalNotificationPermission().then((res) => setNotifPermission(res));
    }
    const syncPerm = () => setNotifPermission(getLocalNotificationPermission());
    window.addEventListener('focus', syncPerm);
    return () => window.removeEventListener('focus', syncPerm);
  }, []);

  const ensureNotificationPermission = async () => {
    if (getLocalNotificationPermission() === 'default') {
      const res = await requestLocalNotificationPermission();
      setNotifPermission(res);
    }
  };

  const openCreateModal = () => {
    void ensureNotificationPermission();
    const soon = new Date(Date.now() + 60 * 60 * 1000);
    const hh = soon.getHours().toString().padStart(2, '0');
    const mm = soon.getMinutes().toString().padStart(2, '0');
    setEditingId(null);
    setTimeInput(`${hh}:${mm}`);
    setLabelInput('');
    setRepeatDays([]);
    setToneInput('chime');
    setVibrateInput(true);
    setEditorOpen(true);
  };

  const openEditModal = (alarm: AlarmItem) => {
    setEditingId(alarm.id);
    setTimeInput(
      `${alarm.hour.toString().padStart(2, '0')}:${alarm.minute.toString().padStart(2, '0')}`
    );
    setLabelInput(alarm.label);
    setRepeatDays(alarm.repeatDays);
    setToneInput(alarm.tone);
    setVibrateInput(alarm.vibrate);
    setEditorOpen(true);
  };

  const handleSaveAlarm = async (e: React.FormEvent) => {
    e.preventDefault();
    await ensureNotificationPermission();

    const [hStr, mStr] = timeInput.split(':');
    const parsedH = parseInt(hStr ?? '', 10);
    const parsedM = parseInt(mStr ?? '', 10);
    const hour = Number.isFinite(parsedH) ? Math.max(0, Math.min(23, parsedH)) : 7;
    const minute = Number.isFinite(parsedM) ? Math.max(0, Math.min(59, parsedM)) : 0;

    if (editingId) {
      updateAlarm(editingId, {
        hour,
        minute,
        label: labelInput.trim(),
        repeatDays,
        tone: toneInput,
        vibrate: vibrateInput,
        enabled: true,
      });
    } else {
      addAlarm({
        hour,
        minute,
        label: labelInput.trim(),
        enabled: true,
        repeatDays,
        tone: toneInput,
        vibrate: vibrateInput,
      });
    }

    if (getLocalNotificationPermission() === 'granted') {
      const { time, period } = formatAlarmTime(hour, minute, clockFormat);
      void sendLocalDeviceNotification(
        'Alarm Set',
        `${labelInput.trim() || 'Alarm'} scheduled for ${time}${period ? ` ${period}` : ''}`,
        'aio-alarm-scheduled'
      );
    }
    setEditorOpen(false);
  };

  const handleToggleAlarm = (alarm: AlarmItem) => {
    if (!alarm.enabled) {
      void ensureNotificationPermission();
    }
    toggleAlarm(alarm.id);
  };

  const toggleRepeatDay = (dayId: number) => {
    setRepeatDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId].sort((a, b) => a - b)
    );
  };

  const handleRequestNotifications = async () => {
    const res = await requestLocalNotificationPermission();
    setNotifPermission(res);
    if (res === 'granted') {
      void sendLocalDeviceNotification(
        'Alarm Notifications Enabled',
        'Your alarms will show directly on your phone.',
        'aio-alarm-notif-ready'
      );
    }
  };

  const handleTestPhoneNotification = () => {
    void sendLocalDeviceNotification(
      'Alarm Notification Test',
      'Direct phone notification is working for your alarms.',
      `aio-alarm-test-${Date.now()}`
    );
  };

  const nextUpcomingMs = data.alarms
    .map((a) => getNextAlarmMs(a, nowMs))
    .filter((v): v is number => v !== null)
    .sort((a, b) => a - b)[0];

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 shadow-sm hover:border-accent-400 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Time Tools</span>
        </button>

        <button
          type="button"
          onClick={openCreateModal}
          className="min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Add Alarm</span>
        </button>
      </div>

      {/* Next Alarm Summary + Local Device Notification Banner */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
              <AlarmClock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
                Next Scheduled Alarm
              </p>
              <h2 className="text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                {nextUpcomingMs
                  ? `Rings ${formatCountdownUntil(nextUpcomingMs, nowMs)}`
                  : 'All alarms are off'}
              </h2>
            </div>
          </div>

          {/* Snooze Duration Preference (saved locally) */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
              Snooze:
            </span>
            {[5, 10, 15].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => setAlarmSnoozeMinutes(mins)}
                className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold font-mono-tabular transition ${
                  data.alarmSnoozeMinutes === mins
                    ? 'bg-accent-300 text-[#111311]'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>

        {/* Local Device Notification Row */}
        <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {notifPermission === 'granted' ? (
              <Bell className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
            ) : (
              <BellOff className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            )}
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              {notifPermission === 'granted'
                ? 'Local device notifications & offline alarm sound are active.'
                : notifPermission === 'denied'
                  ? 'Browser notifications blocked. In-app sound & vibration remain active while open.'
                  : notifPermission === 'unsupported'
                    ? 'In-app sound & vibration alarms work offline while app is open.'
                    : 'Allow local device notifications for alarm alerts.'}
            </p>
          </div>

          {notifPermission === 'granted' ? (
            <button
              type="button"
              onClick={handleTestPhoneNotification}
              className="min-h-[36px] px-3.5 rounded-xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-xs font-bold shrink-0"
            >
              Test Notification
            </button>
          ) : notifPermission === 'denied' ? (
            <button
              type="button"
              onClick={() => setNotifPermission(getLocalNotificationPermission())}
              className="min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/[0.1] text-xs font-bold shrink-0"
            >
              Re-check
            </button>
          ) : (
            notifPermission === 'default' && (
              <button
                type="button"
                onClick={handleRequestNotifications}
                className="min-h-[36px] px-3.5 rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-bold shrink-0"
              >
                Enable Notifications
              </button>
            )
          )}
        </div>
      </section>

      {/* Alarms List */}
      <section className="space-y-3">
        {data.alarms.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
            <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
              No alarms set
            </p>
            <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
              Tap Add Alarm above to create a local offline alarm.
            </p>
            <button
              type="button"
              onClick={openCreateModal}
              className="mt-4 min-h-[42px] px-5 rounded-2xl bg-accent-300 text-[#111311] text-xs font-extrabold"
            >
              Add Alarm
            </button>
          </div>
        ) : (
          data.alarms.map((alarm) => {
            const { time, period } = formatAlarmTime(alarm.hour, alarm.minute, clockFormat);
            const isSnoozed = alarm.snoozedUntil !== null && alarm.snoozedUntil > nowMs;
            return (
              <div
                key={alarm.id}
                className={`rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border transition ${
                  alarm.enabled
                    ? 'border-accent-400/50'
                    : 'border-black/[0.04] dark:border-white/[0.06] opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openEditModal(alarm)}
                    className="text-left min-w-0 flex-1"
                  >
                    <div className="flex items-baseline gap-1.5 font-mono-tabular">
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                        {time}
                      </span>
                      {period && (
                        <span className="text-sm font-bold text-[#646A63] dark:text-[#9BA399]">
                          {period}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#646A63] dark:text-[#9BA399]">
                      <span className="font-bold text-[#111311] dark:text-[#F4F6F3]">
                        {alarm.label || 'Alarm'}
                      </span>
                      <span>·</span>
                      <span>{formatRepeatSummary(alarm.repeatDays)}</span>
                      {isSnoozed && (
                        <span className="px-2 py-0.5 rounded-lg bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 font-bold">
                          Snoozed
                        </span>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(alarm)}
                      aria-label="Edit alarm"
                      className="h-10 w-10 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white flex items-center justify-center transition"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteAlarm(alarm.id)}
                      aria-label="Delete alarm"
                      className="h-10 w-10 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                    {/* Toggle Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={alarm.enabled}
                      aria-label={`Toggle ${alarm.label || 'alarm'}`}
                      onClick={() => handleToggleAlarm(alarm)}
                      className={`relative h-8 w-14 rounded-full p-1 transition-colors ${
                        alarm.enabled ? 'bg-accent-300' : 'bg-[#D8DCD4] dark:bg-[#2E352D]'
                      }`}
                    >
                      <span
                        className={`block h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                          alarm.enabled ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Add / Edit Alarm Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setEditorOpen(false)}
        >
          <form
            onSubmit={handleSaveAlarm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-2xl border border-black/5 dark:border-white/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                {editingId ? 'Edit Alarm' : 'New Alarm'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close alarm dialog"
                className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1.5">
                Alarm Time
              </label>
              <input
                type="time"
                required
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                className="w-full min-h-[54px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1.5">
                Label
              </label>
              <input
                type="text"
                maxLength={40}
                placeholder="e.g. Morning Walk, Medicine"
                value={labelInput}
                onChange={(e) => setLabelInput(e.target.value)}
                className="w-full min-h-[46px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:outline-none focus:ring-2 focus:ring-accent-300"
              />
            </div>

            <div>
              <span className="block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1.5">
                Repeat Days ({formatRepeatSummary(repeatDays)})
              </span>
              <div className="grid grid-cols-7 gap-1.5">
                {WEEKDAYS.map((day) => {
                  const active = repeatDays.includes(day.id);
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => toggleRepeatDay(day.id)}
                      className={`min-h-[40px] rounded-xl text-xs font-bold transition ${
                        active
                          ? 'bg-accent-300 text-[#111311]'
                          : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                      }`}
                    >
                      {day.short}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
                  Alarm Sound
                </span>
                <button
                  type="button"
                  onClick={() => timeAudio.playPattern(toneInput)}
                  className="text-xs font-bold text-accent-600 dark:text-accent-300 inline-flex items-center gap-1"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {TONES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setToneInput(t.id);
                      timeAudio.playPattern(t.id);
                    }}
                    className={`min-h-[40px] px-2 rounded-xl text-xs font-bold transition ${
                      toneInput === t.id
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
              <div className="flex items-center gap-2">
                <Vibrate className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                <span className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3]">
                  Vibrate on ring
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={vibrateInput}
                onClick={() => setVibrateInput((v) => !v)}
                className={`relative h-7 w-12 rounded-full p-0.5 transition-colors ${
                  vibrateInput ? 'bg-accent-300' : 'bg-[#D8DCD4] dark:bg-[#2E352D]'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                    vibrateInput ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="flex-1 min-h-[46px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[46px] rounded-2xl bg-accent-300 hover:bg-accent-400 text-sm font-extrabold text-[#111311]"
              >
                Save Alarm
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
