import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Info,
  RefreshCw,
  Smartphone,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { DeveloperCredit } from '../../components/common/DeveloperCredit';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import {
  AppUpdateCheckResult,
  checkForOnlineAppUpdate,
  getInstalledAppVersion,
} from '../../services/appUpdate';

interface AppVersionPageProps {
  onBack: () => void;
}

export const AppVersionPage: React.FC<AppVersionPageProps> = ({ onBack }) => {
  const isOnline = useOnlineStatus();
  const [installedVersion] = useState(() => getInstalledAppVersion());
  const [isStandalone, setIsStandalone] = useState(false);
  const [swStatus, setSwStatus] = useState<string>('Checking service worker...');
  const [checkResult, setCheckResult] = useState<string>('');
  const [onlineUpdate, setOnlineUpdate] = useState<AppUpdateCheckResult | null>(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      installedVersion.isNativeOrBuiltApk;
    setIsStandalone(standalone);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistration()
        .then((reg) => {
          if (reg?.active) {
            setSwStatus('Active (Offline assets cached)');
          } else {
            setSwStatus('Registered / Initializing');
          }
        })
        .catch(() => setSwStatus('Unavailable in this browser'));
    } else {
      setSwStatus('Native / Direct App Runtime');
    }
  }, [installedVersion.isNativeOrBuiltApk]);

  const handleCheckAppInfo = async () => {
    setChecking(true);
    setCheckResult('');
    setOnlineUpdate(null);
    try {
      let swDetail = 'Offline runtime verified.';
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          swDetail = reg.active
            ? 'Offline cache active.'
            : 'Service worker preparing offline cache.';
        }
      }

      if (!navigator.onLine) {
        setOnlineUpdate({ status: 'offline' });
        setCheckResult(
          `${swDetail} Internet is OFF, so app is running in pure offline mode (v${installedVersion.versionName}, build ${installedVersion.versionCode}).`
        );
        return;
      }

      const remoteResult = await checkForOnlineAppUpdate();
      setOnlineUpdate(remoteResult);

      if (remoteResult.status === 'update-available') {
        setCheckResult(
          `New update v${remoteResult.latestVersionName} (build ${remoteResult.latestVersionCode}) is available! Download and install the APK to keep everything up to date.`
        );
      } else if (remoteResult.status === 'up-to-date') {
        setCheckResult(
          `You are on the latest version (v${installedVersion.versionName}, build ${installedVersion.versionCode}). ${swDetail}`
        );
      } else {
        setCheckResult(
          `Verified local installation v${installedVersion.versionName} (build ${installedVersion.versionCode}). Could not reach release server right now.`
        );
      }
    } catch {
      setCheckResult(
        `Verified local installation: ALL IN ONE APP v${installedVersion.versionName} (build ${installedVersion.versionCode}).`
      );
    } finally {
      setChecking(false);
    }
  };

  const rows = [
    { label: 'App Name', value: 'ALL IN ONE APP' },
    { label: 'Current Version', value: `v${installedVersion.versionName}` },
    { label: 'Build Code', value: String(installedVersion.versionCode) },
    { label: 'Release Channel', value: 'Stable · Rolling APK' },
    {
      label: 'Installed App Status',
      value: isStandalone ? 'Installed (Standalone App)' : 'Running in Web Browser',
    },
    { label: 'Offline Engine', value: swStatus },
    {
      label: 'Network Status',
      value: isOnline ? 'Online (Update Check Active)' : 'Offline (Local Mode)',
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Build details, offline status, and app updates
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

      {/* Version Badge Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
            <Smartphone className="h-7 w-7" />
          </div>
          <div>
            <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
              Current Version
            </p>
            <h1 className="text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              v{installedVersion.versionName}
            </h1>
            <p className="text-[11px] font-medium text-[#646A63] dark:text-[#9BA399]">
              Build {installedVersion.versionCode}
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-2 text-xs font-bold text-[#111311] dark:text-[#F4F6F3]">
          {isOnline ? (
            <>
              <Wifi className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
              <span>Online</span>
            </>
          ) : (
            <>
              <WifiOff className="h-3.5 w-3.5 text-[#646A63] dark:text-[#9BA399]" />
              <span>Offline</span>
            </>
          )}
        </div>
      </section>

      {/* Metadata Table */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden">
        {rows.map((row) => (
          <div key={row.label} className="px-5 py-4 flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
              {row.label}
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] text-right">
              {row.value}
            </span>
          </div>
        ))}
      </section>

      {/* Check App Updates & Local Info */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3">
        <button
          type="button"
          onClick={handleCheckAppInfo}
          disabled={checking}
          className="w-full min-h-[48px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`h-4 w-4 ${checking ? 'animate-spin' : ''}`} />
          <span>{checking ? 'Checking for Updates...' : 'Check for App Updates'}</span>
        </button>

        {onlineUpdate?.status === 'update-available' && (
          <button
            type="button"
            onClick={() => {
              window.location.href = onlineUpdate.apkUrl;
            }}
            className="w-full min-h-[48px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>
              Download Update v{onlineUpdate.latestVersionName} (APK)
            </span>
          </button>
        )}

        {checkResult ? (
          <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#111311] dark:text-[#F4F6F3]">
            <CheckCircle2 className="h-4 w-4 text-accent-700 dark:text-accent-300 shrink-0 mt-0.5" />
            <span>{checkResult}</span>
          </div>
        ) : (
          <p className="text-xs text-[#646A63] dark:text-[#9BA399] flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>
              Update checks run automatically only when internet is ON; offline mode always runs locally.
            </span>
          </p>
        )}
      </section>

      <DeveloperCredit />
    </div>
  );
};
