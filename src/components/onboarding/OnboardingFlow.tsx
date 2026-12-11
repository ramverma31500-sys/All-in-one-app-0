import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useRegisterBackHandler } from '../../contexts/BackNavigationContext';
import {
  DashboardUtilitiesIllustration,
  MusicNotesIllustration,
  PhoneIconsIllustration,
} from './OnboardingIllustrations';

interface OnboardingFlowProps {
  onComplete: () => void;
}

const SLIDES = [
  {
    id: 0,
    title: 'Welcome to ALL IN ONE APP',
    description: 'Everything you need in one simple application.',
    Illustration: PhoneIconsIllustration,
  },
  {
    id: 1,
    title: 'Your Music, Your Notes',
    description: 'Play your favourite songs and save important notes offline.',
    Illustration: MusicNotesIllustration,
  },
  {
    id: 2,
    title: 'Everything in One Place',
    description: 'Enjoy flashlight, live clock, states and many more features.',
    Illustration: DashboardUtilitiesIllustration,
  },
];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const isLast = step === SLIDES.length - 1;
  const current = SLIDES[step];
  const Illustration = current.Illustration;

  const goNext = () => {
    if (isLast) {
      onComplete();
      return;
    }
    setDirection(1);
    setStep((s) => Math.min(SLIDES.length - 1, s + 1));
  };

  const goBack = () => {
    if (step === 0) return;
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  useRegisterBackHandler(step > 0, goBack);

  return (
    <div className="min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col justify-between p-5 sm:p-8">
      {/* Top Bar */}
      <div className="mx-auto w-full max-w-lg flex items-center justify-between pt-safe">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-[#111311] dark:bg-accent-300 flex items-center justify-center shadow-sm">
            <span className="h-3.5 w-3.5 rounded-sm bg-accent-300 dark:bg-[#111311]" />
          </div>
          <span className="text-sm font-bold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
            ALL IN ONE APP
          </span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="min-h-[40px] px-4 rounded-full text-sm font-semibold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Main Slide Content */}
      <div className="mx-auto w-full max-w-lg flex-1 flex flex-col justify-center py-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -36 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.05)] border border-black/5 dark:border-white/5 text-center"
          >
            <div className="py-4">
              <Illustration />
            </div>

            <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance">
              {current.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#646A63] dark:text-[#9BA399] max-w-sm mx-auto">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Page Indicator Dots */}
        <div className="mt-7 flex items-center justify-center gap-2.5" role="tablist" aria-label="Onboarding steps">
          {SLIDES.map((s, idx) => {
            const active = idx === step;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to step ${idx + 1}`}
                aria-selected={active}
                onClick={() => {
                  setDirection(idx > step ? 1 : -1);
                  setStep(idx);
                }}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  active
                    ? 'w-8 bg-accent-400'
                    : 'w-2.5 bg-[#D4D8D0] dark:bg-[#2C332B] hover:bg-accent-400/60'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="mx-auto w-full max-w-lg pb-safe space-y-3">
        <div className="flex items-center gap-3">
          {step > 0 ? (
            <button
              type="button"
              onClick={goBack}
              className="min-h-[50px] px-5 rounded-2xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm flex items-center justify-center gap-2 shadow-sm border border-black/5 dark:border-white/10 active:scale-[0.98] transition"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          ) : null}

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={goNext}
            className="flex-1 min-h-[50px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-base flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition"
          >
            <span>{isLast ? 'Get Started' : 'Next'}</span>
            {isLast ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </motion.button>
        </div>
        <p className="text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </div>
    </div>
  );
};
