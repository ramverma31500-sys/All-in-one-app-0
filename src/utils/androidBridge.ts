export interface NativePermissionsStatus {
  isNative: boolean;
  notifications: boolean;
  camera: boolean;
  media: boolean;
  allGranted: boolean;
}

interface AndroidNativeJavascriptInterface {
  getPermissionsStatus?: () => string;
  requestAllPermissions?: () => void;
  updateMusicNotification?: (
    title: string,
    artist: string,
    album: string,
    isPlaying: boolean
  ) => void;
  clearMusicNotification?: () => void;
  showDeviceNotification?: (title: string, body: string, tag: string) => void;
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
      camera: Boolean(parsed.camera),
      media: Boolean(parsed.media),
      allGranted: Boolean(parsed.allGranted),
    };
  } catch {
    return null;
  }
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
  isPlaying: boolean
) {
  const bridge = getBridge();
  if (!bridge?.updateMusicNotification) return;
  try {
    bridge.updateMusicNotification(title, artist, album, isPlaying);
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
