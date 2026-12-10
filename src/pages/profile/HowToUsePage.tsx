import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Flashlight,
  Home,
  LayoutGrid,
  MapPin,
  Music2,
  Plus,
  User,
} from 'lucide-react';
import { DeveloperCredit } from '../../components/common/DeveloperCredit';

interface HowToUsePageProps {
  guideCompleted: boolean;
  onToggleGuideCompleted: (completed: boolean) => void;
  onBack: () => void;
}

const GUIDES = [
  {
    id: 1,
    badge: 'Guide 1',
    title: 'Home Dashboard',
    description:
      'Your personal command center greets you by name, shows the current date and live clock, and gives one-tap access to every feature card, recently played music, and recent notes.',
    tips: [
      'Tap the live clock pill in the greeting row to jump directly to the full-screen Live Clock.',
      'Use the top header Flashlight, Settings, and Profile buttons from any page.',
    ],
    Icon: Home,
    accent: 'from-accent-200 to-accent-500',
  },
  {
    id: 2,
    badge: 'Guide 2',
    title: 'Music Player & My Music',
    description:
      'Import MP3, WAV, M4A, AAC, OGG, FLAC, or WebM audio files directly from your device. Play, pause, skip tracks, shuffle, repeat, build your Favourites list, and save My Music tracks offline.',
    tips: [
      'Tap Import Music to select one or multiple audio files from device storage.',
      'Tap the persistent Mini-Player at the bottom anytime to open the spinning vinyl Now Playing screen.',
    ],
    Icon: Music2,
    accent: 'from-accent-300 to-accent-700',
  },
  {
    id: 3,
    badge: 'Guide 3',
    title: 'Notes',
    description:
      'Create, edit, search, pin, favourite, and delete colourful offline notes. Every keystroke auto-saves locally to IndexedDB so your ideas stay safe without internet.',
    tips: [
      'Pick from 6 subtle colour themes at the bottom of the note editor.',
      'Pin important notes to keep them anchored at the top of your list.',
    ],
    Icon: FileText,
    accent: 'from-amber-300 to-amber-500',
  },
  {
    id: 4,
    badge: 'Guide 4',
    title: 'Flashlight',
    description:
      'Toggle your device flashlight ON or OFF from the top header quick panel or open the full Flashlight page with a Dark Studio backdrop.',
    tips: [
      'On devices with camera torch support, the rear LED turns on directly.',
      'If hardware torch is unavailable, Screen Light illuminates your display cleanly as an honest fallback.',
    ],
    Icon: Flashlight,
    accent: 'from-emerald-300 to-emerald-600',
  },
  {
    id: 5,
    badge: 'Guide 5',
    title: 'Live Clock',
    description:
      'Switch effortlessly between a crisp large Digital clock and a sweeping Analog clock face, toggle 12-hour or 24-hour format, switch Light/Dark themes, or enter Full Screen mode.',
    tips: [
      'Updates automatically every second using your device local time.',
      'Tap the expand icon in the top-right corner for distraction-free Full Screen mode.',
    ],
    Icon: Clock,
    accent: 'from-sky-300 to-sky-600',
  },
  {
    id: 6,
    badge: 'Guide 6',
    title: 'Indian States Directory',
    description:
      'Browse all 28 Indian states and their capitals completely offline. Search instantly by state or capital name, filter by region, and tap any card to view state details.',
    tips: [
      'Filter by North, South, East, West, Central, or Northeast regions.',
      'Tap any state card to explore its capital, area, languages, and notable places.',
    ],
    Icon: MapPin,
    accent: 'from-violet-300 to-violet-600',
  },
  {
    id: 7,
    badge: 'Guide 7',
    title: 'Profile & Settings',
    description:
      'Customize your display name, upload a profile photo, switch Light/Dark/System themes, read FAQs, inspect local storage, or manage app resets from the Profile Center.',
    tips: [
      'Open Edit Profile to crop and save your profile photo locally.',
      'Visit Storage & Data to delete selected songs or notes anytime.',
    ],
    Icon: User,
    accent: 'from-lime-300 to-lime-600',
  },
  {
    id: 8,
    badge: 'Guide 8',
    title: 'Dashboard Overview',
    description:
      'Track your total imported songs, saved notes, favourite tracks, device storage usage, and recent activity timeline in one scannable summary.',
    tips: [
      'Use Quick Access chips on the Dashboard to jump to any utility in one tap.',
      'Monitor IndexedDB storage consumption directly on your device.',
    ],
    Icon: LayoutGrid,
    accent: 'from-teal-300 to-teal-600',
  },
  {
    id: 9,
    badge: 'Guide 9',
    title: 'Center Plus (+) Quick Launcher',
    description:
      'Tap the raised lime-green + button in the center of the footer navigation bar to blur the screen and open the Quick Tool Launcher with every tool not shown on the footer bar (My Music, Private Vault, Flashlight, Clock, Time Tools, Calculators, QR Code, PDF, Typing, Fancy Text, States, Timber & Settings).',
    tips: [
      'Footer navigation stays clean with Home, Notes, Music, Profile, and the quick + launcher in the middle.',
      'Tap anywhere on the blurred background or press Escape to close the launcher smoothly.',
    ],
    Icon: Plus,
    accent: 'from-accent-200 to-accent-600',
  },
];

export const HowToUsePage: React.FC<HowToUsePageProps> = ({
  guideCompleted,
  onToggleGuideCompleted,
  onBack,
}) => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = GUIDES[step];
  const Icon = current.Icon;

  const goPrev = () => {
    if (step === 0) return;
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const goNext = () => {
    if (step === GUIDES.length - 1) {
      onToggleGuideCompleted(true);
      return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Interactive 9-step walkthrough
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      {/* Stepper Progress */}
      <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between gap-3">
        <span className="text-xs font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
          Step {step + 1} of {GUIDES.length}
        </span>

        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          {GUIDES.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              aria-label={`Go to ${g.badge}: ${g.title}`}
              onClick={() => {
                setDirection(idx > step ? 1 : -1);
                setStep(idx);
              }}
              className={`h-2.5 rounded-full transition-all ${
                idx === step
                  ? 'w-7 bg-accent-400'
                  : idx < step
                    ? 'w-2.5 bg-accent-400/45'
                    : 'w-2.5 bg-[#D8DCD4] dark:bg-[#2C332B]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Animated Slide Card */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.section
          key={current.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -28 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06] space-y-5"
        >
          {/* Illustration Header */}
          <div className="flex flex-col items-center text-center">
            <div className="relative flex items-center justify-center h-32 w-32 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D]">
              <div
                className={`h-20 w-20 rounded-3xl bg-gradient-to-br ${current.accent} text-[#111311] flex items-center justify-center shadow-lg`}
              >
                <Icon className="h-10 w-10" />
              </div>
            </div>

            <p className="mt-4 text-xs font-bold text-accent-600 dark:text-accent-300">
              {current.badge}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              {current.title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6] max-w-lg">
              {current.description}
            </p>
          </div>

          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2">
            <p className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Quick Tips
            </p>
            {current.tips.map((tip) => (
              <p
                key={tip}
                className="text-xs leading-relaxed text-[#4B514A] dark:text-[#B8BFB6] flex items-start gap-2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shrink-0 mt-1.5" />
                <span>{tip}</span>
              </p>
            ))}
          </div>
        </motion.section>
      </AnimatePresence>

      {/* Navigation & Mark Completed */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 0}
            className="min-h-[48px] px-5 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 disabled:opacity-40 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
          >
            <span>{step === GUIDES.length - 1 ? 'Finish & Complete' : 'Next'}</span>
            {step === GUIDES.length - 1 ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleGuideCompleted(!guideCompleted)}
          className={`w-full min-h-[46px] px-4 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition ${
            guideCompleted
              ? 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 border border-accent-400/40'
              : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.05] dark:border-white/[0.08]'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{guideCompleted ? 'Marked as Completed' : 'Mark as Completed'}</span>
        </button>
      </div>

      <DeveloperCredit />
    </div>
  );
};
