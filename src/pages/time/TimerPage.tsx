import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellOff,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useTimeTools } from '../../contexts/TimeToolsContext';
import {
  AlertToneId,
  getLocalNotificationPermission,
  requestLocalNotificationPermission,
  timeAudio,
} from '../../utils/timeAudio';

interface TimerPageProps {
  onBack: () => void;
}

const PRESETS: { label: string; ms: number }[] = [
  { label: '1m', ms: 60 * 1000 },
  { label: '3m', ms: 3 * 60 * 1000 },
  { label: '5m', ms: 5 * 60 * 1000 },
  { label: '10m', ms: 10 * 60 * 1000 },
  { label: '15m', ms: 15 * 60 * 1000 },
  { label: '30m', ms: 30 * 60 * 1000 },
];

const TONE_LABELS: { id: AlertToneId; label: string }[] = [
  { id: 'chime', label: 'Gentle Chime' },
  { id: 'bell', label: 'Classic Bell' },
  { id: 'pulse', label: 'Crisp Pulse' },
];

function formatCountdown(ms: number) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return {
    hrs,
    mins,
    secs,
    formatted:
      hrs > 0
        ? `${hrs.toString().padStart(2, '0')}:${mins
            .toString()
            .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
        : `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`,
  };
}

export const TimerPage: React.FC<TimerPageProps> = ({ onBack }) => {
  const {
    data,
    setTimerDuration,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    addOneMinuteToTimer,
    setTimerSoundEnabled,
    setTimerTone,
    dismissRinging,
  } = useTimeTools();

  const { presetDurationMs, remainingBeforeRunMs, endAt, status, soundEnabled, tone } =
    data.timer;

  const [now, setNow] = useState(() => Date.now());
  const [notifPermission, setNotifPermission] = useState(() => getLocalNotificationPermission());

  const presetHrs = Math.floor(presetDurationMs / 3600000);
  const presetMins = Math.floor((presetDurationMs % 3600000) / 60000);
  const presetSecs = Math.floor((presetDurationMs % 60000) / 1000);

  const [hoursInput, setHoursInput] = useState(String(presetHrs));
  const [minutesInput, setMinutesInput] = useState(String(presetMins));
  const [secondsInput, setSecondsInput] = useState(String(presetSecs));

  useEffect(() => {
    setHoursInput(String(presetHrs));
    setMinutesInput(String(presetMins));
    setSecondsInput(String(presetSecs));
  }, [presetHrs, presetMins, presetSecs]);

  useEffect(() => {
    if (status !== 'running') return;
    const interval = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(interval);
  }, [status]);

  const remainingMs =
    status === 'running' && endAt !== null
      ? Math.max(0, endAt - now)
      : status === 'paused'
        ? remainingBeforeRunMs
        : status === 'completed'
          ? 0
          : presetDurationMs;

  const progressPct =
    presetDurationMs > 0 ? Math.max(0, Math.min(100, (remainingMs / presetDurationMs) * 100)) : 0;

  const { formatted } = formatCountdown(remainingMs);

  const clampNum = (raw: string, max: number) => {
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) ? Math.max(0, Math.min(max, parsed)) : 0;
  };

  const applyCustomInputs = (hRaw: string, mRaw: string, sRaw: string, commitZeroFallback = false) => {
    setHoursInput(hRaw);
    setMinutesInput(mRaw);
    setSecondsInput(sRaw);

    const safeH = clampNum(hRaw, 23);
    const safeM = clampNum(mRaw, 59);
    const safeS = clampNum(sRaw, 59);
    const totalMs = (safeH * 3600 + safeM * 60 + safeS) * 1000;
    if (totalMs >= 1000) {
      setTimerDuration(totalMs);
    } else if (commitZeroFallback) {
      setHoursInput(String(presetHrs));
      setMinutesInput(String(presetMins));
      setSecondsInput(String(presetSecs));
    }
  };

  const handleEnableNotifications = async () => {
    const res = await requestLocalNotificationPermission();
    setNotifPermission(res);
  };

  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progressPct / 100);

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

        <div className="flex items-center gap-2">
          {notifPermission !== 'unsupported' && (
            <button
              type="button"
              onClick={handleEnableNotifications}
              className={`min-h-[42px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 border transition ${
                notifPermission === 'granted'
                  ? 'bg-accent-100 dark:bg-accent-900 border-transparent text-accent-700 dark:text-accent-300'
                  : 'bg-white dark:bg-[#151815] border-black/[0.05] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3]'
              }`}
            >
              {notifPermission === 'granted' ? (
                <Bell className="h-3.5 w-3.5" />
              ) : (
                <BellOff className="h-3.5 w-3.5" />
              )}
              <span>
                {notifPermission === 'granted'
                  ? 'Alerts On'
                  : notifPermission === 'denied'
                    ? 'Alerts Blocked'
                    : 'Enable Alerts'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setTimerSoundEnabled(!soundEnabled)}
            aria-label={soundEnabled ? 'Mute timer sound' : 'Unmute timer sound'}
            className="h-[42px] w-[42px] rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shadow-sm"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-accent-600 dark:text-accent-300" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#646A63]" />
            )}
          </button>
        </div>
      </div>

      {/* Main Countdown Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.08] text-center">
        {/* Progress Ring & Digital Readout */}
        <div className="relative mx-auto w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 240 240" aria-hidden="true">
            <circle
              cx="120"
              cy="120"
              r={radius}
              className="fill-none stroke-[#F4F5F2] dark:stroke-[#1E221D]"
              strokeWidth="12"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              className={`fill-none transition-all duration-200 ${
                status === 'completed' ? 'stroke-rose-500' : 'stroke-accent-400'
              }`}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className={`text-xs font-bold mb-1 ${
                status === 'completed'
                  ? 'text-rose-600 dark:text-rose-400'
                  : status === 'running'
                    ? 'text-accent-600 dark:text-accent-300'
                    : 'text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              {status === 'completed'
                ? 'Time is up'
                : status === 'running'
                  ? 'Counting down'
                  : status === 'paused'
                    ? 'Paused'
                    : 'Ready'}
            </span>
            <span className="text-4xl sm:text-5xl font-extrabold font-mono-tabular tracking-tight text-[#111311] dark:text-[#F4F6F3]">
              {formatted}
            </span>
          </div>
        </div>

        {/* Control Buttons: Start / Pause / Resume / Reset */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {status === 'idle' && (
            <button
              type="button"
              onClick={startTimer}
              className="min-h-[50px] min-w-[144px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start</span>
            </button>
          )}

          {status === 'running' && (
            <>
              <button
                type="button"
                onClick={pauseTimer}
                className="min-h-[50px] min-w-[134px] px-6 rounded-2xl bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
              >
                <Pause className="h-4 w-4 fill-current" />
                <span>Pause</span>
              </button>

              <button
                type="button"
                onClick={addOneMinuteToTimer}
                className="min-h-[50px] px-4 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-sm font-bold inline-flex items-center gap-1.5 transition"
              >
                <Plus className="h-4 w-4" />
                <span>1 min</span>
              </button>
            </>
          )}

          {status === 'paused' && (
            <>
              <button
                type="button"
                onClick={resumeTimer}
                className="min-h-[50px] min-w-[144px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={addOneMinuteToTimer}
                className="min-h-[50px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center gap-1.5 transition"
              >
                <Plus className="h-4 w-4" />
                <span>1 min</span>
              </button>
            </>
          )}

          {status === 'completed' && (
            <button
              type="button"
              onClick={() => {
                dismissRinging();
                resetTimer();
              }}
              className="min-h-[50px] min-w-[160px] px-6 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Stop & Reset</span>
            </button>
          )}

          {(status === 'running' || status === 'paused') && (
            <button
              type="button"
              onClick={resetTimer}
              className="min-h-[50px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </section>

      {/* Duration Presets & Custom Picker (shown cleanly when idle) */}
      {status === 'idle' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
          <div>
            <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Quick Presets
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PRESETS.map((p) => {
                const active = presetDurationMs === p.ms;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setTimerDuration(p.ms)}
                    className={`min-h-[40px] px-4 rounded-2xl text-xs sm:text-sm font-bold font-mono-tabular transition ${
                      active
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#262C24]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-black/[0.05] dark:border-white/[0.06]">
            <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] mb-2.5">
              Custom Duration
            </h2>
            <div className="grid grid-cols-3 gap-3">
              <label className="block rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-center">
                <span className="block text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]">
                  Hours
                </span>
                <input
                  type="number"
                  min={0}
                  max={23}
                  value={hoursInput}
                  onChange={(e) => applyCustomInputs(e.target.value, minutesInput, secondsInput)}
                  onBlur={() => applyCustomInputs(String(clampNum(hoursInput, 23)), String(clampNum(minutesInput, 59)), String(clampNum(secondsInput, 59)), true)}
                  className="mt-1 w-full bg-transparent text-center text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
                />
              </label>

              <label className="block rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-center">
                <span className="block text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]">
                  Minutes
                </span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={minutesInput}
                  onChange={(e) => applyCustomInputs(hoursInput, e.target.value, secondsInput)}
                  onBlur={() => applyCustomInputs(String(clampNum(hoursInput, 23)), String(clampNum(minutesInput, 59)), String(clampNum(secondsInput, 59)), true)}
                  className="mt-1 w-full bg-transparent text-center text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
                />
              </label>

              <label className="block rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-center">
                <span className="block text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]">
                  Seconds
                </span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={secondsInput}
                  onChange={(e) => applyCustomInputs(hoursInput, minutesInput, e.target.value)}
                  onBlur={() => applyCustomInputs(String(clampNum(hoursInput, 23)), String(clampNum(minutesInput, 59)), String(clampNum(secondsInput, 59)), true)}
                  className="mt-1 w-full bg-transparent text-center text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
                />
              </label>
            </div>
          </div>
        </section>
      )}

      {/* Alert Tone Setting (persisted locally) */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Completion Alert Tone
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Saved locally · Plays offline when timer ends
            </p>
          </div>
          <button
            type="button"
            onClick={() => timeAudio.playPattern(tone)}
            className="min-h-[36px] px-3.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
          >
            Test Sound
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {TONE_LABELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTimerTone(item.id);
                timeAudio.playPattern(item.id);
              }}
              className={`min-h-[40px] px-4 rounded-2xl text-xs font-bold transition ${
                tone === item.id
                  ? 'bg-accent-300 text-[#111311]'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
