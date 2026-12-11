import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onFinished: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinished }) => {
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onFinishedRef.current();
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 bg-[#0C0E0C] text-[#F4F6F3] flex flex-col items-center justify-between px-6 py-8 select-none overflow-hidden"
    >
      {/* Subtle ambient radial glow behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#9CE23F]/12 blur-3xl"
      />

      <div className="pt-safe" />

      {/* Center: Official App Logo + App Name (No loading bar) */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-6 w-full max-w-sm">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-[34px] bg-[#141714] border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.65),0_0_40px_rgba(156,226,63,0.18)] flex items-center justify-center p-2 overflow-hidden"
        >
          <img
            src="/icon.svg"
            alt="ALL IN ONE APP"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain rounded-[28px]"
          />
        </motion.div>

        <div className="space-y-1.5">
          <motion.h1
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            ALL IN ONE APP
          </motion.h1>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="text-xs sm:text-sm font-medium text-[#9BA399]"
          >
            Everyday Offline Tools &amp; Media Studio
          </motion.p>
        </div>
      </div>

      {/* Footer Branding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 text-center pb-safe"
      >
        <p className="text-xs sm:text-sm font-extrabold tracking-wider text-[#9BA399]">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </motion.div>
    </motion.div>
  );
};
