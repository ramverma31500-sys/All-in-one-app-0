import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, RefreshCw, ShieldAlert, Smartphone } from 'lucide-react';

interface AppUpdateModalProps {
  open: boolean;
  currentVersionName: string;
  currentVersionCode: number;
  latestVersionName: string;
  latestVersionCode: number;
  apkUrl: string;
  checking: boolean;
  onRecheck: () => void;
}

export const AppUpdateModal: React.FC<AppUpdateModalProps> = ({
  open,
  currentVersionName,
  currentVersionCode,
  latestVersionName,
  latestVersionCode,
  apkUrl,
  checking,
  onRecheck,
}) => {
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  if (!open) return null;

  const handleDownloadUpdate = () => {
    setDownloadTriggered(true);
    // Navigating directly triggers Android MainActivity DownloadListener or browser APK download
    window.location.href = apkUrl;
  };

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="mandatory-update-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F4F5F2] dark:bg-[#0C0E0C] px-4 py-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.16)] border border-black/[0.06] dark:border-white/[0.1] space-y-5 text-center"
      >
        <div className="mx-auto h-16 w-16 rounded-3xl bg-accent-300 text-[#111311] flex items-center justify-center shadow-md">
          <Smartphone className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-extrabold tracking-wide text-accent-600 dark:text-accent-300">
            ALL IN ONE APP · Update Available
          </p>
          <h1
            id="mandatory-update-title"
            className="text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]"
          >
            App Update Required
          </h1>
          <p className="text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399] leading-relaxed">
            Naya version <strong className="text-[#111311] dark:text-[#F4F6F3]">v{latestVersionName}</strong> aa gaya hai. App ko aage chalane ke liye pehle update install karein — aapka purana data safe rahega.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-left">
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
            <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Installed</p>
            <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              v{currentVersionName} ({currentVersionCode})
            </p>
          </div>
          <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5">
            <p className="text-[11px] text-accent-700 dark:text-accent-300">Latest Update</p>
            <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-accent-700 dark:text-accent-300">
              v{latestVersionName} ({latestVersionCode})
            </p>
          </div>
        </div>

        {downloadTriggered && (
          <div className="rounded-2xl bg-accent-100/80 dark:bg-accent-900/70 px-3.5 py-2.5 text-xs font-semibold text-accent-700 dark:text-accent-300 flex items-start gap-2 text-left">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              APK download start ho raha hai. Download complete hone par file khol kar Update par tap karein.
            </span>
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={handleDownloadUpdate}
            className="w-full min-h-[50px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Update Now (Download APK)</span>
          </button>

          <button
            type="button"
            onClick={onRecheck}
            disabled={checking}
            className="w-full min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 hover:opacity-90 disabled:opacity-60 transition cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`} />
            <span>{checking ? 'Checking Update...' : 'Check Again'}</span>
          </button>
        </div>

        <p className="pt-2 text-center text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </motion.div>
    </div>
  );
};
