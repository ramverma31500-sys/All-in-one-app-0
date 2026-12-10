import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const iosModal = showIOSGuide ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Install ALL IN ONE APP on iPhone or iPad"
      onClick={() => setShowIOSGuide(false)}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-2xl border border-black/[0.06] dark:border-white/[0.1] space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
              <Smartphone className="h-5 w-5" />
            </div>
            <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Install ALL IN ONE APP
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowIOSGuide(false)}
            aria-label="Close install instructions"
            className="h-8 w-8 rounded-full flex items-center justify-center text-[#646A63] hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="space-y-2.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
          <li className="flex items-start gap-2">
            <span className="h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <span>
              Tap the <strong className="text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1"><Share className="h-3.5 w-3.5" /> Share</strong> button in the Safari toolbar.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <span>
              Scroll down and tap <strong className="text-[#111311] dark:text-[#F4F6F3]">Add to Home Screen</strong>.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <span>
              Tap <strong className="text-[#111311] dark:text-[#F4F6F3]">Add</strong> to launch offline like a native app.
            </span>
          </li>
        </ol>

        <button
          type="button"
          onClick={() => setShowIOSGuide(false)}
          className="w-full min-h-[44px] rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-bold transition active:scale-[0.98]"
        >
          Got It
        </button>
      </div>
    </div>
  ) : null;

  if (variant === 'card') {
    if (!isInstallable && !isIOS) {
      return null;
    }

    return (
      <>
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Install Offline App
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Add ALL IN ONE APP to your home screen for instant offline launch.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (isInstallable) {
                void install();
              } else {
                setShowIOSGuide(true);
              }
            }}
            className="min-h-[44px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>{isInstallable ? 'Install App' : 'Install on iOS'}</span>
          </button>
        </section>
        {iosModal}
      </>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        aria-label="Install ALL IN ONE APP"
        title="Install App for Offline Use"
        className="h-10 px-3 sm:px-3.5 rounded-full bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition shrink-0"
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Install on iPhone or iPad"
          className="h-10 px-3 rounded-full bg-white/90 dark:bg-[#151815]/90 border border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] text-xs font-bold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition shrink-0"
        >
          <Download className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
          <span className="hidden sm:inline">Install</span>
        </button>
        {iosModal}
      </>
    );
  }

  return null;
};
