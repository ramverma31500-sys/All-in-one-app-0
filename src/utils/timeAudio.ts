import {
  getNativePermissionsStatus,
  requestNativeAllPermissions,
  showNativeDeviceNotification,
} from './androidBridge';

export type AlertToneId = 'chime' | 'bell' | 'pulse';

class OfflineTimeAudioEngine {
  private ctx: AudioContext | null = null;
  private loopInterval: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playPattern(tone: AlertToneId = 'chime') {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const scheduleNote = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = 'sine',
      peakGain = 0.22
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);

      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (tone === 'chime') {
      scheduleNote(587.33, 0, 0.24, 'sine', 0.2);
      scheduleNote(783.99, 0.14, 0.28, 'sine', 0.22);
      scheduleNote(1046.5, 0.28, 0.45, 'triangle', 0.2);
    } else if (tone === 'bell') {
      scheduleNote(880, 0, 0.45, 'triangle', 0.22);
      scheduleNote(1318.5, 0.02, 0.35, 'sine', 0.12);
      scheduleNote(880, 0.5, 0.45, 'triangle', 0.22);
    } else {
      scheduleNote(740, 0, 0.14, 'square', 0.12);
      scheduleNote(740, 0.2, 0.14, 'square', 0.12);
      scheduleNote(987.77, 0.4, 0.22, 'square', 0.13);
    }
  }

  startLoop(tone: AlertToneId = 'chime') {
    this.stopLoop();
    this.playPattern(tone);
    this.loopInterval = window.setInterval(() => {
      this.playPattern(tone);
    }, 1500);
  }

  stopLoop() {
    if (this.loopInterval !== null) {
      window.clearInterval(this.loopInterval);
      this.loopInterval = null;
    }
  }
}

export const timeAudio = new OfflineTimeAudioEngine();

export function triggerDeviceVibration(pattern: number[] = [280, 140, 280, 140, 320]) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore unsupported devices
  }
}

export function stopDeviceVibration() {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(0);
    }
  } catch {
    // Ignore
  }
}

export type LocalNotificationPermission = 'granted' | 'denied' | 'default' | 'unsupported';

export function getLocalNotificationPermission(): LocalNotificationPermission {
  const nativeStatus = getNativePermissionsStatus();
  if (nativeStatus?.isNative) {
    return nativeStatus.notifications ? 'granted' : 'default';
  }
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestLocalNotificationPermission(): Promise<LocalNotificationPermission> {
  const nativeBefore = getNativePermissionsStatus();
  if (nativeBefore?.isNative) {
    if (nativeBefore.notifications) return 'granted';
    const nativeAfter = await requestNativeAllPermissions();
    return nativeAfter?.notifications ? 'granted' : 'denied';
  }
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission;
  }
}

export async function sendLocalDeviceNotification(title: string, body: string, tag: string) {
  if (showNativeDeviceNotification(title, body, tag)) {
    return true;
  }
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const options = {
    body,
    tag,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    requireInteraction: true,
    renotify: true,
    vibrate: [300, 150, 300, 150, 300],
  } as NotificationOptions;

  try {
    if ('serviceWorker' in navigator) {
      const reg = await Promise.race([
        navigator.serviceWorker.ready,
        navigator.serviceWorker.getRegistration(),
        new Promise<undefined>((resolve) => window.setTimeout(() => resolve(undefined), 800)),
      ]);
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, options);
        return true;
      }
    }
  } catch {
    // Fallback to window Notification below
  }

  try {
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}
