import { getLocalNotificationPermission } from '../utils/timeAudio';

const VAULT_PERM_KEY = 'aio_vault_permissions_v1';
const ENTRY_NOTIF_PROMPT_KEY = 'aio_entry_notif_prompt_seen';

export interface VaultPermissionState {
  photos: boolean;
  videos: boolean;
  allFiles: boolean;
  notificationsFallback: boolean;
}

const DEFAULT_VAULT_PERMS: VaultPermissionState = {
  photos: false,
  videos: false,
  allFiles: false,
  notificationsFallback: false,
};

export function getVaultPermissions(): VaultPermissionState {
  try {
    const raw = localStorage.getItem(VAULT_PERM_KEY);
    if (!raw) return DEFAULT_VAULT_PERMS;
    const parsed = JSON.parse(raw) as Partial<VaultPermissionState>;
    return {
      photos: Boolean(parsed.photos),
      videos: Boolean(parsed.videos),
      allFiles: Boolean(parsed.allFiles),
      notificationsFallback: Boolean(parsed.notificationsFallback),
    };
  } catch {
    return DEFAULT_VAULT_PERMS;
  }
}

export function saveVaultPermissions(next: VaultPermissionState): VaultPermissionState {
  try {
    localStorage.setItem(VAULT_PERM_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function isNotificationPermissionAllowed(perms: VaultPermissionState): boolean {
  const sysPerm = getLocalNotificationPermission();
  if (sysPerm === 'granted') return true;
  if (sysPerm === 'unsupported') return perms.notificationsFallback;
  return false;
}

export function areAllVaultPermissionsGranted(perms?: VaultPermissionState): boolean {
  const state = perms ?? getVaultPermissions();
  return (
    isNotificationPermissionAllowed(state) &&
    state.photos &&
    state.videos &&
    state.allFiles
  );
}

export function clearVaultPermissions() {
  try {
    localStorage.removeItem(VAULT_PERM_KEY);
    localStorage.removeItem(ENTRY_NOTIF_PROMPT_KEY);
  } catch {
    // Ignore
  }
}

export function hasSeenEntryNotifPrompt(): boolean {
  try {
    return localStorage.getItem(ENTRY_NOTIF_PROMPT_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markEntryNotifPromptSeen() {
  try {
    localStorage.setItem(ENTRY_NOTIF_PROMPT_KEY, 'true');
  } catch {
    // Ignore
  }
}
