import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileArchive,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { formatBytes } from '../../utils/formatters';

interface DownloadAppPageProps {
  onBack: () => void;
}

const APK_DOWNLOAD_PATH = '/ALL-IN-ONE.apk';
const APK_FILE_NAME = 'ALL IN ONE.apk';
const APK_SIZE_BYTES = 1083438;

export const DownloadAppPage: React.FC<DownloadAppPageProps> = ({ onBack }) => {
  const [downloadStarted, setDownloadStarted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDownloadTrigger = () => {
    setDownloadStarted(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setDownloadStarted(false);
    }, 5000);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Android APK installer package
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      {/* Branded APK Hero Card */}
      <section className="rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 sm:p-8 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="h-20 w-20 rounded-3xl bg-[#111311] flex items-center justify-center shadow-xl shrink-0">
            <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
              <rect x="8" y="8" width="21" height="21" rx="6" fill="var(--aio-accent-300)" />
              <rect x="35" y="8" width="21" height="21" rx="10.5" fill="#FFFFFF" />
              <rect x="8" y="35" width="21" height="21" rx="10.5" fill="#FFFFFF" fillOpacity="0.28" />
              <rect x="35" y="35" width="21" height="21" rx="6" fill="var(--aio-accent-300)" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#111311]/75">
              Android APK Package · {formatBytes(APK_SIZE_BYTES)}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">
              ALL IN ONE APP
            </h1>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#111311]/85">
              Install the standalone Android app directly on your phone.
            </p>
          </div>
        </div>
      </section>

      {/* Main APK Download Action Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
            <Smartphone className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Download Android APK
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
              Official PWA Builder Android package ({APK_FILE_NAME}) ready for offline installation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
            <p className="text-[#646A63] dark:text-[#9BA399]">File Name</p>
            <p className="mt-1 font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
              {APK_FILE_NAME}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
            <p className="text-[#646A63] dark:text-[#9BA399]">Package Size</p>
            <p className="mt-1 font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              {formatBytes(APK_SIZE_BYTES)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
            <p className="text-[#646A63] dark:text-[#9BA399]">Version &amp; Platform</p>
            <p className="mt-1 font-bold text-[#111311] dark:text-[#F4F6F3]">
              v1.0.0 · Android
            </p>
          </div>
        </div>

        {downloadStarted && (
          <div
            role="status"
            className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-xs font-bold text-accent-700 dark:text-accent-300 flex items-start gap-2.5"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Downloading {APK_FILE_NAME} ({formatBytes(APK_SIZE_BYTES)}). Open the file once the
              download completes to install on your Android device.
            </span>
          </div>
        )}

        <a
          href={APK_DOWNLOAD_PATH}
          download={APK_FILE_NAME}
          onClick={handleDownloadTrigger}
          className="w-full min-h-[52px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2.5 shadow-sm active:scale-[0.98] transition"
        >
          <Download className="h-5 w-5" />
          <span>Download App APK ({formatBytes(APK_SIZE_BYTES)})</span>
        </a>
      </section>

      {/* Android Installation Guide */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3.5">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          <FileArchive className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>How to Install on Android</span>
        </div>

        <ol className="space-y-2.5 text-xs sm:text-sm text-[#4B514A] dark:text-[#B8BFB6]">
          <li className="flex items-start gap-2.5">
            <span className="h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <span>
              Tap <strong className="text-[#111311] dark:text-[#F4F6F3]">Download App APK</strong>{' '}
              above to save <strong className="text-[#111311] dark:text-[#F4F6F3]">{APK_FILE_NAME}</strong> to your phone.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <span>
              Open the downloaded file from your browser Downloads bar or phone Files app.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="h-5 w-5 rounded-full bg-accent-300 text-[#111311] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <span>
              If Android asks for permission to install from this source, allow it and tap{' '}
              <strong className="text-[#111311] dark:text-[#F4F6F3]">Install</strong>.
            </span>
          </li>
        </ol>

        <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2 text-xs text-[#646A63] dark:text-[#9BA399]">
          <ShieldCheck className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
          <span>Packaged directly with your local-first ALL IN ONE APP manifest and icon.</span>
        </div>
      </section>
    </div>
  );
};
