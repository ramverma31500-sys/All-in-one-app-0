import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Palette, Sparkles } from 'lucide-react';
import { THEME_ACCENT_PALETTES } from '../../data/themeColors';
import { ThemeAccentId, ThemeSoftness } from '../../types/app';

interface SystemThemeColorTrayProps {
  open: boolean;
  themeAccent: ThemeAccentId;
  themeSoftness: ThemeSoftness;
  onChangeThemeAccent: (accent: ThemeAccentId) => void;
  onChangeThemeSoftness: (softness: ThemeSoftness) => void;
}

export const SystemThemeColorTray: React.FC<SystemThemeColorTrayProps> = ({
  open,
  themeAccent,
  themeSoftness,
  onChangeThemeAccent,
  onChangeThemeSoftness,
}) => {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="system-theme-color-tray"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                <Palette className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                <span>System Theme Color</span>
              </div>

              {/* Lightness / Softness ("Halka") Switch */}
              <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D]">
                <button
                  type="button"
                  onClick={() => onChangeThemeSoftness('normal')}
                  className={`min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    themeSoftness === 'normal'
                      ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-xs'
                      : 'text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => onChangeThemeSoftness('soft')}
                  className={`min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                    themeSoftness === 'soft'
                      ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-xs'
                      : 'text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  <Sparkles className="h-3 w-3 text-accent-600 dark:text-accent-300" />
                  <span>Soft Light</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {THEME_ACCENT_PALETTES.map((palette) => {
                const selected = themeAccent === palette.id;
                const swatchColor =
                  themeSoftness === 'soft' ? palette.swatchSoft : palette.swatchNormal;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => onChangeThemeAccent(palette.id)}
                    aria-label={`Apply ${palette.name} theme color`}
                    aria-pressed={selected}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl p-2 transition cursor-pointer ${
                      selected
                        ? 'bg-accent-100/80 dark:bg-accent-900/70 ring-2 ring-accent-500/70'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: swatchColor }}
                      className="h-8 w-8 rounded-full flex items-center justify-center shadow-xs border border-black/10"
                    >
                      {selected && <Check className="h-4 w-4 text-[#111311] stroke-[2.6]" />}
                    </span>
                    <span className="text-[10px] font-bold text-[#111311] dark:text-[#F4F6F3] truncate w-full text-center">
                      {palette.name.split(' ').pop()}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">
              Selected color automatically replaces green accents across every page, card, and button.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
