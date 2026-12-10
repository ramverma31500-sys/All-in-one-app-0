import React, { useState } from 'react';
import {
  ArrowLeft,
  BellRing,
  CheckCircle2,
  FolderOpen,
  Image as ImageIcon,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  areAllVaultPermissionsGranted,
  isNotificationPermissionAllowed,
  saveVaultPermissions,
  VaultPermissionState,
} from '../../services/permissions';
import {
  getLocalNotificationPermission,
  requestLocalNotificationPermission,
  sendLocalDeviceNotification,
} from '../../utils/timeAudio';

interface VaultPermissionGateProps {
  permissions: VaultPermissionState;
  onChangePermissions: (next: VaultPermissionState) => void;
  onGrantedContinue: () => void;
  onExit: () => void;
}

export const VaultPermissionGate: React.FC<VaultPermissionGateProps> = ({
  permissions,
  onChangePermissions,
  onGrantedContinue,
  onExit,
}) => {
  const [sysNotifPerm, setSysNotifPerm] = useState(() => getLocalNotificationPermission());
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const notifAllowed = isNotificationPermissionAllowed(permissions);
  const allGranted = areAllVaultPermissionsGranted(permissions);

  const refreshSystemPermission = () => {
    setSysNotifPerm(getLocalNotificationPermission());
  };

  const handleAllowNotifications = async () => {
    setBusy(true);
    setFeedbackMsg('');
    if (sysNotifPerm === 'unsupported') {
      const next = saveVaultPermissions({ ...permissions, notificationsFallback: true });
      onChangePermissions(next);
      setBusy(false);
      return;
    }

    const res = await requestLocalNotificationPermission();
    setSysNotifPerm(res);
    if (res === 'granted') {
      void sendLocalDeviceNotification(
        'Private Vault Notifications Allowed',
        'Security alerts and vault status notifications are active.',
        'aio-vault-notif-ok'
      );
      setFeedbackMsg('Notification permission granted.');
    } else if (res === 'denied') {
      setFeedbackMsg(
        'Notifications are blocked in browser/phone settings. Please enable Notifications for this site and tap Re-check.'
      );
    } else {
      setFeedbackMsg('Please tap Allow in the browser prompt to enable Notifications.');
    }
    setBusy(false);
  };

  const handleAllowMediaPermission = (field: 'photos' | 'videos' | 'allFiles') => {
    setFeedbackMsg('');
    const next = saveVaultPermissions({ ...permissions, [field]: true });
    onChangePermissions(next);
  };

  const handleAllowAll = async () => {
    setBusy(true);
    setFeedbackMsg('');

    let nextPerms: VaultPermissionState = {
      ...permissions,
      photos: true,
      videos: true,
      allFiles: true,
    };

    if (sysNotifPerm === 'unsupported') {
      nextPerms = { ...nextPerms, notificationsFallback: true };
    } else if (sysNotifPerm !== 'granted') {
      const res = await requestLocalNotificationPermission();
      setSysNotifPerm(res);
      if (res === 'granted') {
        void sendLocalDeviceNotification(
          'All Private Vault Permissions Allowed',
          'Notifications, Photos, Videos, and Files access are enabled.',
          'aio-vault-all-ok'
        );
      } else {
        setFeedbackMsg(
          res === 'denied'
            ? 'Media & Files permissions saved, but Notifications are blocked in your browser settings. Enable Notifications and tap Re-check to unlock Private Vault.'
            : 'Please allow Notifications in the phone prompt to finish unlocking Private Vault.'
        );
      }
    }

    const saved = saveVaultPermissions(nextPerms);
    onChangePermissions(saved);
    setBusy(false);

    if (areAllVaultPermissionsGranted(saved)) {
      onGrantedContinue();
    }
  };

  const rows: {
    id: 'notifications' | 'photos' | 'videos' | 'allFiles';
    title: string;
    description: string;
    allowed: boolean;
    Icon: React.ComponentType<{ className?: string }>;
    onAllow: () => void;
    extraAction?: React.ReactNode;
  }[] = [
    {
      id: 'notifications',
      title: 'Device Notifications',
      description:
        sysNotifPerm === 'denied'
          ? 'Blocked by phone/browser. Enable in site settings, then tap Re-check.'
          : 'Required for Private Vault security alerts and device notifications.',
      allowed: notifAllowed,
      Icon: BellRing,
      onAllow: () => void handleAllowNotifications(),
      extraAction:
        sysNotifPerm === 'denied' ? (
          <button
            type="button"
            onClick={refreshSystemPermission}
            className="min-h-[36px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white inline-flex items-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Re-check</span>
          </button>
        ) : null,
    },
    {
      id: 'photos',
      title: 'Photos Access',
      description: 'Allow selecting, encrypting, and restoring photos from your device gallery.',
      allowed: permissions.photos,
      Icon: ImageIcon,
      onAllow: () => handleAllowMediaPermission('photos'),
    },
    {
      id: 'videos',
      title: 'Videos Access',
      description: 'Allow importing, playing, and securing private videos from your device.',
      allowed: permissions.videos,
      Icon: Video,
      onAllow: () => handleAllowMediaPermission('videos'),
    },
    {
      id: 'allFiles',
      title: 'All Files & Documents Access',
      description: 'Allow reading and storing PDFs, documents, archives, and any device files.',
      allowed: permissions.allFiles,
      Icon: FolderOpen,
      onAllow: () => handleAllowMediaPermission('allFiles'),
    },
  ];

  const grantedCount = rows.filter((r) => r.allowed).length;

  return (
    <div className="rounded-3xl bg-[#0A0914] text-white border border-white/[0.08] shadow-2xl p-5 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="min-h-[40px] px-3.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-bold inline-flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to App</span>
        </button>

        <span className="px-3 py-1 rounded-xl bg-white/[0.08] text-xs font-mono-tabular font-bold text-[#A78BFA]">
          {grantedCount} / 4 Allowed
        </span>
      </div>

      {/* Intro Banner */}
      <div className="text-center max-w-md mx-auto space-y-2.5">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center shadow-lg">
          <ShieldCheck className="h-7 w-7 text-white" />
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
          Private Vault Permissions Required
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          To keep your private photos, videos, and files secure, please allow Notifications, Photos,
          Videos, and All Files permissions before entering Private Vault.
        </p>
      </div>

      {feedbackMsg && (
        <div className="rounded-2xl bg-amber-500/15 border border-amber-400/30 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* 4 Required Permission Rows */}
      <div className="space-y-3">
        {rows.map((row) => {
          const Icon = row.Icon;
          return (
            <div
              key={row.id}
              className={`rounded-2xl p-4 border transition flex flex-wrap items-center justify-between gap-3 ${
                row.allowed
                  ? 'bg-emerald-500/10 border-emerald-400/35'
                  : 'bg-[#121022] border-white/[0.08]'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                    row.allowed
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-[#7C3AED]/20 text-[#A78BFA]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">{row.title}</p>
                  <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                    {row.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {row.extraAction}
                {row.allowed ? (
                  <span className="min-h-[36px] px-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-extrabold inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Allowed</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={row.onAllow}
                    className="min-h-[38px] px-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:opacity-95 text-white text-xs font-extrabold transition cursor-pointer"
                  >
                    Allow
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Action Controls */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        {!allGranted ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleAllowAll()}
            className="flex-1 min-h-[50px] px-6 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:opacity-95 disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{busy ? 'Checking Permissions...' : 'Allow All Permissions'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onGrantedContinue}
            className="flex-1 min-h-[50px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Lock className="h-4 w-4" />
            <span>Continue to Private Vault</span>
          </button>
        )}

        {!allGranted && (
          <button
            type="button"
            disabled
            className="min-h-[50px] px-5 rounded-2xl bg-white/[0.06] text-slate-400 text-xs font-bold inline-flex items-center justify-center gap-2 cursor-not-allowed"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Allow all 4 permissions to unlock</span>
          </button>
        )}
      </div>
    </div>
  );
};
