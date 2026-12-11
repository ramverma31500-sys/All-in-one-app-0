export interface NativePermissionsStatus {
  isNative: boolean;
  notifications: boolean;
  notificationsEnabledInOs?: boolean;
  camera: boolean;
  microphone: boolean;
  media: boolean;
  allGranted: boolean;
  sdkInt?: number;
}

interface AndroidNativeJavascriptInterface {
  getPermissionsStatus?: () => string;
  requestAllPermissions?: () => void;
  requestMicrophonePermission?: () => void;
  openAppPermissionsSettings?: () => void;
  openAppNotificationSettings?: () => void;
  updateMusicNotification?: (
    title: string,
    artist: string,
    album: string,
    isPlaying: boolean
  ) => void;
  updateMusicNotificationWithArt?: (
    title: string,
    artist: string,
    album: string,
    isPlaying: boolean,
    coverDataUrl: string
  ) => void;
  clearMusicNotification?: () => void;
  showDeviceNotification?: (title: string, body: string, tag: string) => void;
  scheduleNativeAlarm?: (
    alarmId: string,
    triggerAtMs: number,
    title: string,
    body: string
  ) => void;
  cancelNativeAlarm?: (alarmId: string) => void;
  saveBase64File?: (filename: string, mimeType: string, base64OrDataUrl: string) => boolean;
}

function getBridge(): AndroidNativeJavascriptInterface | null {
  if (typeof window === 'undefined') return null;
  const candidate = (window as unknown as { AndroidNative?: AndroidNativeJavascriptInterface })
    .AndroidNative;
  return candidate ?? null;
}

export function isAndroidNativeBridgeAvailable(): boolean {
  return getBridge() !== null;
}

export function getNativePermissionsStatus(): NativePermissionsStatus | null {
  const bridge = getBridge();
  if (!bridge?.getPermissionsStatus) return null;
  try {
    const raw = bridge.getPermissionsStatus();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<NativePermissionsStatus>;
    return {
      isNative: Boolean(parsed.isNative),
      notifications: Boolean(parsed.notifications),
      notificationsEnabledInOs:
        typeof parsed.notificationsEnabledInOs === 'boolean'
          ? parsed.notificationsEnabledInOs
          : Boolean(parsed.notifications),
      camera: Boolean(parsed.camera),
      microphone: Boolean(parsed.microphone),
      media: Boolean(parsed.media),
      allGranted: Boolean(parsed.allGranted),
      sdkInt: typeof parsed.sdkInt === 'number' ? parsed.sdkInt : undefined,
    };
  } catch {
    return null;
  }
}

export function openNativeNotificationSettings(): boolean {
  const bridge = getBridge();
  if (!bridge?.openAppNotificationSettings) return false;
  try {
    bridge.openAppNotificationSettings();
    return true;
  } catch {
    return false;
  }
}

export function openNativeAppPermissionsSettings(): boolean {
  const bridge = getBridge();
  if (!bridge?.openAppPermissionsSettings) return false;
  try {
    bridge.openAppPermissionsSettings();
    return true;
  } catch {
    return false;
  }
}

export function requestNativeMicrophonePermission(
  timeoutMs = 15000
): Promise<NativePermissionsStatus | null> {
  const bridge = getBridge();
  if (!bridge?.requestMicrophonePermission) {
    return requestNativeAllPermissions(timeoutMs);
  }

  return new Promise((resolve) => {
    let settled = false;
    const cleanup = () => {
      window.removeEventListener('aio-native-permissions-result', onResult as EventListener);
      window.clearTimeout(timer);
    };
    const finish = (status: NativePermissionsStatus | null) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(status);
    };

    const onResult = (ev: CustomEvent<NativePermissionsStatus>) => {
      finish(ev?.detail ?? getNativePermissionsStatus());
    };

    const timer = window.setTimeout(() => {
      finish(getNativePermissionsStatus());
    }, timeoutMs);

    window.addEventListener('aio-native-permissions-result', onResult as EventListener);
    try {
      bridge.requestMicrophonePermission?.();
    } catch {
      finish(getNativePermissionsStatus());
    }
  });
}

export function requestNativeAllPermissions(timeoutMs = 15000): Promise<NativePermissionsStatus | null> {
  const bridge = getBridge();
  if (!bridge?.requestAllPermissions) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    let settled = false;
    const cleanup = () => {
      window.removeEventListener('aio-native-permissions-result', onResult as EventListener);
      window.clearTimeout(timer);
    };
    const finish = (status: NativePermissionsStatus | null) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(status);
    };

    const onResult = (ev: CustomEvent<NativePermissionsStatus>) => {
      finish(ev?.detail ?? getNativePermissionsStatus());
    };

    const timer = window.setTimeout(() => {
      finish(getNativePermissionsStatus());
    }, timeoutMs);

    window.addEventListener('aio-native-permissions-result', onResult as EventListener);
    try {
      bridge.requestAllPermissions?.();
    } catch {
      finish(getNativePermissionsStatus());
    }
  });
}

export function syncNativeMusicNotification(
  title: string,
  artist: string,
  album: string,
  isPlaying: boolean,
  coverDataUrl?: string
) {
  const bridge = getBridge();
  if (!bridge) return;
  try {
    if (
      coverDataUrl &&
      coverDataUrl.startsWith('data:image') &&
      coverDataUrl.length < 350_000 &&
      bridge.updateMusicNotificationWithArt
    ) {
      bridge.updateMusicNotificationWithArt(title, artist, album, isPlaying, coverDataUrl);
      return;
    }
    bridge.updateMusicNotification?.(title, artist, album, isPlaying);
  } catch {
    // Ignore native bridge transient error
  }
}

export function clearNativeMusicNotification() {
  const bridge = getBridge();
  if (!bridge?.clearMusicNotification) return;
  try {
    bridge.clearMusicNotification();
  } catch {
    // Ignore
  }
}

export function showNativeDeviceNotification(title: string, body: string, tag: string): boolean {
  const bridge = getBridge();
  if (!bridge?.showDeviceNotification) return false;
  try {
    bridge.showDeviceNotification(title, body, tag);
    return true;
  } catch {
    return false;
  }
}

export function scheduleNativeAlarm(
  alarmId: string,
  triggerAtMs: number,
  title: string,
  body: string
): boolean {
  const bridge = getBridge();
  if (!bridge?.scheduleNativeAlarm) return false;
  try {
    bridge.scheduleNativeAlarm(alarmId, triggerAtMs, title, body);
    return true;
  } catch {
    return false;
  }
}

export function cancelNativeAlarm(alarmId: string): boolean {
  const bridge = getBridge();
  if (!bridge?.cancelNativeAlarm) return false;
  try {
    bridge.cancelNativeAlarm(alarmId);
    return true;
  } catch {
    return false;
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read blob as Data URL'));
      }
    };
    reader.onerror = () => reject(new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

export async function downloadFileWithNativeFallback(
  source: Blob | string,
  filename: string,
  mimeType = 'application/octet-stream'
): Promise<boolean> {
  const bridge = getBridge();
  if (bridge?.saveBase64File) {
    try {
      const dataUrl = typeof source === 'string' ? source : await blobToDataUrl(source);
      const saved = bridge.saveBase64File(filename, mimeType, dataUrl);
      if (saved) return true;
    } catch {
      // Fall through to anchor download fallback
    }
  }

  if (typeof source === 'string') {
    const link = document.createElement('a');
    link.href = source;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  }

  const url = URL.createObjectURL(source);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}
