import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = true,
  onConfirm,
  onCancel,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-2xl border border-black/5 dark:border-white/10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                  destructive
                    ? 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400'
                    : 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                }`}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Close dialog"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[#646A63] hover:bg-black/5 dark:text-[#9BA399] dark:hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="confirm-dialog-title"
              className="mt-4 text-lg font-bold text-[#111311] dark:text-[#F4F6F3]"
            >
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#646A63] dark:text-[#9BA399]">
              {description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 min-h-[44px] rounded-2xl bg-[#F1F3EE] dark:bg-[#1E221D] px-4 py-2.5 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] hover:opacity-90 active:scale-[0.98] transition"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`flex-1 min-h-[44px] rounded-2xl px-4 py-2.5 text-sm font-semibold active:scale-[0.98] transition ${
                  destructive
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-accent-400 text-[#111311] hover:bg-[#82C42A]'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
