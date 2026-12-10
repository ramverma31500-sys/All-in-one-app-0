import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, RotateCcw, SlidersHorizontal, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

interface ResetAppPageProps {
  onResetSettings: () => void;
  onResetOnboarding: () => void;
  onClearAllAppData: () => Promise<void>;
  onBack: () => void;
}

export const ResetAppPage: React.FC<ResetAppPageProps> = ({
  onResetSettings,
  onResetOnboarding,
  onClearAllAppData,
  onBack,
}) => {
  const [confirmType, setConfirmType] = useState<
    null | 'settings' | 'onboarding' | 'all'
  >(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleConfirm = async () => {
    const active = confirmType;
    setConfirmType(null);
    if (active === 'settings') {
      onResetSettings();
      setStatusMessage('App settings reset to defaults (Light Mode, 12-Hour Clock).');
    } else if (active === 'onboarding') {
      onResetOnboarding();
    } else if (active === 'all') {
      await onClearAllAppData();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Choose what you want to reset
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

      {statusMessage && (
        <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-xs sm:text-sm font-semibold text-accent-700 dark:text-accent-300">
          {statusMessage}
        </div>
      )}

      <div className="space-y-3.5">
        {/* Reset Settings Only */}
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-11 w-11 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-accent-600 dark:text-accent-300 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Reset App Settings
              </h2>
              <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                Restores default Light Mode and 12-hour clock format. Your songs, notes, and profile remain intact.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmType('settings')}
            className="min-h-[44px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold shrink-0 hover:opacity-90 transition"
          >
            Reset Settings
          </button>
        </section>

        {/* Replay Onboarding */}
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Reset Onboarding
              </h2>
              <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                Shows the 3 welcome screens again on launch. Keeps all saved songs and notes safe.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmType('onboarding')}
            className="min-h-[44px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-bold shrink-0 hover:opacity-90 transition"
          >
            Reset Onboarding
          </button>
        </section>

        {/* Full App Data Reset */}
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-red-200 dark:border-red-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-11 w-11 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-red-600 dark:text-red-400">
                Reset All App Data
              </h2>
              <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                Permanently deletes all imported music, saved notes, activities, profile name, and photo from this device.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmType('all')}
            className="min-h-[44px] px-5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 transition"
          >
            <Trash2 className="h-4 w-4" />
            <span>Reset Everything</span>
          </button>
        </section>
      </div>

      <ConfirmDialog
        open={confirmType !== null}
        title={
          confirmType === 'settings'
            ? 'Reset App Settings?'
            : confirmType === 'onboarding'
              ? 'Reset Onboarding?'
              : 'Reset All App Data?'
        }
        description={
          confirmType === 'settings'
            ? 'Theme mode and clock format will return to their defaults.'
            : confirmType === 'onboarding'
              ? 'You will be taken back to the 3 welcome slides. Your notes and music will not be deleted.'
              : 'Warning: This permanently deletes all locally stored notes, imported music, activity logs, and profile preferences.'
        }
        confirmLabel={
          confirmType === 'settings'
            ? 'Reset Settings'
            : confirmType === 'onboarding'
              ? 'Reset Onboarding'
              : 'Yes, Delete Everything'
        }
        destructive={confirmType === 'all'}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmType(null)}
      />
    </div>
  );
};
