import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlarmClock, BellRing, Hourglass, X } from 'lucide-react';
import { useTimeTools } from '../../contexts/TimeToolsContext';

export const TimeAlertOverlay: React.FC = () => {
  const { data, ringingAlert, dismissRinging, snoozeRinging } = useTimeTools();

  return (
    <AnimatePresence>
      {ringingAlert && (
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -24, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md rounded-3xl bg-[#111311] dark:bg-[#1E221D] text-white p-4 sm:p-5 shadow-2xl border border-accent-300/40"
          role="alertdialog"
          aria-live="assertive"
          aria-label={ringingAlert.title}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-11 w-11 rounded-2xl bg-accent-300 text-[#111311] flex items-center justify-center shrink-0">
                {ringingAlert.kind === 'alarm' ? (
                  <AlarmClock className="h-5 w-5" />
                ) : (
                  <Hourglass className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-accent-300">
                  <BellRing className="h-3.5 w-3.5" />
                  <span>{ringingAlert.kind === 'alarm' ? 'Alarm Ringing' : 'Timer Complete'}</span>
                </div>
                <p className="text-base font-extrabold truncate">{ringingAlert.title}</p>
                <p className="text-xs text-white/75 truncate">{ringingAlert.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={dismissRinging}
              aria-label="Dismiss alert"
              className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2.5">
            {ringingAlert.kind === 'alarm' && (
              <button
                type="button"
                onClick={snoozeRinging}
                className="flex-1 min-h-[42px] rounded-2xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-bold transition"
              >
                Snooze ({data.alarmSnoozeMinutes}m)
              </button>
            )}
            <button
              type="button"
              onClick={dismissRinging}
              className="flex-1 min-h-[42px] rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold transition"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
