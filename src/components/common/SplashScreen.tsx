import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import splashArtwork from '../../assets/images/app_splash_artwork_1796983639062.jpg';

interface SplashScreenProps {
  onFinished: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  useEffect(() => {
    const startTime = Date.now();
    const duration = 3000; // 3-second loading splash screen

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        window.clearInterval(interval);
        onFinishedRef.current();
      }
    }, 30);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 bg-[#0C0E0C] text-[#F4F6F3] flex flex-col items-center justify-between px-6 py-8 select-none overflow-hidden"
    >
      {/* Subtle ambient radial glow behind splash artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#9CE23F]/10 blur-3xl"
      />

      <div className="pt-safe" />

      {/* Center: Hero Splash Artwork + App Name + 3s Loading Bar */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-6 w-full max-w-sm">
        <motion.div
          initial={{ scale: 0.86, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-56 w-56 sm:h-64 sm:w-64 flex items-center justify-center rounded-3xl overflow-hidden"
        >
          <img
            src={splashArtwork}
            alt="ALL IN ONE APP"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_40px_14px_#0C0E0C]"
          />
        </motion.div>

        <div className="space-y-2">
          <motion.h1
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            ALL IN ONE APP
          </motion.h1>
          <motion.p
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="text-xs sm:text-sm font-medium text-[#9BA399]"
          >
            Everyday Offline Tools &amp; Media Studio
          </motion.p>
        </div>

        {/* 3-Second Loading Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-56 sm:w-64 space-y-2 pt-1"
        >
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#9CE23F] transition-all duration-75 rounded-full shadow-[0_0_14px_rgba(156,226,63,0.55)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-bold font-mono-tabular text-[#9BA399]">
            <span>Loading...</span>
            <span>{progress}%</span>
          </div>
        </motion.div>
      </div>

      {/* Footer Branding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="relative z-10 text-center pb-safe"
      >
        <p className="text-xs sm:text-sm font-extrabold tracking-wider text-[#9BA399]">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </motion.div>
    </motion.div>
  );
};
