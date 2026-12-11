import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, UserCheck } from 'lucide-react';

interface NameSetupScreenProps {
  onNameSaved: (name: string) => void;
}

export const NameSetupScreen: React.FC<NameSetupScreenProps> = ({ onNameSaved }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [phase, setPhase] = useState<'form' | 'loading'>('form');
  const [progress, setProgress] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name to continue.');
      return;
    }
    if (trimmed.length < 2) {
      setError('Please enter at least 2 characters.');
      return;
    }
    setError('');
    setPhase('loading');
  };

  useEffect(() => {
    if (phase !== 'loading') return;

    const start = performance.now();
    const duration = 1750;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        onNameSaved(name.trim());
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [phase, name, onNameSaved]);

  if (phase === 'loading') {
    return (
      <div className="min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-10 shadow-[0_16px_48px_rgba(0,0,0,0.06)] border border-black/5 dark:border-white/10 text-center"
        >
          {/* App Logo */}
          <motion.div
            initial={{ scale: 0.8, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto h-20 w-20 rounded-3xl bg-[#111311] flex items-center justify-center shadow-lg"
          >
            <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
              <rect x="8" y="8" width="21" height="21" rx="6" fill="var(--aio-accent-300)" />
              <rect x="35" y="8" width="21" height="21" rx="10.5" fill="#FFFFFF" />
              <rect x="8" y="35" width="21" height="21" rx="10.5" fill="#FFFFFF" fillOpacity="0.28" />
              <rect x="35" y="35" width="21" height="21" rx="6" fill="var(--aio-accent-300)" />
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]"
          >
            Welcome, {name.trim()}!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.3 }}
            className="mt-2 text-sm sm:text-base text-[#646A63] dark:text-[#9BA399]"
          >
            Your all-in-one experience starts now.
          </motion.p>

          {/* Animated Progress Bar */}
          <div className="mt-8">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFECE6] dark:bg-[#1E221D]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs font-medium font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
              Preparing offline workspace · {progress}%
            </p>
          </div>
        </motion.div>
        <p className="mt-6 text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col items-center justify-center p-5 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-7 sm:p-9 shadow-[0_16px_48px_rgba(0,0,0,0.06)] border border-black/5 dark:border-white/10"
      >
        <div className="h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 flex items-center justify-center text-accent-700 dark:text-accent-300">
          <UserCheck className="h-7 w-7" />
        </div>

        <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
          What should we call you?
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#646A63] dark:text-[#9BA399]">
          Your name is saved privately on your device so your dashboard greets you personally offline.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="user-name-input"
              className="block text-xs font-semibold text-[#646A63] dark:text-[#9BA399] mb-2"
            >
              Your Name
            </label>
            <input
              id="user-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your name"
              autoFocus
              maxLength={40}
              className="w-full min-h-[50px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 text-base font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] border border-transparent focus:border-accent-400 focus:bg-white dark:focus:bg-[#151815] focus:outline-none transition"
            />
            {error && (
              <p className="mt-2 text-xs font-semibold text-red-600 dark:text-red-400" role="alert">
                {error}
              </p>
            )}
          </div>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="w-full min-h-[52px] rounded-2xl bg-accent-400 hover:bg-[#82C42A] text-[#111311] font-bold text-base flex items-center justify-center gap-2 shadow-sm transition"
          >
            <span>Save Name</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </form>
      </motion.div>
      <p className="mt-6 text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
        ALL IN ONE APP · MADE BY ❤️ DIPANSHU
      </p>
    </div>
  );
};
