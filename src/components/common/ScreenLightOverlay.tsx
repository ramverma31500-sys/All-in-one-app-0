import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Monitor, Power, Sun } from 'lucide-react';

interface ScreenLightOverlayProps {
  open: boolean;
  brightness: number;
  onBrightnessChange: (val: number) => void;
  onTurnOff: () => void;
}

export const ScreenLightOverlay: React.FC<ScreenLightOverlayProps> = ({
  open,
  brightness,
  onBrightnessChange,
  onTurnOff,
}) => {
  const opacity = 0.35 + (brightness / 100) * 0.65;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ backgroundColor: `rgba(255, 255, 255, ${opacity})` }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-between p-6 text-[#111311] bg-white"
        >
          <div className="pt-safe mt-4 flex items-center gap-2 rounded-2xl bg-black/10 px-4 py-2 text-xs font-semibold text-[#111311]">
            <Monitor className="h-4 w-4" />
            <span>Screen Light Active (Fallback — Hardware Torch Unavailable)</span>
          </div>

          <div className="flex flex-col items-center gap-6">
            <button
              type="button"
              onClick={onTurnOff}
              className="flex h-28 w-28 flex-col items-center justify-center gap-1.5 rounded-full bg-[#111311] text-white shadow-2xl active:scale-95 transition-transform"
              aria-label="Turn off Screen Light"
            >
              <Power className="h-9 w-9 text-accent-300" />
              <span className="text-xs font-bold tracking-wide">TURN OFF</span>
            </button>
          </div>

          <div className="w-full max-w-xs pb-safe mb-4 rounded-3xl bg-black/10 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-semibold text-[#111311] mb-2">
              <span className="flex items-center gap-1.5">
                <Sun className="h-4 w-4" />
                Screen Brightness
              </span>
              <span className="font-mono-tabular">{brightness}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={brightness}
              onChange={(e) => onBrightnessChange(Number(e.target.value))}
              className="lime-range w-full bg-black/20 rounded-full"
              aria-label="Screen light brightness"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
