import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AlarmClock, ArrowUpRight, Globe, Hourglass, Timer } from 'lucide-react';
import { useTimeTools } from '../contexts/TimeToolsContext';
import { AppRoute, ClockFormat } from '../types/app';

interface TimeToolsPageProps {
  clockFormat: ClockFormat;
  onNavigate: (route: AppRoute) => void;
}

function formatCompactDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  }
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export const TimeToolsPage: React.FC<TimeToolsPageProps> = ({ clockFormat, onNavigate }) => {
  const { data } = useTimeTools();
  const [tickNow, setTickNow] = useState(() => Date.now());

  const hasLiveTicker =
    data.stopwatch.startedAt !== null || data.timer.status === 'running';

  useEffect(() => {
    const interval = window.setInterval(
      () => setTickNow(Date.now()),
      hasLiveTicker ? 250 : 1000
    );
    return () => window.clearInterval(interval);
  }, [hasLiveTicker]);

  const stopwatchMs =
    data.stopwatch.accumulatedMs +
    (data.stopwatch.startedAt !== null ? Math.max(0, tickNow - data.stopwatch.startedAt) : 0);

  const timerMs =
    data.timer.status === 'running' && data.timer.endAt !== null
      ? Math.max(0, data.timer.endAt - tickNow)
      : data.timer.status === 'paused'
        ? data.timer.remainingBeforeRunMs
        : data.timer.status === 'completed'
          ? 0
          : data.timer.presetDurationMs;

  const enabledAlarms = data.alarms.filter((a) => a.enabled);
  const nextAlarmLabel = (() => {
    if (enabledAlarms.length === 0) return 'No active alarms';
    const first = enabledAlarms[0];
    const d = new Date();
    d.setHours(first.hour, first.minute, 0, 0);
    const t = d.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: clockFormat === '12h',
    });
    return `${enabledAlarms.length} active · ${t}`;
  })();

  const localTimeStr = new Date(tickNow).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: clockFormat === '12h',
  });

  const options: {
    id: AppRoute;
    name: string;
    description: string;
    status: string;
    isLive?: boolean;
    Icon: React.ComponentType<{ className?: string }>;
    iconBg: string;
  }[] = [
    {
      id: 'time-stopwatch',
      name: 'Stopwatch',
      description: 'Precise elapsed timer with lap splits',
      status:
        data.stopwatch.startedAt !== null
          ? `Running · ${formatCompactDuration(stopwatchMs)}`
          : stopwatchMs > 0
            ? `Paused · ${formatCompactDuration(stopwatchMs)}`
            : 'Ready at 00:00',
      isLive: data.stopwatch.startedAt !== null,
      Icon: Timer,
      iconBg: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
    },
    {
      id: 'time-timer',
      name: 'Timer',
      description: 'Countdown timer with offline sound alert',
      status:
        data.timer.status === 'running'
          ? `Counting · ${formatCompactDuration(timerMs)}`
          : data.timer.status === 'paused'
            ? `Paused · ${formatCompactDuration(timerMs)}`
            : data.timer.status === 'completed'
              ? 'Time is up'
              : `Preset · ${formatCompactDuration(timerMs)}`,
      isLive: data.timer.status === 'running',
      Icon: Hourglass,
      iconBg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
    },
    {
      id: 'time-alarm',
      name: 'Alarm Clock',
      description: 'Local alerts, repeat days & snooze',
      status: nextAlarmLabel,
      isLive: enabledAlarms.length > 0,
      Icon: AlarmClock,
      iconBg: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
    },
    {
      id: 'time-world-clock',
      name: 'World Clock',
      description: 'Offline global city timezones',
      status: `${data.worldClock.pinnedCityIds.length} pinned ${
        data.worldClock.pinnedCityIds.length === 1 ? 'city' : 'cities'
      }`,
      Icon: Globe,
      iconBg: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header Summary Banner */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
            Offline Time Utilities
          </p>
          <h1 className="mt-0.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
            Time Tools
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
            Choose a tool to open it on its own screen. All settings save locally.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-2.5 text-right shrink-0">
          <p className="text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]">
            Local Time
          </p>
          <p className="text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
            {localTimeStr}
          </p>
        </div>
      </section>

      {/* 4 Separate Tool Options */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {options.map((item, idx) => {
          const Icon = item.Icon;
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.2 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate(item.id)}
              className="group rounded-3xl bg-white dark:bg-[#151815] p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/70 transition flex flex-col justify-between min-h-[164px]"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-accent-300 transition" />
              </div>

              <div className="mt-4">
                <h2 className="text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  {item.name}
                </h2>
                <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                  {item.description}
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold font-mono-tabular ${
                    item.isLive
                      ? 'text-accent-700 dark:text-accent-300'
                      : 'text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  {item.status}
                </span>
                <span className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3] group-hover:text-accent-600 dark:group-hover:text-accent-300 transition">
                  Open
                </span>
              </div>
            </motion.button>
          );
        })}
      </section>
    </div>
  );
};
