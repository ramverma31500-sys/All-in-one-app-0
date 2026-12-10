import {
  clearNativeMusicNotification,
  syncNativeMusicNotification,
} from './androidBridge';

export type MediaSessionOwner = 'user-music' | 'my-music';

export interface MediaActionSet {
  onPlay: () => void;
  onPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeekBackward: (offsetSec: number) => void;
  onSeekForward: (offsetSec: number) => void;
  onSeekTo: (timeSec: number) => void;
  onStop: () => void;
}

let cachedLogoDataUrl: string | null = null;
let loadingLogoPromise: Promise<string | null> | null = null;
let activeOwner: MediaSessionOwner | null = null;
let currentHandlers: MediaActionSet | null = null;
let handlersRegistered = false;
let nativeListenerRegistered = false;
let lastActiveMeta: { title: string; artist: string; album: string } = {
  title: 'ALL IN ONE APP',
  artist: 'Offline Music · ALL IN ONE APP',
  album: 'ALL IN ONE APP',
};

export function getActiveMediaOwner(): MediaSessionOwner | null {
  return activeOwner;
}

export async function preloadAppLogoDataUrl(): Promise<string | null> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  if (loadingLogoPromise) return loadingLogoPromise;
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return null;

  loadingLogoPromise = (async () => {
    try {
      const resp = await fetch('/pwa-512x512.png', { cache: 'force-cache' });
      if (!resp.ok) return null;
      const blob = await resp.blob();
      return await new Promise<string | null>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = typeof reader.result === 'string' ? reader.result : null;
          if (result) cachedLogoDataUrl = result;
          resolve(result);
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      });
    } catch {
      return null;
    } finally {
      loadingLogoPromise = null;
    }
  })();

  return loadingLogoPromise;
}

export function buildMediaArtwork(customCoverUrl?: string): MediaImage[] {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const list: MediaImage[] = [];

  if (customCoverUrl) {
    list.push({ src: customCoverUrl, sizes: '512x512' });
  }
  if (cachedLogoDataUrl) {
    list.push({ src: cachedLogoDataUrl, sizes: '512x512', type: 'image/png' });
  }
  list.push(
    { src: `${origin}/pwa-512x512.png`, sizes: '512x512', type: 'image/png' },
    { src: `${origin}/pwa-192x192.png`, sizes: '192x192', type: 'image/png' }
  );

  return list;
}

function ensureNativeMediaActionListener() {
  if (nativeListenerRegistered || typeof window === 'undefined') return;
  window.addEventListener('aio-native-media-action', ((ev: CustomEvent<{ action?: string }>) => {
    const action = ev?.detail?.action;
    if (!action || !currentHandlers) return;
    if (action === 'play') currentHandlers.onPlay();
    else if (action === 'pause') currentHandlers.onPause();
    else if (action === 'previoustrack') currentHandlers.onPrevious();
    else if (action === 'nexttrack') currentHandlers.onNext();
    else if (action === 'stop') currentHandlers.onStop();
  }) as EventListener);
  nativeListenerRegistered = true;
}

function ensureGlobalMediaHandlers() {
  ensureNativeMediaActionListener();
  if (handlersRegistered) return;
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

  const ms = navigator.mediaSession;
  const bind = (action: MediaSessionAction, handler: MediaSessionActionHandler) => {
    try {
      ms.setActionHandler(action, handler);
    } catch {
      // Unsupported on this device
    }
  };

  bind('play', () => currentHandlers?.onPlay());
  bind('pause', () => currentHandlers?.onPause());
  bind('previoustrack', () => currentHandlers?.onPrevious());
  bind('nexttrack', () => currentHandlers?.onNext());
  bind('seekbackward', (details) => {
    currentHandlers?.onSeekBackward(details?.seekOffset || 10);
  });
  bind('seekforward', (details) => {
    currentHandlers?.onSeekForward(details?.seekOffset || 10);
  });
  bind('seekto', (details) => {
    if (typeof details?.seekTime === 'number') {
      currentHandlers?.onSeekTo(details.seekTime);
    }
  });
  bind('stop', () => currentHandlers?.onStop());

  handlersRegistered = true;
}

export function clearGlobalMediaHandlers() {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  const ms = navigator.mediaSession;
  const actions: MediaSessionAction[] = [
    'play',
    'pause',
    'previoustrack',
    'nexttrack',
    'seekbackward',
    'seekforward',
    'seekto',
    'stop',
  ];
  actions.forEach((action) => {
    try {
      ms.setActionHandler(action, null);
    } catch {
      // Ignore
    }
  });
  handlersRegistered = false;
  currentHandlers = null;
}

export function setMediaSessionForOwner(
  owner: MediaSessionOwner,
  meta: {
    title: string;
    artist?: string;
    album?: string;
    coverUrl?: string;
  },
  handlers: MediaActionSet,
  playbackState: MediaSessionPlaybackState = 'playing'
) {
  activeOwner = owner;
  currentHandlers = handlers;

  const cleanArtist = (meta.artist || 'Offline Music').trim();
  const artistWithApp = cleanArtist.toLowerCase().includes('all in one')
    ? cleanArtist
    : `${cleanArtist} · ALL IN ONE APP`;
  const cleanTitle = meta.title || 'ALL IN ONE APP';
  const cleanAlbum = meta.album ? `${meta.album} · ALL IN ONE APP` : 'ALL IN ONE APP';

  lastActiveMeta = {
    title: cleanTitle,
    artist: artistWithApp,
    album: cleanAlbum,
  };

  ensureGlobalMediaHandlers();
  syncNativeMusicNotification(
    cleanTitle,
    artistWithApp,
    cleanAlbum,
    playbackState === 'playing'
  );

  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

  const applyMeta = () => {
    if (activeOwner !== owner) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: cleanTitle,
        artist: artistWithApp,
        album: cleanAlbum,
        artwork: buildMediaArtwork(meta.coverUrl),
      });
      navigator.mediaSession.playbackState = playbackState;
    } catch {
      // Ignore MediaMetadata fallback errors
    }
  };

  applyMeta();

  if (!cachedLogoDataUrl) {
    void preloadAppLogoDataUrl().then((dataUrl) => {
      if (dataUrl && activeOwner === owner) {
        applyMeta();
      }
    });
  }
}

export function updateMediaSessionPlaybackState(
  owner: MediaSessionOwner,
  playbackState: MediaSessionPlaybackState
) {
  if (activeOwner !== owner) return;
  if (playbackState === 'none') {
    clearNativeMusicNotification();
  } else {
    syncNativeMusicNotification(
      lastActiveMeta.title,
      lastActiveMeta.artist,
      lastActiveMeta.album,
      playbackState === 'playing'
    );
  }
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.playbackState = playbackState;
  } catch {
    // Ignore
  }
}

export function updateMediaSessionPosition(
  owner: MediaSessionOwner,
  audio: HTMLAudioElement
) {
  if (activeOwner !== owner) return;
  if (
    typeof navigator === 'undefined' ||
    !('mediaSession' in navigator) ||
    typeof navigator.mediaSession.setPositionState !== 'function'
  ) {
    return;
  }
  const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
  const pos = Math.min(dur, Math.max(0, audio.currentTime || 0));
  if (dur > 0) {
    try {
      navigator.mediaSession.setPositionState({
        duration: dur,
        playbackRate: audio.playbackRate || 1,
        position: pos,
      });
    } catch {
      // Ignore transient position states
    }
  }
}

export function releaseMediaSessionOwner(owner: MediaSessionOwner) {
  if (activeOwner !== owner) return;
  activeOwner = null;
  clearNativeMusicNotification();
  if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = 'none';
    } catch {
      // Ignore
    }
  }
  clearGlobalMediaHandlers();
}
