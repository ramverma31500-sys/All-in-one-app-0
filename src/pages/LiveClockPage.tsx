import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Maximize2, Minimize2, Moon, Sun } from 'lucide-react';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { ClockFormat, ThemeMode } from '../types/app';

interface LiveClockPageProps {
  clockFormat: ClockFormat;
  resolvedTheme: 'light' | 'dark';
  onChangeClockFormat: (format: ClockFormat) => void;
  onChangeThemeMode: (mode: ThemeMode) => void;
}

const AnalogClockFace: React.FC<{ date: Date; dark: boolean }> = ({ date, dark }) => {
  const seconds = date.getSeconds();
  const minutes = date.getMinutes() + seconds / 60;
  const hours = (date.getHours() % 12) + minutes / 60;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6;
  const hrDeg = hours * 30;

  return (
    <svg
      viewBox="0 0 240 240"
      className="w-64 h-64 sm:w-72 sm:h-72 mx-auto drop-shadow-md"
      aria-label={`Analog clock showing ${date.toLocaleTimeString()}`}
    >
      <circle
        cx="120"
        cy="120"
        r="112"
        className={dark ? 'fill-[#151815] stroke-white/15' : 'fill-white stroke-black/10'}
        strokeWidth="3"
      />
      <circle cx="120" cy="120" r="100" className="fill-none stroke-accent-400/20" strokeWidth="1.5" />

      {/* 12 Hour Ticks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        const isCardinal = i % 3 === 0;
        return (
          <line
            key={i}
            x1="120"
            y1={isCardinal ? '20' : '24'}
            x2="120"
            y2="34"
            transform={`rotate(${angle} 120 120)`}
            stroke={isCardinal ? 'var(--aio-accent-400)' : dark ? '#646A63' : '#9BA399'}
            strokeWidth={isCardinal ? '3.5' : '2'}
            strokeLinecap="round"
          />
        );
      })}

      {/* Hour Hand */}
      <line
        x1="120"
        y1="128"
        x2="120"
        y2="68"
        transform={`rotate(${hrDeg} 120 120)`}
        stroke={dark ? '#F4F6F3' : '#111311'}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Minute Hand */}
      <line
        x1="120"
        y1="130"
        x2="120"
        y2="46"
        transform={`rotate(${minDeg} 120 120)`}
        stroke={dark ? '#D6DCD4' : '#30362F'}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Second Hand */}
      <line
        x1="120"
        y1="138"
        x2="120"
        y2="36"
        transform={`rotate(${secDeg} 120 120)`}
        stroke="var(--aio-accent-400)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <circle cx="120" cy="120" r="6" fill="var(--aio-accent-400)" />
      <circle cx="120" cy="120" r="2.5" className={dark ? 'fill-[#151815]' : 'fill-white'} />
    </svg>
  );
};

export const LiveClockPage: React.FC<LiveClockPageProps> = ({
  clockFormat,
  resolvedTheme,
  onChangeClockFormat,
  onChangeThemeMode,
}) => {
  const [now, setNow] = useState(() => new Date());
  const [design, setDesign] = useState<'digital' | 'analog'>('digital');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const enteredNativeFsRef = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleFullscreen = async () => {
    const next = !isFullscreen;
    setIsFullscreen(next);
    try {
      if (next && containerRef.current && containerRef.current.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        enteredNativeFsRef.current = Boolean(document.fullscreenElement);
      } else if (!next && document.fullscreenElement && document.exitFullscreen) {
        enteredNativeFsRef.current = false;
        await document.exitFullscreen();
      }
    } catch {
      enteredNativeFsRef.current = false;
      // Immersive fixed overlay still provides full-screen mode cleanly
    }
  };

  useRegisterBackHandler(isFullscreen, () => {
    void toggleFullscreen();
  });

  useEffect(() => {
    const onFsChange = () => {
      if (document.fullscreenElement) {
        enteredNativeFsRef.current = true;
      } else if (enteredNativeFsRef.current) {
        enteredNativeFsRef.current = false;
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const rawHours = now.getHours();
  const isPM = rawHours >= 12;
  const displayHours =
    clockFormat === '12h'
      ? (rawHours % 12 || 12).toString().padStart(2, '0')
      : rawHours.toString().padStart(2, '0');
  const displayMins = now.getMinutes().toString().padStart(2, '0');
  const displaySecs = now.getSeconds().toString().padStart(2, '0');
  const dayName = now.toLocaleDateString(undefined, { weekday: 'long' });
  const dateLine = now.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const isDark = resolvedTheme === 'dark';

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#F4F5F2] dark:bg-[#0C0E0C] p-5 sm:p-10 flex flex-col justify-between'
          : 'rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-8 min-h-[72vh] flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.08]'
      }
    >
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {isFullscreen ? (
          <button
            type="button"
            onClick={toggleFullscreen}
            className="min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm inline-flex items-center gap-2 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Exit Full Screen</span>
          </button>
        ) : (
          <div className="inline-flex p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]">
            <button
              type="button"
              onClick={() => setDesign('digital')}
              className={`min-h-[34px] px-3.5 rounded-xl text-xs font-bold transition ${
                design === 'digital'
                  ? 'bg-accent-300 text-[#111311]'
                  : 'text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              Digital
            </button>
            <button
              type="button"
              onClick={() => setDesign('analog')}
              className={`min-h-[34px] px-3.5 rounded-xl text-xs font-bold transition ${
                design === 'analog'
                  ? 'bg-accent-300 text-[#111311]'
                  : 'text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              Analog
            </button>
          </div>
        )}

        <div className="flex items-center gap-2 ml-auto">
          {isFullscreen && (
            <div className="inline-flex p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]">
              <button
                type="button"
                onClick={() => setDesign('digital')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition ${
                  design === 'digital'
                    ? 'bg-accent-300 text-[#111311]'
                    : 'text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                Digital
              </button>
              <button
                type="button"
                onClick={() => setDesign('analog')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition ${
                  design === 'analog'
                    ? 'bg-accent-300 text-[#111311]'
                    : 'text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                Analog
              </button>
            </div>
          )}

          {/* 12h / 24h Format */}
          <button
            type="button"
            onClick={() => onChangeClockFormat(clockFormat === '12h' ? '24h' : '12h')}
            className="min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]"
          >
            {clockFormat.toUpperCase()}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => onChangeThemeMode(isDark ? 'light' : 'dark')}
            aria-label="Toggle Light/Dark theme"
            className="h-[42px] w-[42px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center"
          >
            {isDark ? <Sun className="h-4 w-4 text-accent-300" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="h-[42px] w-[42px] rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] flex items-center justify-center"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main Timepiece Display */}
      <motion.div
        key={design}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="my-10 text-center"
      >
        <p className="text-sm sm:text-base font-bold text-accent-600 dark:text-accent-300">
          {dayName}
        </p>

        {design === 'digital' ? (
          <div className="mt-4 flex flex-col items-center">
            <div className="inline-flex items-baseline gap-2 sm:gap-3 font-mono-tabular">
              <span className="text-6xl sm:text-8xl font-bold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                {displayHours}:{displayMins}
              </span>
              <div className="flex flex-col items-start">
                <span className="text-2xl sm:text-4xl font-bold text-accent-400">
                  :{displaySecs}
                </span>
                {clockFormat === '12h' && (
                  <span className="text-sm sm:text-base font-extrabold text-[#646A63] dark:text-[#9BA399]">
                    {isPM ? 'PM' : 'AM'}
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <AnalogClockFace date={now} dark={isDark} />
            <p className="mt-4 text-lg font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              {displayHours}:{displayMins}:{displaySecs}{' '}
              {clockFormat === '12h' ? (isPM ? 'PM' : 'AM') : ''}
            </p>
          </div>
        )}

        <p className="mt-4 text-base sm:text-lg font-semibold text-[#646A63] dark:text-[#9BA399]">
          {dateLine}
        </p>
      </motion.div>

      <div className="text-center text-xs text-[#646A63] dark:text-[#9BA399] space-y-1">
        <p>Synchronized with device local time · Works 100% offline</p>
        {isFullscreen && (
          <p className="font-extrabold tracking-wide">ALL IN ONE APP · MADE BY ❤️ DIPANSHU</p>
        )}
      </div>
    </div>
  );
};
