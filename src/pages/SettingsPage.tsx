import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BellRing,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  FolderOpen,
  HardDrive,
  Image as ImageIcon,
  Info,
  Loader2,
  Mic,
  Moon,
  Music2,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sun,
  Trash2,
  Video,
} from 'lucide-react';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { DeveloperCredit } from '../components/common/DeveloperCredit';
import { PWAInstallButton } from '../components/common/PWAInstallButton';
import { SystemThemeColorTray } from '../components/settings/SystemThemeColorTray';
import { dbService } from '../services/db';
import {
  getVaultPermissions,
  isNotificationPermissionAllowed,
  saveVaultPermissions,
  VaultPermissionState,
} from '../services/permissions';
import { ClockFormat, ThemeAccentId, ThemeMode, ThemeSoftness } from '../types/app';
import {
  getNativePermissionsStatus,
  NativePermissionsStatus,
  openNativeAppPermissionsSettings,
  openNativeNotificationSettings,
  requestNativeAllPermissions,
  requestNativeMicrophonePermission,
} from '../utils/androidBridge';
import { formatBytes } from '../utils/formatters';
import {
  buildMediaArtwork,
  getActiveMediaOwner,
  preloadAppLogoDataUrl,
} from '../utils/mediaArtwork';
import {
  getLocalNotificationPermission,
  requestLocalNotificationPermission,
  sendLocalDeviceNotification,
} from '../utils/timeAudio';

interface SettingsPageProps {
  themeMode: ThemeMode;
  themeAccent: ThemeAccentId;
  themeSoftness: ThemeSoftness;
  clockFormat: ClockFormat;
  onChangeThemeMode: (mode: ThemeMode) => void;
  onChangeThemeAccent: (accent: ThemeAccentId) => void;
  onChangeThemeSoftness: (softness: ThemeSoftness) => void;
  onChangeClockFormat: (format: ClockFormat) => void;
  onResetSettings: () => void;
  onOpenResetApp?: () => void;
  onBack: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  themeMode,
  themeAccent,
  themeSoftness,
  clockFormat,
  onChangeThemeMode,
  onChangeThemeAccent,
  onChangeThemeSoftness,
  onChangeClockFormat,
  onResetSettings,
  onOpenResetApp,
}) => {
  const [colorTrayOpen, setColorTrayOpen] = useState(themeMode === 'system');
  const [stats, setStats] = useState({
    usedBytes: 0,
    songsBytes: 0,
    songsCount: 0,
    notesCount: 0,
  });
  const [cacheMessage, setCacheMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Live App Permissions State (shows both Allowed & Not Allowed)
  const [vaultPerms, setVaultPerms] = useState<VaultPermissionState>(() => getVaultPermissions());
  const [notifPerm, setNotifPerm] = useState<'granted' | 'denied' | 'default' | 'unsupported'>(() =>
    getLocalNotificationPermission()
  );
  const [cameraPerm, setCameraPerm] = useState<'granted' | 'denied' | 'default'>('default');
  const [micPerm, setMicPerm] = useState<'granted' | 'denied' | 'default'>('default');
  const [musicNotifReady, setMusicNotifReady] = useState<boolean>(() => {
    try {
      return localStorage.getItem('aio_music_notif_ready') === 'true';
    } catch {
      return false;
    }
  });
  const [isAllowingAll, setIsAllowingAll] = useState(false);
  const [isNativeApp, setIsNativeApp] = useState(false);
  const [nativeSdkInt, setNativeSdkInt] = useState<number | undefined>(undefined);
  const [notifBlockedInOs, setNotifBlockedInOs] = useState(false);
  const [permFeedback, setPermFeedback] = useState<{
    type: 'success' | 'warning';
    text: string;
  } | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const cacheTimerRef = useRef<number | null>(null);

  const showPermFeedback = useCallback((type: 'success' | 'warning', text: string) => {
    setPermFeedback({ type, text });
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      feedbackTimerRef.current = null;
      setPermFeedback(null);
    }, 4500);
  }, []);

  const loadStats = () => {
    dbService.getStorageStats().then((s) =>
      setStats({
        usedBytes: s.usedBytes,
        songsBytes: s.songsBytes,
        songsCount: s.songsCount,
        notesCount: s.notesCount,
      })
    );
  };

  const syncNativePermsState = useCallback((nativeStatus: NativePermissionsStatus | null) => {
    if (!nativeStatus?.isNative) return;
    setIsNativeApp(true);
    setNativeSdkInt(nativeStatus.sdkInt);
    setNotifBlockedInOs(nativeStatus.notificationsEnabledInOs === false);
    setNotifPerm(nativeStatus.notifications ? 'granted' : 'denied');
    if (nativeStatus.notifications) {
      setMusicNotifReady(true);
      try {
        localStorage.setItem('aio_music_notif_ready', 'true');
      } catch {
        // Ignore
      }
    }
    if (nativeStatus.camera) {
      setCameraPerm('granted');
    }
    if (nativeStatus.microphone) {
      setMicPerm('granted');
    }
    if (nativeStatus.media) {
      const updated = saveVaultPermissions({
        ...getVaultPermissions(),
        photos: true,
        videos: true,
        allFiles: true,
        notificationsFallback: nativeStatus.notifications,
      });
      setVaultPerms(updated);
    }
  }, []);

  useEffect(() => {
    loadStats();
    let active = true;
    const refreshNative = () => {
      if (!active) return;
      const nativeInitial = getNativePermissionsStatus();
      if (nativeInitial?.isNative) {
        syncNativePermsState(nativeInitial);
      }
    };
    refreshNative();

    const onNativeResult = (ev: CustomEvent<NativePermissionsStatus>) => {
      if (active && ev?.detail) {
        syncNativePermsState(ev.detail);
      }
    };
    window.addEventListener('aio-native-permissions-result', onNativeResult as EventListener);
    window.addEventListener('focus', refreshNative);
    document.addEventListener('visibilitychange', refreshNative);

    const checkCamera = async () => {
      try {
        if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          const res = await navigator.permissions.query({
            name: 'camera' as PermissionName,
          });
          if (!active) return;
          if (res.state === 'granted') setCameraPerm('granted');
          else if (res.state === 'denied') setCameraPerm('denied');
          else setCameraPerm('default');
        }
      } catch {
        // Ignore browsers without Permissions API camera query
      }
    };
    const checkMicrophone = async () => {
      try {
        if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          const res = await navigator.permissions.query({
            name: 'microphone' as PermissionName,
          });
          if (!active) return;
          if (res.state === 'granted') setMicPerm('granted');
          else if (res.state === 'denied') setMicPerm('denied');
          else setMicPerm('default');
        }
      } catch {
        // Ignore browsers without Permissions API microphone query
      }
    };
    void checkCamera();
    void checkMicrophone();
    return () => {
      active = false;
      window.removeEventListener('aio-native-permissions-result', onNativeResult as EventListener);
      window.removeEventListener('focus', refreshNative);
      document.removeEventListener('visibilitychange', refreshNative);
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      if (cacheTimerRef.current !== null) {
        window.clearTimeout(cacheTimerRef.current);
      }
    };
  }, [syncNativePermsState]);

  const handleAllowNotifications = async (silent = false): Promise<boolean> => {
    const nativeNow = getNativePermissionsStatus();
    if (nativeNow?.isNative) {
      if (nativeNow.notificationsEnabledInOs === false || ((nativeNow.sdkInt ?? 33) < 33 && !nativeNow.notifications)) {
        openNativeNotificationSettings();
        if (!silent) {
          showPermFeedback(
            'warning',
            'Enable notifications inside Android App Notification Settings, then return to this screen.'
          );
        }
        return false;
      }
      const res = await requestNativeAllPermissions();
      syncNativePermsState(res);
      if (res?.notifications) {
        if (!silent) {
          void sendLocalDeviceNotification(
            'ALL IN ONE APP',
            'Alarms, Timers & Music Player notifications are active!',
            'aio-settings-notif-allowed'
          );
          showPermFeedback(
            'success',
            'Alarms & Notifications allowed! Alarm and Music Player bar notifications are active.'
          );
        }
        return true;
      }
      openNativeNotificationSettings();
      return false;
    }

    const current = getLocalNotificationPermission();
    let finalPerm = current;
    if (current !== 'granted' && current !== 'unsupported') {
      finalPerm = await requestLocalNotificationPermission();
    }
    setNotifPerm(finalPerm);

    const nextVault = saveVaultPermissions({
      ...getVaultPermissions(),
      notificationsFallback: finalPerm === 'granted' || finalPerm === 'unsupported',
    });
    setVaultPerms(nextVault);

    if (finalPerm === 'granted') {
      if (!silent) {
        void sendLocalDeviceNotification(
          'ALL IN ONE APP',
          'Alarms & Notifications permission allowed!',
          'aio-settings-notif-allowed'
        );
        showPermFeedback(
          'success',
          'Alarms & Notifications permission allowed! Alarm and timer alerts are now active.'
        );
      }
      return true;
    }

    if (finalPerm === 'unsupported') {
      if (!silent) {
        showPermFeedback(
          'success',
          'Alarms & in-app notifications enabled for this device!'
        );
      }
      return true;
    }

    if (!silent) {
      showPermFeedback(
        'warning',
        'Notifications are blocked by browser/device settings. Enable notifications in site or app settings.'
      );
    }
    return false;
  };

  const handleAllowMusicNotif = async (silent = false): Promise<boolean> => {
    try {
      localStorage.setItem('aio_music_notif_ready', 'true');
    } catch {
      // Ignore storage quota errors
    }
    void preloadAppLogoDataUrl();
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator && !getActiveMediaOwner()) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: 'ALL IN ONE APP',
          artist: 'Offline Music Player Ready · ALL IN ONE APP',
          album: 'ALL IN ONE APP',
          artwork: buildMediaArtwork(),
        });
      } catch {
        // Ignore MediaMetadata errors
      }
    }
    setMusicNotifReady(true);
    if (!silent) {
      showPermFeedback(
        'success',
        'Music Player Notification permission allowed! App name & icon will display during playback.'
      );
    }
    return true;
  };

  const handleAllowCamera = async (silent = false): Promise<boolean> => {
    const nativeNow = getNativePermissionsStatus();
    if (nativeNow?.isNative) {
      if (nativeNow.camera) {
        setCameraPerm('granted');
        return true;
      }
      const res = await requestNativeAllPermissions();
      syncNativePermsState(res);
      if (res?.camera) {
        if (!silent) {
          showPermFeedback('success', 'Camera & Torch permission allowed! Flashlight & QR Scanner are ready.');
        }
        return true;
      }
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraPerm('denied');
      if (!silent) {
        showPermFeedback(
          'warning',
          'Camera hardware is not accessible in this browser or device.'
        );
      }
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      stream.getTracks().forEach((t) => t.stop());
      setCameraPerm('granted');
      if (!silent) {
        showPermFeedback(
          'success',
          'Camera & Torch permission allowed! Flashlight & QR Scanner are ready.'
        );
      }
      return true;
    } catch {
      try {
        const fallback = await navigator.mediaDevices.getUserMedia({ video: true });
        fallback.getTracks().forEach((t) => t.stop());
        setCameraPerm('granted');
        if (!silent) {
          showPermFeedback(
            'success',
            'Camera & Torch permission allowed! Flashlight & QR Scanner are ready.'
          );
        }
        return true;
      } catch {
        setCameraPerm('denied');
        if (!silent) {
          showPermFeedback(
            'warning',
            'Camera permission was denied or unavailable. Please allow camera access in device settings.'
          );
        }
        return false;
      }
    }
  };

  const handleAllowMicrophone = async (silent = false): Promise<boolean> => {
    const nativeNow = getNativePermissionsStatus();
    if (nativeNow?.isNative) {
      if (nativeNow.microphone) {
        setMicPerm('granted');
        if (!silent) {
          showPermFeedback('success', 'Microphone permission allowed! Voice Recorder Pro is ready.');
        }
        return true;
      }
      const res = await requestNativeMicrophonePermission();
      syncNativePermsState(res);
      if (res?.microphone) {
        setMicPerm('granted');
        if (!silent) {
          showPermFeedback('success', 'Microphone permission allowed! Voice Recorder Pro is ready.');
        }
        return true;
      }
      setMicPerm('denied');
      if (!silent) {
        showPermFeedback(
          'warning',
          'Microphone permission is disabled in Android settings. Tap App Settings below to enable Microphone.'
        );
      }
      return false;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicPerm('denied');
      if (!silent) {
        showPermFeedback('warning', 'Microphone hardware is not accessible in this browser or device.');
      }
      return false;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setMicPerm('granted');
      if (!silent) {
        showPermFeedback('success', 'Microphone permission allowed! Voice Recorder Pro is ready.');
      }
      return true;
    } catch {
      setMicPerm('denied');
      if (!silent) {
        showPermFeedback(
          'warning',
          'Microphone permission was denied. Please allow Microphone access in browser or device settings.'
        );
      }
      return false;
    }
  };

  const handleAllowVaultPermission = async (
    field: 'photos' | 'videos' | 'allFiles',
    label: string,
    silent = false
  ): Promise<boolean> => {
    const nativeNow = getNativePermissionsStatus();
    if (nativeNow?.isNative && !nativeNow.media) {
      const res = await requestNativeAllPermissions();
      syncNativePermsState(res);
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
        await navigator.storage.persist();
      }
    } catch {
      // Ignore unsupported persistent storage
    }

    const updated = saveVaultPermissions({
      ...getVaultPermissions(),
      [field]: true,
    });
    setVaultPerms(updated);
    if (!silent) {
      showPermFeedback('success', `${label} permission allowed and saved!`);
    }
    return true;
  };

  const handleAllowAllPermissions = async () => {
    if (isAllowingAll) return;
    setIsAllowingAll(true);
    try {
      const nativeNow = getNativePermissionsStatus();
      if (nativeNow?.isNative) {
        const res = await requestNativeAllPermissions();
        syncNativePermsState(res);
        await handleAllowMusicNotif(true);
        const nextVault = saveVaultPermissions({
          ...getVaultPermissions(),
          photos: true,
          videos: true,
          allFiles: true,
          notificationsFallback: Boolean(res?.notifications),
        });
        setVaultPerms(nextVault);

        if (res?.notifications && res?.camera && res?.microphone && res?.media) {
          void sendLocalDeviceNotification(
            'ALL IN ONE APP',
            'All permissions are active! Alarms, Music, Camera, Microphone & Downloads ready.',
            'aio-settings-all-allowed'
          );
          showPermFeedback(
            'success',
            'All 7 permissions allowed! Alarms, Music controls, Camera, Microphone & Downloads are active.'
          );
        } else {
          showPermFeedback(
            'warning',
            res?.notificationsEnabledInOs === false
              ? 'Notifications are turned off in Android system settings. Tap Notification Settings below to enable them.'
              : 'Permissions updated! Tap Allow on any pending item above.'
          );
        }
        return;
      }

      const nOk = await handleAllowNotifications(true);
      await handleAllowMusicNotif(true);
      try {
        if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
          await navigator.storage.persist();
        }
      } catch {
        // Ignore
      }
      const nextVault = saveVaultPermissions({
        ...getVaultPermissions(),
        photos: true,
        videos: true,
        allFiles: true,
        notificationsFallback: nOk,
      });
      setVaultPerms(nextVault);
      const cOk = await handleAllowCamera(true);
      const mOk = await handleAllowMicrophone(true);

      if (nOk && cOk && mOk) {
        void sendLocalDeviceNotification(
          'ALL IN ONE APP',
          'All app permissions are now allowed.',
          'aio-settings-all-allowed'
        );
        showPermFeedback(
          'success',
          'All 7 permissions allowed! Alarms, Music controls, Camera, Microphone, Photos, Videos & Files are active.'
        );
      } else {
        showPermFeedback(
          'warning',
          'Storage & Media permissions allowed. Check device/browser settings for any blocked Notification, Camera, or Microphone prompt.'
        );
      }
    } finally {
      setIsAllowingAll(false);
    }
  };

  const isNotifAllowed = isNativeApp
    ? notifPerm === 'granted' && !notifBlockedInOs
    : isNotificationPermissionAllowed(vaultPerms);
  const isCameraAllowed = cameraPerm === 'granted';
  const isMicrophoneAllowed = micPerm === 'granted';

  const permissionItems: {
    id: string;
    title: string;
    description: string;
    allowed: boolean;
    blocked?: boolean;
    Icon: React.ComponentType<{ className?: string }>;
    onAllow: () => void;
  }[] = [
    {
      id: 'notifications',
      title: 'Alarms & Notifications',
      description: 'Alarm Clock alerts, Timers & local reminders',
      allowed: isNotifAllowed,
      blocked: notifPerm === 'denied',
      Icon: BellRing,
      onAllow: () => void handleAllowNotifications(false),
    },
    {
      id: 'music-notif',
      title: 'Music Player Notification',
      description: 'Show ALL IN ONE APP name & icon in notification bar',
      allowed: musicNotifReady,
      Icon: Music2,
      onAllow: () => void handleAllowMusicNotif(false),
    },
    {
      id: 'camera',
      title: 'Camera & Torch',
      description: 'Hardware Flashlight LED & offline QR Code Scanner',
      allowed: isCameraAllowed,
      blocked: cameraPerm === 'denied',
      Icon: Camera,
      onAllow: () => void handleAllowCamera(false),
    },
    {
      id: 'microphone',
      title: 'Microphone (Voice Pro)',
      description: 'Record audio & apply offline noise reduction',
      allowed: isMicrophoneAllowed,
      blocked: micPerm === 'denied',
      Icon: Mic,
      onAllow: () => void handleAllowMicrophone(false),
    },
    {
      id: 'photos',
      title: 'Photos & Images',
      description: 'Private Vault gallery & I LOVE PDF image converter',
      allowed: vaultPerms.photos,
      Icon: ImageIcon,
      onAllow: () => void handleAllowVaultPermission('photos', 'Photos & Images', false),
    },
    {
      id: 'videos',
      title: 'Videos Access',
      description: 'Private Vault encrypted offline video storage',
      allowed: vaultPerms.videos,
      Icon: Video,
      onAllow: () => void handleAllowVaultPermission('videos', 'Videos', false),
    },
    {
      id: 'files',
      title: 'All Files & Storage',
      description: 'Offline Music import, PDF exports & persistent storage',
      allowed: vaultPerms.allFiles,
      Icon: FolderOpen,
      onAllow: () => void handleAllowVaultPermission('allFiles', 'All Files & Storage', false),
    },
  ];

  const allowedCount = permissionItems.filter((item) => item.allowed).length;
  const allPermissionsAllowed = allowedCount === permissionItems.length;

  const handleClearCache = async () => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        const removable = keys.filter(
          (k) => !k.startsWith('workbox-precache') && k !== 'aio-my-music-audio-v1'
        );
        await Promise.all(removable.map((k) => caches.delete(k)));
      }
      setCacheMessage('Temporary cache cleared. Your offline app shell, songs, and notes were kept safe.');
      loadStats();
    } catch {
      setCacheMessage('Could not access browser cache storage.');
    }
    if (cacheTimerRef.current !== null) {
      window.clearTimeout(cacheTimerRef.current);
    }
    cacheTimerRef.current = window.setTimeout(() => {
      cacheTimerRef.current = null;
      setCacheMessage('');
    }, 4000);
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Appearance, clock format, storage management, and offline controls
        </p>
      </div>

      <PWAInstallButton variant="card" />

      {/* Theme Mode */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          <Sun className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>Appearance</span>
        </div>
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {(
            [
              { id: 'light', label: 'Light Mode' },
              { id: 'dark', label: 'Dark Mode' },
              { id: 'system', label: 'System' },
            ] as { id: ThemeMode; label: string }[]
          ).map((item) => {
            const active = themeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'system') {
                    if (themeMode === 'system') {
                      setColorTrayOpen((v) => !v);
                    } else {
                      onChangeThemeMode('system');
                      setColorTrayOpen(true);
                    }
                  } else {
                    onChangeThemeMode(item.id);
                    setColorTrayOpen(false);
                  }
                }}
                className={`min-h-[44px] px-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-accent-300 text-[#111311]'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                {item.id === 'dark' && <Moon className="h-3.5 w-3.5" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <SystemThemeColorTray
          open={colorTrayOpen || themeMode === 'system'}
          themeAccent={themeAccent}
          themeSoftness={themeSoftness}
          onChangeThemeAccent={onChangeThemeAccent}
          onChangeThemeSoftness={onChangeThemeSoftness}
        />
      </section>

      {/* Clock Format */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          <Clock className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>Clock Format</span>
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          {(
            [
              { id: '12h', label: '12-Hour (AM / PM)' },
              { id: '24h', label: '24-Hour' },
            ] as { id: ClockFormat; label: string }[]
          ).map((item) => {
            const active = clockFormat === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeClockFormat(item.id)}
                className={`min-h-[44px] px-3 rounded-2xl text-xs sm:text-sm font-bold transition ${
                  active
                    ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* App Permissions (Shows both Allowed & Not Allowed) */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            <ShieldCheck className="h-4 w-4 text-accent-600 dark:text-accent-300" />
            <span>App Permissions</span>
          </div>
          <span className="text-xs font-mono-tabular font-bold text-accent-600 dark:text-accent-300">
            {allowedCount} of {permissionItems.length} Allowed
          </span>
        </div>

        <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
          View every permission status below — both Allowed and Not Allowed — and grant access
          anytime.
        </p>

        {permFeedback && (
          <div
            role="status"
            className={`rounded-2xl p-3.5 text-xs font-bold flex items-start gap-2.5 ${
              permFeedback.type === 'success'
                ? 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300'
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
            }`}
          >
            {permFeedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            )}
            <span>{permFeedback.text}</span>
          </div>
        )}

        <div className="space-y-2.5">
          {permissionItems.map((item) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-accent-300 shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                        {item.title}
                      </p>
                      <span
                        className={`text-[11px] font-bold ${
                          item.allowed
                            ? 'text-accent-700 dark:text-accent-300'
                            : item.blocked
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        · {item.allowed ? 'Allowed' : item.blocked ? 'Blocked' : 'Not Allowed'}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.allowed ? (
                  <span className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-accent-100 dark:bg-accent-900 px-3 py-1.5 text-xs font-bold text-accent-700 dark:text-accent-300">
                    <Check className="h-3.5 w-3.5" />
                    <span>Allowed</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={item.onAllow}
                    className={`shrink-0 min-h-[36px] px-3.5 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer ${
                      item.blocked
                        ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                        : 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] hover:opacity-90'
                    }`}
                  >
                    {item.blocked ? 'Retry Allow' : 'Allow'}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          disabled={isAllowingAll}
          onClick={() => void handleAllowAllPermissions()}
          className="w-full min-h-[48px] rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-70 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition active:scale-[0.98] cursor-pointer"
        >
          {isAllowingAll ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Allowing All Permissions...</span>
            </>
          ) : allPermissionsAllowed ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              <span>All Permissions Allowed (Re-verify)</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              <span>Allow All Permissions</span>
            </>
          )}
        </button>

        {isNativeApp && (
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-[11px] leading-snug text-[#646A63] dark:text-[#9BA399] flex-1 min-w-[180px]">
              {nativeSdkInt !== undefined && nativeSdkInt < 33
                ? 'Android 12 & below: OS "App permissions" lists Camera, Microphone & Storage. Notifications live under Notif Settings.'
                : 'Open Android Settings to manage Microphone, Camera, Storage or Notification channels.'}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openNativeAppPermissionsSettings()}
                className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-accent-300 shadow-xs hover:opacity-90 cursor-pointer"
              >
                App Settings
              </button>
              <button
                type="button"
                onClick={() => openNativeNotificationSettings()}
                className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-accent-300 shadow-xs hover:opacity-90 cursor-pointer"
              >
                Notif Settings
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Storage Management */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3.5">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          <HardDrive className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>Storage Management</span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
            <p className="text-[#646A63] dark:text-[#9BA399]">Total Storage Used</p>
            <p className="mt-1 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              {formatBytes(stats.usedBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
            <p className="text-[#646A63] dark:text-[#9BA399]">Audio Files ({stats.songsCount})</p>
            <p className="mt-1 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              {formatBytes(stats.songsBytes)}
            </p>
          </div>
        </div>

        {cacheMessage && (
          <p className="rounded-xl bg-accent-100 dark:bg-accent-900 p-3 text-xs font-semibold text-accent-700 dark:text-accent-300">
            {cacheMessage}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleClearCache}
            className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Cache</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset App Settings</span>
          </button>

          {onOpenResetApp && (
            <button
              type="button"
              onClick={onOpenResetApp}
              className="flex-1 min-h-[44px] px-4 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset App</span>
            </button>
          )}
        </div>
      </section>

      {/* App Information & Privacy Policy */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          <Info className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>App Information</span>
        </div>

        <div className="text-xs space-y-1.5 text-[#646A63] dark:text-[#9BA399]">
          <p>
            <strong className="text-[#111311] dark:text-[#F4F6F3]">App Name:</strong> ALL IN ONE APP
          </p>
          <p>
            <strong className="text-[#111311] dark:text-[#F4F6F3]">Version:</strong> 1.0.0 (Offline-First PWA)
          </p>
          <p>
            <strong className="text-[#111311] dark:text-[#F4F6F3]">Saved Items:</strong> {stats.notesCount} notes · {stats.songsCount} audio files
          </p>
        </div>

        <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
          <h3 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2">
            <Shield className="h-4 w-4 text-accent-600 dark:text-accent-300" />
            <span>Privacy Policy</span>
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#646A63] dark:text-[#9BA399]">
            We respect your privacy completely. No accounts, analytics trackers, telemetry, or cloud uploads are used. All imported music, notes, profile details, and preferences reside strictly inside your browser&apos;s local IndexedDB and LocalStorage.
          </p>
        </div>

        <DeveloperCredit className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08]" />
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset App Settings?"
        description="Theme mode will be reset to Light and clock format to 12-hour. Your songs, notes, and user name will remain intact."
        confirmLabel="Reset Settings"
        destructive={false}
        onConfirm={() => {
          onResetSettings();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
};
