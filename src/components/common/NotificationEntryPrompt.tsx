import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BellRing, Check, X } from 'lucide-react';
import {
  LocalNotificationPermission,
  requestLocalNotificationPermission,
  sendLocalDeviceNotification,
} from '../../utils/timeAudio';

interface NotificationEntryPromptProps {
  open: boolean;
  onResolved: (permission: LocalNotificationPermission) => void;
  onDismiss: () => void;
}

export const NotificationEntryPrompt: React.FC<NotificationEntryPromptProps> = ({
  open,
  onResolved,
  onDismiss,
}) => {
  const [requesting, setRequesting] = useState(false);

  const handleAllow = async () => {
    setRequesting(true);
    const result = await requestLocalNotificationPermission();
    setRequesting(false);
    if (result === 'granted') {
      void sendLocalDeviceNotification(
        'Phone Notifications Enabled',
        'Alarm Clock & Timer alerts will appear directly on your phone.',
        'aio-entry-enabled'
      );
    }
    onResolved(result);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="entry-notif-title"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-2xl border border-black/5 dark:border-white/10 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
                <BellRing className="h-6 w-6" />
              </div>

              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close notification prompt"
                className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <h2
                id="entry-notif-title"
                className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]"
              >
                Allow Phone Notifications
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#646A63] dark:text-[#9BA399]">
                Allow notifications on your device so Alarm Clock and Timer alerts show directly on
                your phone screen.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onDismiss}
                className="flex-1 min-h-[46px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#646A63] dark:text-[#9BA399]"
              >
                Not Now
              </button>
              <button
                type="button"
                disabled={requesting}
                onClick={handleAllow}
                className="flex-1 min-h-[46px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-60 text-sm font-extrabold text-[#111311] inline-flex items-center justify-center gap-1.5"
              >
                <Check className="h-4 w-4" />
                <span>{requesting ? 'Requesting...' : 'Allow'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
