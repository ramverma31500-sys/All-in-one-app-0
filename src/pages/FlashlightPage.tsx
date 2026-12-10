import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Flashlight, Monitor, Moon, Power, Sun } from 'lucide-react';
import { FlashlightMode } from '../hooks/useFlashlight';

interface FlashlightPageProps {
  mode: FlashlightMode;
  statusMessage: string;
  onToggle: () => Promise<FlashlightMode>;
}

export const FlashlightPage: React.FC<FlashlightPageProps> = ({
  mode,
  statusMessage,
  onToggle,
}) => {
  const [darkBackdrop, setDarkBackdrop] = useState(true);
  const isOn = mode !== 'off';

  return (
    <div
      className={`rounded-3xl p-5 sm:p-8 min-h-[72vh] flex flex-col justify-between transition-colors duration-300 ${
        darkBackdrop
          ? 'bg-[#0E110E] text-white border border-white/10 shadow-2xl'
          : 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border border-black/[0.05] dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.05)]'
      }`}
    >
      {/* Card Toolbar */}
      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-xs font-bold ${
            darkBackdrop ? 'text-white/70' : 'text-[#646A63] dark:text-[#9BA399]'
          }`}
        >
          {mode === 'hardware'
            ? 'Camera LED Torch'
            : mode === 'screen'
              ? 'Screen Light Mode'
              : 'Ready'}
        </span>

        <button
          type="button"
          onClick={() => setDarkBackdrop((d) => !d)}
          className={`min-h-[42px] px-4 rounded-2xl text-xs font-bold inline-flex items-center gap-2 transition ${
            darkBackdrop
              ? 'bg-white/10 text-white hover:bg-white/15'
              : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]'
          }`}
        >
          {darkBackdrop ? <Sun className="h-4 w-4 text-accent-300" /> : <Moon className="h-4 w-4" />}
          <span>{darkBackdrop ? 'Standard View' : 'Dark Studio'}</span>
        </button>
      </div>

      {/* Center Circular Power Control */}
      <div className="my-10 flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          {/* Green ON / Grey OFF Ring Animation */}
          <motion.div
            animate={
              isOn
                ? { scale: [1, 1.14, 1], opacity: [0.55, 0.2, 0.55] }
                : { scale: 1, opacity: 0.25 }
            }
            transition={
              isOn
                ? { repeat: Infinity, duration: 2.2, ease: 'easeInOut' }
                : { duration: 0.3 }
            }
            className={`absolute h-56 w-56 rounded-full ${
              isOn ? 'bg-accent-300' : 'bg-zinc-500/30'
            }`}
          />

          <motion.div
            animate={isOn ? { scale: 1.04 } : { scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`relative h-44 w-44 rounded-full p-2.5 transition-colors duration-300 ${
              isOn
                ? 'bg-accent-300/25 ring-4 ring-accent-300'
                : 'bg-zinc-500/15 ring-4 ring-zinc-500/30'
            }`}
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.93 }}
              onClick={onToggle}
              aria-label={isOn ? 'Turn flashlight OFF' : 'Turn flashlight ON'}
              className={`h-full w-full rounded-full flex flex-col items-center justify-center gap-2 shadow-xl transition-colors duration-300 ${
                isOn
                  ? 'bg-accent-300 text-[#111311]'
                  : darkBackdrop
                    ? 'bg-[#1D221D] text-zinc-300 hover:bg-[#252C25]'
                    : 'bg-[#111311] text-white'
              }`}
            >
              <Power className="h-11 w-11 stroke-[2.2]" />
              <span className="text-sm font-extrabold tracking-wider">
                {isOn ? 'ON' : 'OFF'}
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Honest Status Indicator */}
        <div className="mt-8 space-y-2">
          <div className="inline-flex items-center gap-2 text-base font-extrabold">
            <span
              className={`h-3 w-3 rounded-full ${
                isOn ? 'bg-accent-300' : 'bg-zinc-400'
              }`}
            />
            <span>
              {mode === 'hardware'
                ? 'Hardware Torch Active'
                : mode === 'screen'
                  ? 'Screen Light Active'
                  : 'Flashlight is Off'}
            </span>
          </div>

          <p
            className={`text-sm max-w-xs mx-auto ${
              darkBackdrop ? 'text-white/65' : 'text-[#646A63] dark:text-[#9BA399]'
            }`}
          >
            {statusMessage ||
              'Uses your rear camera LED torch when supported by hardware, or switches to a high-brightness white Screen Light fallback.'}
          </p>
        </div>
      </div>

      {/* Hardware / Fallback Legend */}
      <div
        className={`rounded-2xl p-4 flex items-center gap-3 text-xs ${
          darkBackdrop
            ? 'bg-white/5 text-white/70'
            : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
        }`}
      >
        {mode === 'hardware' ? (
          <Flashlight className="h-5 w-5 text-accent-300 shrink-0" />
        ) : (
          <Monitor className="h-5 w-5 text-accent-400 shrink-0" />
        )}
        <span>
          If your browser or device does not expose rear camera torch hardware, tapping power opens a dedicated full-screen Screen Light instead.
        </span>
      </div>
    </div>
  );
};
