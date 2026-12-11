import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BellRing,
  Camera,
  Check,
  FolderOpen,
  Loader2,
  Mic,
  Music2,
  ShieldCheck,
} from 'lucide-react';
import {
  getVaultPermissions,
  saveVaultPermissions,
} from '../../services/permissions';
import {
  getNativePermissionsStatus,
  NativePermissionsStatus,
  openNativeNotificationSettings,
  requestNativeAllPermissions,
  requestNativeMicrophonePermission,
} from '../../utils/androidBridge';
import {
  getLocalNotificationPermission,
  requestLocalNotificationPermission,
  sendLocalDeviceNotification,
} from '../../utils/timeAudio';

interface PermissionsSetupScreenProps {
  onComplete: () => void;
}

type PermStatus = 'pending' | 'granted' | 'denied';

export const PermissionsSetupScreen: React.FC<PermissionsSetupScreenProps> = ({
  onComplete,
}) => {
  const [notifStatus, setNotifStatus] = useState<PermStatus>(() => {
    const p = getLocalNotificationPermission();
    if (p === 'granted') return 'granted';
    if (p === 'denied') return 'denied';
    return 'pending';
  });

  const [cameraStatus, setCameraStatus] = useState<PermStatus>('pending');
  const [micStatus, setMicStatus] = useState<PermStatus>('pending');

  const [filesStatus, setFilesStatus] = useState<PermStatus>(() => {
    const saved = getVaultPermissions();
    return saved.photos && saved.videos && saved.allFiles ? 'granted' : 'pending';
  });

  const [musicNotifStatus, setMusicNotifStatus] = useState<PermStatus>(() => {
    try {
      return localStorage.getItem('aio_music_notif_ready') === 'true' ? 'granted' : 'pending';
    } catch {
      return 'pending';
    }
  });

  const [isRequestingAll, setIsRequestingAll] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const [isNativeApp, setIsNativeApp] = useState(false);
  const [nativeSdkInt, setNativeSdkInt] = useState<number | undefined>(undefined);
  const [notifBlockedInOs, setNotifBlockedInOs] = useState(false);

  const syncFromNativeStatus = useCallback((nativeStatus: NativePermissionsStatus | null) => {
    if (!nativeStatus?.isNative) return;
    setIsNativeApp(true);
    setNativeSdkInt(nativeStatus.sdkInt);
    setNotifBlockedInOs(nativeStatus.notificationsEnabledInOs === false);

    if (nativeStatus.notifications) {
      setNotifStatus('granted');
      setMusicNotifStatus('granted');
      try {
        localStorage.setItem('aio_music_notif_ready', 'true');
      } catch {
        // Ignore
      }
    } else if (nativeStatus.notificationsEnabledInOs === false) {
      setNotifStatus('denied');
    }

    if (nativeStatus.camera) {
      setCameraStatus('granted');
    }
    if (nativeStatus.microphone) {
      setMicStatus('granted');
    }
    if (nativeStatus.media) {
      setFilesStatus('granted');
      const prev = getVaultPermissions();
      saveVaultPermissions({
        ...prev,
        photos: true,
        videos: true,
        allFiles: true,
        notificationsFallback: nativeStatus.notifications,
      });
    }
  }, []);

  // Query native Android & browser permissions passively on mount and app resume
  useEffect(() => {
    let active = true;
    const refreshNative = () => {
      if (!active) return;
      const nativeInitial = getNativePermissionsStatus();
      if (nativeInitial?.isNative) {
        syncFromNativeStatus(nativeInitial);
      }
    };
    refreshNative();

    const onNativeResult = (ev: CustomEvent<NativePermissionsStatus>) => {
      if (active && ev?.detail) {
        syncFromNativeStatus(ev.detail);
      }
    };
    const onResume = () => {
      refreshNative();
    };
    window.addEventListener('aio-native-permissions-result', onNativeResult as EventListener);
    window.addEventListener('focus', onResume);
    document.addEventListener('visibilitychange', onResume);

    const checkCamera = async () => {
      try {
        if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          const res = await navigator.permissions.query({
            name: 'camera' as PermissionName,
          });
          if (!active) return;
          if (res.state === 'granted') setCameraStatus('granted');
          else if (res.state === 'denied') setCameraStatus('denied');
        }
      } catch {
        // Ignore browsers that do not support camera query
      }
    };
    const checkMicrophone = async () => {
      try {
        if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          const res = await navigator.permissions.query({
            name: 'microphone' as PermissionName,
          });
          if (!active) return;
          if (res.state === 'granted') setMicStatus('granted');
          else if (res.state === 'denied') setMicStatus('denied');
        }
      } catch {
        // Ignore browsers that do not support microphone query
      }
    };
    void checkCamera();
    void checkMicrophone();
    return () => {
      active = false;
      window.removeEventListener('aio-native-permissions-result', onNativeResult as EventListener);
      window.removeEventListener('focus', onResume);
      document.removeEventListener('visibilitychange', onResume);
    };
  }, [syncFromNativeStatus]);

  const requestNotifications = useCallback(async (): Promise<PermStatus> => {
    const nativeNow = getNativePermissionsStatus();
    if (nativeNow?.isNative) {
      if (nativeNow.notifications) {
        setNotifStatus('granted');
        setMusicNotifStatus('granted');
        return 'granted';
      }
      if (nativeNow.notificationsEnabledInOs === false || (nativeNow.sdkInt ?? 33) < 33) {
        openNativeNotificationSettings();
        return 'denied';
      }
      const after = await requestNativeAllPermissions();
      syncFromNativeStatus(after);
      return after?.notifications ? 'granted' : 'denied';
    }

    const current = getLocalNotificationPermission();
    let next: PermStatus = 'pending';

    if (current === 'granted') {
      next = 'granted';
    } else if (current === 'unsupported') {
      // Android WebView / APK wrapper fallback
      next = 'granted';
    } else {
      const res = await requestLocalNotificationPermission();
      next = res === 'granted' ? 'granted' : res === 'denied' ? 'denied' : 'pending';
    }

    setNotifStatus(next);
    const prevVault = getVaultPermissions();
    saveVaultPermissions({
      ...prevVault,
      notificationsFallback: next === 'granted' || current === 'unsupported',
    });

    if (next === 'granted' && current !== 'unsupported') {
      void sendLocalDeviceNotification(
        'ALL IN ONE APP',
        'Alarms, Timers & Music Player notifications are now active.',
        'aio-permissions-ready'
      );
    }
    return next;
  }, [syncFromNativeStatus]);

  const requestMusicNotif = useCallback(async (): Promise<PermStatus> => {
    try {
      localStorage.setItem('aio_music_notif_ready', 'true');
    } catch {
      // Ignore storage errors
    }
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      try {
        const origin = typeof window !== 'undefined' ? window.location.origin : '';
        navigator.mediaSession.metadata = new MediaMetadata({
          title: 'ALL IN ONE APP',
          artist: 'Offline Music Player Ready',
          album: 'ALL IN ONE APP',
          artwork: [
            { src: `${origin}/pwa-192x192.png`, sizes: '192x192', type: 'image/png' },
            { src: `${origin}/pwa-512x512.png`, sizes: '512x512', type: 'image/png' },
          ],
        });
      } catch {
        // Ignore
      }
    }
    setMusicNotifStatus('granted');
    return 'granted';
  }, []);

  const requestCamera = useCallback(async (): Promise<PermStatus> => {
    const nativeStatus = getNativePermissionsStatus();
    if (nativeStatus?.isNative) {
      if (nativeStatus.camera) {
        setCameraStatus('granted');
        return 'granted';
      }
      const res = await requestNativeAllPermissions();
      syncFromNativeStatus(res);
      if (res?.camera) {
        setCameraStatus('granted');
        return 'granted';
      }
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('denied');
      return 'denied';
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      stream.getTracks().forEach((track) => track.stop());
      setCameraStatus('granted');
      return 'granted';
    } catch {
      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
        fallbackStream.getTracks().forEach((track) => track.stop());
        setCameraStatus('granted');
        return 'granted';
      } catch {
        setCameraStatus('denied');
        return 'denied';
      }
    }
  }, [syncFromNativeStatus]);

  const requestMicrophone = useCallback(async (): Promise<PermStatus> => {
    const nativeStatus = getNativePermissionsStatus();
    if (nativeStatus?.isNative) {
      if (nativeStatus.microphone) {
        setMicStatus('granted');
        return 'granted';
      }
      const res = await requestNativeMicrophonePermission();
      syncFromNativeStatus(res);
      if (res?.microphone) {
        setMicStatus('granted');
        return 'granted';
      }
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicStatus('denied');
      return 'denied';
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      setMicStatus('granted');
      return 'granted';
    } catch {
      setMicStatus('denied');
      return 'denied';
    }
  }, [syncFromNativeStatus]);

  const requestFilesAndStorage = useCallback(async (): Promise<PermStatus> => {
    const nativeStatus = getNativePermissionsStatus();
    if (nativeStatus?.isNative && !nativeStatus.media) {
      const res = await requestNativeAllPermissions();
      syncFromNativeStatus(res);
    }
    try {
      if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
        await navigator.storage.persist();
      }
    } catch {
      // Ignore unsupported persistent storage
    }

    const prev = getVaultPermissions();
    saveVaultPermissions({
      ...prev,
      photos: true,
      videos: true,
      allFiles: true,
    });
    setFilesStatus('granted');
    return 'granted';
  }, [syncFromNativeStatus]);

  const handleAllowAll = async () => {
    if (isRequestingAll) return;
    setIsRequestingAll(true);
    setStatusMessage('');

    try {
      const nativeBefore = getNativePermissionsStatus();
      if (nativeBefore?.isNative) {
        const nativeResult = await requestNativeAllPermissions();
        syncFromNativeStatus(nativeResult);
        await requestMusicNotif();
        await requestFilesAndStorage();

        if (nativeResult?.notifications) {
          void sendLocalDeviceNotification(
            'ALL IN ONE APP',
            'All permissions allowed! Alarms & Music Player notifications are active.',
            'aio-permissions-ready'
          );
        }

        const everyNativeGranted = Boolean(
          nativeResult?.notifications &&
            nativeResult?.camera &&
            nativeResult?.microphone &&
            nativeResult?.media
        );
        setStatusMessage(
          everyNativeGranted
            ? 'All Permissions Allowed! Notifications, Music, Camera, Microphone & Files ready.'
            : 'Permissions Updated! Continuing to app setup...'
        );
      } else {
        const n = await requestNotifications();
        await requestMusicNotif();
        await requestFilesAndStorage();
        const c = await requestCamera();
        const m = await requestMicrophone();

        if (n === 'granted' && c === 'granted' && m === 'granted') {
          setStatusMessage(
            'All Permissions Allowed! Notifications, Music, Camera, Microphone & Files ready.'
          );
        } else {
          setStatusMessage('Permissions Updated! Continuing to app setup...');
        }
      }

      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        onComplete();
      }, 1400);
    } finally {
      setIsRequestingAll(false);
    }
  };

  const allGranted =
    notifStatus === 'granted' &&
    musicNotifStatus === 'granted' &&
    cameraStatus === 'granted' &&
    micStatus === 'granted' &&
    filesStatus === 'granted';

  const renderBadge = (status: PermStatus, onAllow: () => void, label: string) => {
    if (status === 'granted') {
      return (
        <span className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-accent-100 dark:bg-accent-900 px-3 py-1.5 text-xs font-bold text-accent-700 dark:text-accent-300">
          <Check className="h-3.5 w-3.5" />
          <span>Allowed</span>
        </span>
      );
    }

    return (
      <button
        type="button"
        onClick={onAllow}
        aria-label={`Allow ${label}`}
        className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold transition active:scale-95 cursor-pointer ${
          status === 'denied'
            ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
            : 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] hover:opacity-90'
        }`}
      >
        {status === 'denied' ? 'Retry' : 'Allow'}
      </button>
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col justify-between p-5 sm:p-8">
      {/* Top Bar */}
      <div className="mx-auto w-full max-w-lg flex items-center justify-between pt-safe">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-[#111311] dark:bg-accent-300 flex items-center justify-center shadow-sm overflow-hidden">
            <img
              src="/pwa-192x192.png"
              alt="ALL IN ONE APP"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-sm font-bold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
            ALL IN ONE APP
          </span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="min-h-[40px] px-4 rounded-full text-sm font-semibold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Permissions Card */}
      <div className="mx-auto w-full max-w-lg flex-1 flex flex-col justify-center py-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_14px_44px_rgba(0,0,0,0.06)] border border-black/5 dark:border-white/10"
        >
          <div className="flex items-center gap-3.5">
            <div className="h-13 w-13 shrink-0 rounded-2xl bg-accent-100 dark:bg-accent-900 flex items-center justify-center text-accent-700 dark:text-accent-300">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                Allow App Permissions
              </h1>
              <p className="text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                Enable device access once for every offline tool.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {/* 1. Alarms & Notifications */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs">
                  <BellRing className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                    Alarms &amp; Notifications
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    Alarm clock, countdown timers &amp; alerts
                  </p>
                </div>
              </div>
              {renderBadge(
                notifStatus,
                () => void requestNotifications(),
                'Alarms and Notifications'
              )}
            </div>

            {/* 2. Music Player Media Controls */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs">
                  <Music2 className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                    Music Player Controls
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    Show app name &amp; icon in notification bar
                  </p>
                </div>
              </div>
              {renderBadge(
                musicNotifStatus,
                () => void requestMusicNotif(),
                'Music Player Controls'
              )}
            </div>

            {/* 3. Camera (Flashlight & QR) */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs">
                  <Camera className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                    Camera &amp; Torch Access
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    Flashlight hardware LED &amp; QR Scanner
                  </p>
                </div>
              </div>
              {renderBadge(
                cameraStatus,
                () => void requestCamera(),
                'Camera and Torch'
              )}
            </div>

            {/* 3b. Microphone (Voice Recorder Pro) */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs">
                  <Mic className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                    Microphone Access
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    Voice Recorder Pro &amp; noise reduction
                  </p>
                </div>
              </div>
              {renderBadge(
                micStatus,
                () => void requestMicrophone(),
                'Microphone Access'
              )}
            </div>

            {/* 4. Photos, Videos, Audio & All Files */}
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs">
                  <FolderOpen className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                    Files, Photos, Videos &amp; Audio
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    Private Vault, I LOVE PDF &amp; Music library
                  </p>
                </div>
              </div>
              {renderBadge(
                filesStatus,
                () => void requestFilesAndStorage(),
                'Files, Photos, Videos and Audio'
              )}
            </div>
          </div>

          {isNativeApp && (
            <div className="mt-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-3 flex items-center justify-between gap-3">
              <p className="text-[11px] leading-snug text-[#646A63] dark:text-[#9BA399]">
                {notifBlockedInOs
                  ? 'Android notifications are currently disabled in system settings.'
                  : nativeSdkInt !== undefined && nativeSdkInt < 33
                    ? 'On Android 12 & below, OS App Permissions lists Camera & Storage. Notifications live in App Notification Settings.'
                    : 'Manage Android notification channels & alert sound anytime.'}
              </p>
              <button
                type="button"
                onClick={() => openNativeNotificationSettings()}
                className="shrink-0 rounded-xl bg-white dark:bg-[#151815] px-2.5 py-1.5 text-[11px] font-bold text-[#111311] dark:text-accent-300 shadow-xs hover:opacity-90 cursor-pointer"
              >
                {notifBlockedInOs ? 'Enable' : 'Notif Settings'}
              </button>
            </div>
          )}

          {statusMessage && (
            <div
              role="status"
              className="mt-4 rounded-2xl bg-accent-100 dark:bg-accent-900 px-4 py-3 text-center text-xs sm:text-sm font-extrabold text-accent-700 dark:text-accent-300 flex items-center justify-center gap-2"
            >
              <Check className="h-4 w-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="mt-6 space-y-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              disabled={isRequestingAll}
              onClick={allGranted ? onComplete : () => void handleAllowAll()}
              className="w-full min-h-[52px] rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-70 text-[#111311] font-extrabold text-base flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
            >
              {isRequestingAll ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Allowing Permissions...</span>
                </>
              ) : allGranted ? (
                <>
                  <Check className="h-5 w-5" />
                  <span>All Allowed · Continue</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5" />
                  <span>Allow All Permissions</span>
                </>
              )}
            </motion.button>

            <button
              type="button"
              onClick={onComplete}
              className="w-full min-h-[44px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE7] dark:hover:bg-[#262B25] text-[#111311] dark:text-[#F4F6F3] font-bold text-sm inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <span>Continue to Profile Setup</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom indicator */}
      <div className="mx-auto w-full max-w-lg pb-safe text-center space-y-1">
        <p className="text-[11px] font-medium text-[#646A63] dark:text-[#9BA399]">
          100% private &amp; offline · Permissions stay on your device
        </p>
        <p className="text-xs font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
          ALL IN ONE APP · MADE BY ❤️ DIPANSHU
        </p>
      </div>
    </div>
  );
};
