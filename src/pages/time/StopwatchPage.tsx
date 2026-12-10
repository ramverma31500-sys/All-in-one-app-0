import React, { useEffect, useState } from 'react';
import { ArrowLeft, Flag, Pause, Play, RotateCcw } from 'lucide-react';
import { useTimeTools } from '../../contexts/TimeToolsContext';

interface StopwatchPageProps {
  onBack: () => void;
}

function formatStopwatchParts(ms: number, showMilliseconds: boolean) {
  const safeMs = Math.max(0, Math.floor(ms));
  const hours = Math.floor(safeMs / 3600000);
  const minutes = Math.floor((safeMs % 3600000) / 60000);
  const seconds = Math.floor((safeMs % 60000) / 1000);
  const remainderMs = safeMs % 1000;

  const main =
    hours > 0
      ? `${hours.toString().padStart(2, '0')}:${minutes
          .toString()
          .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      : `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const fraction = showMilliseconds
    ? `.${remainderMs.toString().padStart(3, '0')}`
    : `.${Math.floor(remainderMs / 10)
        .toString()
        .padStart(2, '0')}`;

  return { main, fraction };
}

function formatInlineStopwatch(ms: number, showMilliseconds: boolean) {
  const { main, fraction } = formatStopwatchParts(ms, showMilliseconds);
  return `${main}${fraction}`;
}

export const StopwatchPage: React.FC<StopwatchPageProps> = ({ onBack }) => {
  const {
    data,
    startStopwatch,
    pauseStopwatch,
    resumeStopwatch,
    resetStopwatch,
    lapStopwatch,
    toggleStopwatchPrecision,
  } = useTimeTools();

  const { accumulatedMs, startedAt, laps, showMilliseconds } = data.stopwatch;
  const isRunning = startedAt !== null;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!isRunning) return;
    let rafId = 0;
    const update = () => {
      setNow(Date.now());
      rafId = window.requestAnimationFrame(update);
    };
    rafId = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(rafId);
  }, [isRunning]);

  const elapsedMs = accumulatedMs + (startedAt !== null ? Math.max(0, now - startedAt) : 0);
  const isIdle = !isRunning && elapsedMs === 0;
  const isPaused = !isRunning && elapsedMs > 0;
  const { main, fraction } = formatStopwatchParts(elapsedMs, showMilliseconds);

  const fastestLapId =
    laps.length >= 2
      ? laps.reduce((best, cur) => (cur.lapMs < best.lapMs ? cur : best), laps[0]).id
      : null;
  const slowestLapId =
    laps.length >= 2
      ? laps.reduce((worst, cur) => (cur.lapMs > worst.lapMs ? cur : worst), laps[0]).id
      : null;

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
          onClick={toggleStopwatchPrecision}
          className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] shadow-sm hover:border-accent-400 transition"
        >
          Precision: {showMilliseconds ? '0.001s (ms)' : '0.01s'}
        </button>
      </div>

      {/* Main Stopwatch Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.08] text-center">
        <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
          {isRunning ? 'Running' : isPaused ? 'Paused' : 'Ready'}
        </p>

        <div className="mt-5 mb-8 flex items-baseline justify-center font-mono-tabular">
          <span className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
            {main}
          </span>
          <span className="text-2xl sm:text-4xl font-bold text-accent-400">{fraction}</span>
        </div>

        {/* Control Buttons: Start / Pause / Resume / Reset / Lap */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {isIdle && (
            <button
              type="button"
              onClick={startStopwatch}
              className="min-h-[50px] min-w-[140px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start</span>
            </button>
          )}

          {isRunning && (
            <>
              <button
                type="button"
                onClick={pauseStopwatch}
                className="min-h-[50px] min-w-[132px] px-6 rounded-2xl bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
              >
                <Pause className="h-4 w-4 fill-current" />
                <span>Pause</span>
              </button>

              <button
                type="button"
                onClick={lapStopwatch}
                className="min-h-[50px] min-w-[120px] px-5 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
              >
                <Flag className="h-4 w-4" />
                <span>Lap</span>
              </button>
            </>
          )}

          {isPaused && (
            <>
              <button
                type="button"
                onClick={resumeStopwatch}
                className="min-h-[50px] min-w-[140px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={lapStopwatch}
                className="min-h-[50px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
              >
                <Flag className="h-4 w-4" />
                <span>Lap</span>
              </button>
            </>
          )}

          {!isIdle && (
            <button
              type="button"
              onClick={resetStopwatch}
              className="min-h-[50px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white text-sm font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </section>

      {/* Lap Splits */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Lap Times ({laps.length})
          </h2>
          {laps.length >= 2 && (
            <span className="text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399]">
              Fastest & slowest marked
            </span>
          )}
        </div>

        {laps.length === 0 ? (
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
            Start the stopwatch and tap Lap to record split times.
          </div>
        ) : (
          <div className="max-h-72 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {laps.map((lap) => {
              const isFastest = lap.id === fastestLapId;
              const isSlowest = lap.id === slowestLapId;
              return (
                <div
                  key={lap.id}
                  className="py-2.5 px-1 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold font-mono-tabular text-[#646A63] dark:text-[#9BA399] w-12">
                      Lap #{lap.number}
                    </span>
                    {isFastest && (
                      <span className="px-2 py-0.5 rounded-lg bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-[11px] font-bold">
                        Fastest
                      </span>
                    )}
                    {isSlowest && (
                      <span className="px-2 py-0.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 text-[11px] font-bold">
                        Slowest
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 font-mono-tabular text-right">
                    <span className="text-xs text-[#646A63] dark:text-[#9BA399]">
                      +{formatInlineStopwatch(lap.lapMs, showMilliseconds)}
                    </span>
                    <span className="font-bold text-[#111311] dark:text-[#F4F6F3] min-w-[84px]">
                      {formatInlineStopwatch(lap.totalMs, showMilliseconds)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
