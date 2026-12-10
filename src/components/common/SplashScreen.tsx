import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onFinished: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 3000; // exactly 3 seconds

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        window.clearInterval(interval);
        onFinished();
      }
    }, 30);

    return () => window.clearInterval(interval);
  }, [onFinished]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 bg-[#0C0E0C] text-[#F4F6F3] flex flex-col items-center justify-between p-6 select-none"
    >
      <div />

      <div className="flex flex-col items-center text-center space-y-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-3xl bg-[#151815] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden p-3"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-500/20 via-transparent to-transparent" />
          <img
            src="/pwa-512x512.png"
            alt="ALL IN ONE APP"
            className="h-full w-full object-cover rounded-2xl shadow-md"
          />
        </motion.div>

        <div className="space-y-2">
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-900/60 text-accent-300 text-xs font-bold border border-accent-700/40"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>100% Offline &amp; Private</span>
          </motion.div>
          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
          >
            ALL IN ONE APP
          </motion.h1>
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-xs sm:text-sm text-slate-400 max-w-xs mx-auto"
          >
            Loading your offline utilities and media library...
          </motion.p>
        </div>

        {/* Loading Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-48 sm:w-56 space-y-2 pt-2"
        >
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-accent-300 transition-all duration-75 rounded-full shadow-[0_0_12px_rgba(156,226,63,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] font-mono-tabular font-bold text-slate-400">
            {progress}%
          </p>
        </motion.div>
      </div>

      {/* Footer Branding */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center pb-safe pb-4"
      >
        <p className="text-xs sm:text-sm font-extrabold tracking-wider text-slate-400">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </motion.div>
    </motion.div>
  );
};
