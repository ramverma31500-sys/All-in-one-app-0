import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlarmClock,
  ArrowUpRight,
  Calculator,
  Clock,
  FileType2,
  Flashlight,
  Images,
  Keyboard,
  MapPin,
  Mic,
  Palette,
  QrCode,
  Settings,
  ShieldCheck,
  Sparkles,
  Trees,
  X,
} from 'lucide-react';
import { AppRoute } from '../../types/app';
import { MyMusicIcon } from '../music/MyMusicIcon';

export type QuickActionType =
  | 'open-my-music'
  | 'open-flashlight'
  | 'open-clock'
  | 'open-time-tools'
  | 'open-states'
  | 'open-timber-calculator'
  | 'open-timber-gallery'
  | 'open-ilovepdf'
  | 'open-all-calculator'
  | 'open-qr-code'
  | 'open-typing'
  | 'open-fancy-text'
  | 'open-color-studio'
  | 'open-voice-recorder'
  | 'open-vault'
  | 'open-settings';

interface QuickActionsSheetProps {
  open: boolean;
  onClose: () => void;
  onAction: (action: QuickActionType, targetRoute: AppRoute) => void;
}

const DOCK_ACTIONS: {
  id: QuickActionType;
  route: AppRoute;
  label: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
  accent: string;
}[] = [
  {
    id: 'open-flashlight',
    route: 'flashlight',
    label: 'Flashlight',
    subtitle: 'Torch & light',
    Icon: Flashlight,
    accent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    id: 'open-clock',
    route: 'clock',
    label: 'Live Clock',
    subtitle: 'Digital & dial',
    Icon: Clock,
    accent: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  {
    id: 'open-time-tools',
    route: 'time-tools',
    label: 'Time Tools',
    subtitle: 'Alarm & timer',
    Icon: AlarmClock,
    accent: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  },
  {
    id: 'open-fancy-text',
    route: 'fancy-text',
    label: 'Fancy Text',
    subtitle: '40 font styles',
    Icon: Sparkles,
    accent: 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300',
  },
  {
    id: 'open-color-studio',
    route: 'color-studio',
    label: 'Color Studio',
    subtitle: 'Picker & palettes',
    Icon: Palette,
    accent: 'bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300',
  },
  {
    id: 'open-voice-recorder',
    route: 'voice-recorder',
    label: 'Voice Pro',
    subtitle: 'Noise-free mic',
    Icon: Mic,
    accent: 'bg-orange-50 text-[#FF3B1D] dark:bg-orange-950/50 dark:text-orange-400',
  },
  {
    id: 'open-ilovepdf',
    route: 'ilovepdf',
    label: 'I LOVE PDF',
    subtitle: 'IMG & Text PDF',
    Icon: FileType2,
    accent: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
  },
  {
    id: 'open-all-calculator',
    route: 'all-calculator',
    label: 'ALL Calc',
    subtitle: 'EMI, GST, BMI',
    Icon: Calculator,
    accent: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  {
    id: 'open-qr-code',
    route: 'qr-code',
    label: 'QR Code',
    subtitle: 'Make & scan',
    Icon: QrCode,
    accent: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  },
  {
    id: 'open-typing',
    route: 'typing',
    label: 'Typing Test',
    subtitle: 'Speed & WPM',
    Icon: Keyboard,
    accent: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  },
  {
    id: 'open-states',
    route: 'states',
    label: 'States',
    subtitle: '28 Indian states',
    Icon: MapPin,
    accent: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  {
    id: 'open-timber-calculator',
    route: 'timber-calculator',
    label: 'Timber Calc',
    subtitle: 'Carbon A1-A4',
    Icon: Trees,
    accent: 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
  },
  {
    id: 'open-timber-gallery',
    route: 'timber-gallery',
    label: 'Timber Gallery',
    subtitle: 'Portland & Zurich',
    Icon: Images,
    accent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    id: 'open-settings',
    route: 'settings',
    label: 'Settings',
    subtitle: 'Permissions',
    Icon: Settings,
    accent: 'bg-[#F1F3EE] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]',
  },
];

const sheetVariants = {
  hidden: {
    opacity: 0,
    y: 44,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 380,
      damping: 30,
      staggerChildren: 0.02,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: 36,
    scale: 0.94,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1] as const,
      staggerChildren: 0.01,
      staggerDirection: -1,
    },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 420, damping: 28 },
  },
  exit: {
    opacity: 0,
    y: 10,
    scale: 0.92,
    transition: { duration: 0.12 },
  },
};

export const QuickActionsSheet: React.FC<QuickActionsSheetProps> = ({
  open,
  onClose,
  onAction,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="quick-actions-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 dark:bg-black/70 backdrop-blur-md px-3 pt-6 pb-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key="quick-actions-launcher"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[84vh] overflow-y-auto rounded-[28px] bg-white/95 dark:bg-[#151815]/95 backdrop-blur-lg px-4 sm:px-6 pt-3 pb-6 pb-safe shadow-[0_24px_64px_rgba(0,0,0,0.28)] border border-black/5 dark:border-white/10"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Actions Launcher"
          >
            {/* Drag / Visual Indicator Bar */}
            <div className="mx-auto h-1.5 w-11 rounded-full bg-[#D8DCD4] dark:bg-[#2E352D]" />

            {/* Header */}
            <div className="mt-3.5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                  Quick Tool Launcher
                </h2>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  Launch any offline feature in one tap
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close quick actions"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Featured Dual Spotlight Cards */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <motion.button
                variants={tileVariants}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onAction('open-my-music', 'my-music')}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-200 via-accent-300 to-accent-500 p-3.5 text-left text-[#111311] shadow-sm cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-[#111311]/10 flex items-center justify-center">
                    <MyMusicIcon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="mt-2.5 text-sm font-extrabold">My Music</p>
                <p className="text-[11px] font-medium text-[#111311]/75 truncate">
                  Offline songs &amp; mix
                </p>
              </motion.button>

              <motion.button
                variants={tileVariants}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => onAction('open-vault', 'vault')}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#23293A] via-[#1C2333] to-[#111311] p-3.5 text-left text-white shadow-sm cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-accent-300/20 text-accent-300 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="mt-2.5 text-sm font-extrabold">Private Vault</p>
                <p className="text-[11px] font-medium text-white/70 truncate">
                  Locked photos &amp; files
                </p>
              </motion.button>
            </div>

            {/* Unique Staggered App Launcher Grid */}
            <div className="mt-3.5 grid grid-cols-3 sm:grid-cols-4 gap-2.5">
              {DOCK_ACTIONS.map((item) => {
                const Icon = item.Icon;
                return (
                  <motion.button
                    key={item.id}
                    variants={tileVariants}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.94 }}
                    type="button"
                    onClick={() => onAction(item.id, item.route)}
                    className="group flex flex-col items-center justify-center rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] px-2 py-3 text-center border border-transparent hover:border-accent-400/40 transition-colors cursor-pointer"
                  >
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105 ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mt-2 w-full text-xs font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                      {item.label}
                    </span>
                    <span className="mt-0.5 w-full text-[10px] text-[#646A63] dark:text-[#9BA399] truncate">
                      {item.subtitle}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
