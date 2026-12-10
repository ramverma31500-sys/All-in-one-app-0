import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BundledTrack,
  getInitialBundledTracks,
  hydrateBundledTracksMetadata,
  loadManifestTracksImmediate,
} from '../data/myMusicLibrary';
import { dbService } from '../services/db';
import {
  cacheAudioFileOffline,
  getCachedAudioBlobUrl,
  isAudioCachedOffline,
} from '../services/offlineMusicCache';
import {
  clearNativeMusicNotification,
} from '../utils/androidBridge';
import {
  preloadAppLogoDataUrl,
  releaseMediaSessionOwner,
  setMediaSessionForOwner,
  updateMediaSessionPlaybackState,
  updateMediaSessionPosition,
} from '../utils/mediaArtwork';

function isNativeAppRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as {
    Capacitor?: { isNativePlatform?: () => boolean };
    AndroidNative?: unknown;
  };
  return Boolean(w.Capacitor?.isNativePlatform?.() || w.AndroidNative);
}

export type MyMusicRepeatMode = 'off' | 'all' | 'one';

export interface MyMusicRecentEntry {
  id: string;
  playedAt: number;
}

const STORAGE_KEYS = {
  FAVORITES: 'aio_my_music_favorites_v1',
  RECENT: 'aio_my_music_recent_v1',
  SHUFFLE: 'aio_my_music_shuffle_v1',
  REPEAT: 'aio_my_music_repeat_v1',
  VOLUME: 'aio_my_music_volume_v1',
  MIX: 'aio_my_music_mix_v1',
} as const;

interface StoredMixSettings {
  enabled: boolean;
  bass: number;
  treble: number;
}

const DEFAULT_MIX: StoredMixSettings = {
  enabled: false,
  bass: 4,
  treble: 3,
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearMyMusicLocalState() {
  try {
    localStorage.removeItem(STORAGE_KEYS.FAVORITES);
    localStorage.removeItem(STORAGE_KEYS.RECENT);
    localStorage.removeItem(STORAGE_KEYS.SHUFFLE);
    localStorage.removeItem(STORAGE_KEYS.REPEAT);
    localStorage.removeItem(STORAGE_KEYS.VOLUME);
    localStorage.removeItem(STORAGE_KEYS.MIX);
  } catch {
    // Ignore
  }
}

interface MyMusicProgressValue {
  currentTime: number;
  duration: number;
}

interface MyMusicContextValue {
  tracks: BundledTrack[];
  categories: string[];
  isLoadingLibrary: boolean;
  currentTrack: BundledTrack | null;
  isPlaying: boolean;
  volume: number;
  isShuffle: boolean;
  repeatMode: MyMusicRepeatMode;
  favoriteIds: Set<string>;
  recentTracks: (BundledTrack & { playedAt: number })[];
  favoriteTracks: BundledTrack[];
  isPlayerOpen: boolean;
  isActiveMiniPlayer: boolean;
  playbackError: string | null;
  mediaSessionSupported: boolean;
  mixEnabled: boolean;
  bassLevel: number;
  trebleLevel: number;
  cachedTrackIds: Set<string>;
  isCachingOffline: boolean;
  setIsPlayerOpen: (open: boolean) => void;
  clearPlaybackError: () => void;
  reloadLibrary: () => Promise<void>;
  cacheAllTracksOffline: () => Promise<void>;
  playTrack: (trackId: string, queueIds?: string[], openPlayer?: boolean) => Promise<void>;
  playShuffleAll: (queueIds?: string[], openPlayer?: boolean) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  playNext: () => Promise<void>;
  playPrevious: () => Promise<void>;
  seekTo: (seconds: number) => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleFavorite: (trackId: string) => void;
  isFavorite: (trackId: string) => boolean;
  stopMyMusic: () => void;
  setMixEnabled: (enabled: boolean) => void;
  toggleMixEnabled: () => void;
  setBassLevel: (db: number) => void;
  setTrebleLevel: (db: number) => void;
  resetMixLevels: () => void;
}

const MyMusicContext = createContext<MyMusicContextValue | null>(null);
const MyMusicProgressContext = createContext<MyMusicProgressValue>({
  currentTime: 0,
  duration: 0,
});

export const MyMusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tracks, setTracks] = useState<BundledTrack[]>(() => getInitialBundledTracks());
  const [isLoadingLibrary, setIsLoadingLibrary] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [queueIds, setQueueIds] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isActiveMiniPlayer, setIsActiveMiniPlayer] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const [favoriteList, setFavoriteList] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.FAVORITES, [])
  );
  const [recentEntries, setRecentEntries] = useState<MyMusicRecentEntry[]>(() =>
    readJsonStorage<MyMusicRecentEntry[]>(STORAGE_KEYS.RECENT, [])
  );
  const [isShuffle, setIsShuffle] = useState<boolean>(() =>
    readJsonStorage<boolean>(STORAGE_KEYS.SHUFFLE, false)
  );
  const [repeatMode, setRepeatMode] = useState<MyMusicRepeatMode>(() => {
    const saved = readJsonStorage<string>(STORAGE_KEYS.REPEAT, 'off');
    return saved === 'all' || saved === 'one' ? saved : 'off';
  });
  const [volume, setVolumeState] = useState<number>(() => {
    const saved = readJsonStorage<number>(STORAGE_KEYS.VOLUME, 0.9);
    return typeof saved === 'number' && Number.isFinite(saved)
      ? Math.min(1, Math.max(0, saved))
      : 0.9;
  });
  const initialMix = useMemo(() => {
    const saved = readJsonStorage<Partial<StoredMixSettings>>(STORAGE_KEYS.MIX, DEFAULT_MIX);
    const clampDb = (v: unknown, fb: number) =>
      typeof v === 'number' && Number.isFinite(v) ? Math.min(12, Math.max(-12, Math.round(v))) : fb;
    return {
      enabled: Boolean(saved?.enabled),
      bass: clampDb(saved?.bass, DEFAULT_MIX.bass),
      treble: clampDb(saved?.treble, DEFAULT_MIX.treble),
    };
  }, []);
  const [mixEnabled, setMixEnabledState] = useState<boolean>(initialMix.enabled);
  const [bassLevel, setBassLevelState] = useState<number>(initialMix.bass);
  const [trebleLevel, setTrebleLevelState] = useState<number>(initialMix.treble);
  const [cachedTrackIds, setCachedTrackIds] = useState<Set<string>>(() => new Set());
  const [isCachingOffline, setIsCachingOffline] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const bassFilterRef = useRef<BiquadFilterNode | null>(null);
  const trebleFilterRef = useRef<BiquadFilterNode | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);
  const preResolvedBlobUrlsRef = useRef<Map<string, string>>(new Map());
  const playRequestIdRef = useRef(0);
  const isCachingOfflineRef = useRef(false);
  const isReloadingRef = useRef(false);
  const isMountedRef = useRef(true);
  const lastPositionSyncRef = useRef(0);
  const durationRef = useRef(0);

  const revokeActiveObjectUrl = useCallback(() => {
    if (activeObjectUrlRef.current) {
      const values = Array.from(preResolvedBlobUrlsRef.current.values());
      if (!values.includes(activeObjectUrlRef.current)) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
      activeObjectUrlRef.current = null;
    }
  }, []);

  const tracksRef = useRef<BundledTrack[]>([]);
  const queueIdsRef = useRef<string[]>([]);
  const currentTrackIdRef = useRef<string | null>(null);
  const isShuffleRef = useRef<boolean>(isShuffle);
  const repeatModeRef = useRef<MyMusicRepeatMode>(repeatMode);
  const mixEnabledRef = useRef<boolean>(mixEnabled);
  const bassLevelRef = useRef<number>(bassLevel);
  const trebleLevelRef = useRef<number>(trebleLevel);
  const cachedTrackIdsRef = useRef<Set<string>>(cachedTrackIds);

  tracksRef.current = tracks;
  queueIdsRef.current = queueIds;
  currentTrackIdRef.current = currentTrackId;
  isShuffleRef.current = isShuffle;
  repeatModeRef.current = repeatMode;
  mixEnabledRef.current = mixEnabled;
  bassLevelRef.current = bassLevel;
  trebleLevelRef.current = trebleLevel;
  cachedTrackIdsRef.current = cachedTrackIds;
  durationRef.current = duration;

  const applyMixToGraph = useCallback(
    (enabled: boolean, bass: number, treble: number) => {
      const ctx = audioCtxRef.current;
      const bassNode = bassFilterRef.current;
      const trebleNode = trebleFilterRef.current;
      if (!ctx || !bassNode || !trebleNode) return;
      const targetBass = enabled ? bass : 0;
      const targetTreble = enabled ? treble : 0;
      try {
        bassNode.gain.setTargetAtTime(targetBass, ctx.currentTime, 0.02);
        trebleNode.gain.setTargetAtTime(targetTreble, ctx.currentTime, 0.02);
      } catch {
        bassNode.gain.value = targetBass;
        trebleNode.gain.value = targetTreble;
      }
    },
    []
  );

  const ensureAudioGraph = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || typeof window === 'undefined') return;

    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;

      try {
        const ctx = new Ctx();
        const source = ctx.createMediaElementSource(audio);
        const bassFilter = ctx.createBiquadFilter();
        bassFilter.type = 'lowshelf';
        bassFilter.frequency.value = 115;

        const trebleFilter = ctx.createBiquadFilter();
        trebleFilter.type = 'highshelf';
        trebleFilter.frequency.value = 4200;

        source.connect(bassFilter);
        bassFilter.connect(trebleFilter);
        trebleFilter.connect(ctx.destination);

        audioCtxRef.current = ctx;
        sourceNodeRef.current = source;
        bassFilterRef.current = bassFilter;
        trebleFilterRef.current = trebleFilter;
      } catch {
        return;
      }
    }

    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => {});
    }

    applyMixToGraph(mixEnabledRef.current, bassLevelRef.current, trebleLevelRef.current);
  }, [applyMixToGraph]);

  const currentTrack = useMemo(
    () => tracks.find((t) => t.id === currentTrackId) || null,
    [tracks, currentTrackId]
  );

  const favoriteIds = useMemo(() => new Set(favoriteList), [favoriteList]);

  const favoriteTracks = useMemo(
    () => tracks.filter((t) => favoriteIds.has(t.id)),
    [tracks, favoriteIds]
  );

  const recentTracks = useMemo(() => {
    const trackMap = new Map(tracks.map((t) => [t.id, t]));
    return recentEntries
      .map((entry) => {
        const track = trackMap.get(entry.id);
        return track ? { ...track, playedAt: entry.playedAt } : null;
      })
      .filter((item): item is BundledTrack & { playedAt: number } => item !== null);
  }, [tracks, recentEntries]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(tracks.map((t) => t.category).filter(Boolean)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [tracks]);

  const mediaSessionSupported =
    typeof navigator !== 'undefined' && 'mediaSession' in navigator;

  const warmCachedBlobUrl = useCallback(async (audioUrl: string) => {
    if (preResolvedBlobUrlsRef.current.has(audioUrl)) return;
    const blobUrl = await getCachedAudioBlobUrl(audioUrl);
    if (!blobUrl) return;
    if (!isMountedRef.current) {
      URL.revokeObjectURL(blobUrl);
      return;
    }
    if (!preResolvedBlobUrlsRef.current.has(audioUrl)) {
      preResolvedBlobUrlsRef.current.set(audioUrl, blobUrl);
    } else {
      URL.revokeObjectURL(blobUrl);
    }
  }, []);

  const refreshCachedStatus = useCallback(
    async (trackList: BundledTrack[]) => {
      if (trackList.length === 0) return;
      const checks = await Promise.all(
        trackList.map(async (t) => ((await isAudioCachedOffline(t.audioUrl)) ? t : null))
      );
      if (!isMountedRef.current) return;
      const cached = checks.filter((t): t is BundledTrack => Boolean(t));
      setCachedTrackIds(new Set(cached.map((t) => t.id)));
      for (const track of cached) {
        void warmCachedBlobUrl(track.audioUrl);
      }
    },
    [warmCachedBlobUrl]
  );

  const cacheAllTracksOffline = useCallback(async () => {
    if (isCachingOfflineRef.current) return;
    const list = tracksRef.current;
    if (list.length === 0) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      await refreshCachedStatus(list);
      return;
    }

    isCachingOfflineRef.current = true;
    setIsCachingOffline(true);
    try {
      for (const track of list) {
        if (!isMountedRef.current) break;
        const alreadyCached = await isAudioCachedOffline(track.audioUrl);
        if (alreadyCached) {
          if (!isMountedRef.current) break;
          setCachedTrackIds((prev) => {
            if (prev.has(track.id)) return prev;
            const next = new Set(prev);
            next.add(track.id);
            return next;
          });
          void warmCachedBlobUrl(track.audioUrl);
          continue;
        }
        const ok = await cacheAudioFileOffline(track.audioUrl);
        if (ok && isMountedRef.current) {
          setCachedTrackIds((prev) => {
            const next = new Set(prev);
            next.add(track.id);
            return next;
          });
          void warmCachedBlobUrl(track.audioUrl);
        }
      }
    } finally {
      isCachingOfflineRef.current = false;
      if (isMountedRef.current) {
        setIsCachingOffline(false);
      }
    }
  }, [refreshCachedStatus, warmCachedBlobUrl]);

  const reloadLibrary = useCallback(async () => {
    if (isReloadingRef.current) return;
    isReloadingRef.current = true;
    setIsLoadingLibrary(true);
    try {
      const { tracks: immediate, manifestIds } = await loadManifestTracksImmediate();
      if (!isMountedRef.current) return;
      setTracks((prev) => {
        const prevCoverMap = new Map(
          prev.filter((t) => Boolean(t.coverUrl)).map((t) => [t.id, t.coverUrl])
        );
        return immediate.map((t) => ({
          ...t,
          coverUrl: t.coverUrl || prevCoverMap.get(t.id),
        }));
      });
      tracksRef.current = immediate;

      if (isNativeAppRuntime()) {
        // Bundled songs live directly inside APK assets; mark cached immediately with zero RAM/I/O overhead
        setCachedTrackIds(new Set(immediate.map((t) => t.id)));
        return;
      }

      void refreshCachedStatus(immediate);

      // Defer heavy offline prefetch & ID3 hydration briefly so app UI launches instantaneously without hang
      await new Promise((r) => setTimeout(r, 900));
      if (!isMountedRef.current) return;

      if (typeof navigator === 'undefined' || navigator.onLine !== false) {
        void cacheAllTracksOffline();
      }

      const hydrated = await hydrateBundledTracksMetadata(
        immediate,
        manifestIds,
        (updatedTrack) => {
          if (!isMountedRef.current) return;
          setTracks((prev) =>
            prev.map((t) => (t.id === updatedTrack.id ? updatedTrack : t))
          );
        }
      );
      if (!isMountedRef.current) return;
      setTracks(hydrated);
      tracksRef.current = hydrated;
    } finally {
      isReloadingRef.current = false;
      if (isMountedRef.current) {
        setIsLoadingLibrary(false);
      }
    }
  }, [cacheAllTracksOffline, refreshCachedStatus]);

  useEffect(() => {
    isMountedRef.current = true;
    if (!isNativeAppRuntime()) {
      void preloadAppLogoDataUrl();
    }
    void reloadLibrary();
    const handleOnline = () => {
      if (!isNativeAppRuntime()) {
        void cacheAllTracksOffline();
      }
    };
    window.addEventListener('online', handleOnline);
    const blobUrlMap = preResolvedBlobUrlsRef.current;
    return () => {
      isMountedRef.current = false;
      window.removeEventListener('online', handleOnline);
      clearNativeMusicNotification();
      blobUrlMap.forEach((url) => URL.revokeObjectURL(url));
      blobUrlMap.clear();
    };
  }, [cacheAllTracksOffline, reloadLibrary]);

  const recordRecentPlay = useCallback((trackId: string) => {
    setRecentEntries((prev) => {
      const filtered = prev.filter((item) => item.id !== trackId);
      const next = [{ id: trackId, playedAt: Date.now() }, ...filtered].slice(0, 30);
      writeJsonStorage(STORAGE_KEYS.RECENT, next);
      return next;
    });
  }, []);

  const resolveActiveQueue = useCallback((): BundledTrack[] => {
    const all = tracksRef.current;
    if (all.length === 0) return [];
    const ids = queueIdsRef.current;
    if (ids.length === 0) return all;
    const map = new Map(all.map((t) => [t.id, t]));
    const resolved = ids.map((id) => map.get(id)).filter((t): t is BundledTrack => Boolean(t));
    return resolved.length > 0 ? resolved : all;
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    const limit =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : durationRef.current;
    const clamped = Math.max(0, Math.min(seconds, limit || 0));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
    updateMediaSessionPosition('my-music', audio);
  }, []);

  const playNextRef = useRef<() => Promise<void>>(async () => {});
  const playPreviousRef = useRef<() => Promise<void>>(async () => {});
  const togglePlayPauseRef = useRef<() => Promise<void>>(async () => {});
  const stopMyMusicRef = useRef<() => void>(() => {});

  const claimMediaControls = useCallback(
    (track: BundledTrack, state: MediaSessionPlaybackState) => {
      setMediaSessionForOwner(
        'my-music',
        {
          title: track.title,
          artist: track.artist || 'My Music',
          album: track.album || 'My Music',
          coverUrl: track.coverUrl,
        },
        {
          onPlay: () => {
            const audio = audioRef.current;
            if (audio && audio.paused) {
              void togglePlayPauseRef.current();
            }
          },
          onPause: () => {
            const audio = audioRef.current;
            if (audio && !audio.paused) {
              void togglePlayPauseRef.current();
            }
          },
          onPrevious: () => {
            void playPreviousRef.current();
          },
          onNext: () => {
            void playNextRef.current();
          },
          onSeekBackward: (offsetSec) => {
            const audio = audioRef.current;
            if (audio) seekTo(Math.max(0, audio.currentTime - offsetSec));
          },
          onSeekForward: (offsetSec) => {
            const audio = audioRef.current;
            if (audio) seekTo(audio.currentTime + offsetSec);
          },
          onSeekTo: (timeSec) => {
            seekTo(timeSec);
          },
          onStop: () => {
            stopMyMusicRef.current();
          },
        },
        state
      );
    },
    [seekTo]
  );

  const playTrack = useCallback(
    async (trackId: string, customQueueIds?: string[], openPlayer = false) => {
      const audio = audioRef.current;
      if (!audio) return;

      const target = tracksRef.current.find((t) => t.id === trackId);
      if (!target) {
        setPlaybackError('This track is not available in the bundled library.');
        return;
      }

      if (customQueueIds && customQueueIds.length > 0) {
        setQueueIds(customQueueIds);
        queueIdsRef.current = customQueueIds;
      } else if (queueIdsRef.current.length === 0) {
        const allIds = tracksRef.current.map((t) => t.id);
        setQueueIds(allIds);
        queueIdsRef.current = allIds;
      }

      window.dispatchEvent(
        new CustomEvent('aio:audio-claim', { detail: { source: 'my-music' } })
      );

      const reqId = ++playRequestIdRef.current;
      setPlaybackError(null);
      setIsActiveMiniPlayer(true);

      const isSameTrackLoaded = currentTrackIdRef.current === trackId && Boolean(audio.src);
      const preResolvedBlobUrl = preResolvedBlobUrlsRef.current.get(target.audioUrl);
      const fromOfflineCache = Boolean(preResolvedBlobUrl) || cachedTrackIdsRef.current.has(trackId);

      if (!isSameTrackLoaded) {
        revokeActiveObjectUrl();
        if (preResolvedBlobUrl) {
          activeObjectUrlRef.current = preResolvedBlobUrl;
          audio.src = preResolvedBlobUrl;
        } else {
          audio.src = target.audioUrl;
          if (!isNativeAppRuntime()) {
            if (typeof navigator === 'undefined' || navigator.onLine !== false) {
              void cacheAudioFileOffline(target.audioUrl).then((ok) => {
                if (ok && isMountedRef.current) {
                  setCachedTrackIds((prev) => {
                    if (prev.has(trackId)) return prev;
                    const next = new Set(prev);
                    next.add(trackId);
                    return next;
                  });
                  void warmCachedBlobUrl(target.audioUrl);
                }
              });
            } else {
              void warmCachedBlobUrl(target.audioUrl);
            }
          }
        }
        audio.load();
      } else {
        audio.currentTime = 0;
      }

      audio.loop = repeatModeRef.current === 'one';
      setCurrentTrackId(trackId);
      currentTrackIdRef.current = trackId;
      setCurrentTime(0);
      setDuration(target.duration || 0);
      if (openPlayer) {
        setIsPlayerOpen(true);
      }

      claimMediaControls(target, 'playing');
      recordRecentPlay(trackId);

      try {
        if (mixEnabledRef.current || audioCtxRef.current) {
          ensureAudioGraph();
        }
        await audio.play();
        if (reqId !== playRequestIdRef.current) return;
        setIsPlaying(true);
        updateMediaSessionPlaybackState('my-music', 'playing');
        updateMediaSessionPosition('my-music', audio);

        void dbService.logActivity({
          type: 'music',
          title: `My Music: "${target.title}"`,
          detail: `${target.artist} · ${target.category}`,
        });
      } catch (err) {
        if (
          reqId !== playRequestIdRef.current ||
          (err instanceof DOMException && err.name === 'AbortError')
        ) {
          return;
        }
        setIsPlaying(false);
        updateMediaSessionPlaybackState('my-music', 'paused');
        const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
        setPlaybackError(
          isOffline && !fromOfflineCache
            ? 'This song has not finished saving offline yet. Connect briefly to cache it.'
            : 'Unable to start playback. Tap Play to try again.'
        );
      }
    },
    [
      claimMediaControls,
      ensureAudioGraph,
      recordRecentPlay,
      revokeActiveObjectUrl,
      warmCachedBlobUrl,
    ]
  );

  const playTrackRef = useRef(playTrack);
  playTrackRef.current = playTrack;

  const playNext = useCallback(async () => {
    const queue = resolveActiveQueue();
    if (queue.length === 0) return;

    const currentIdx = queue.findIndex((t) => t.id === currentTrackIdRef.current);

    if (isShuffleRef.current && queue.length > 1) {
      let randIdx = Math.floor(Math.random() * queue.length);
      if (randIdx === currentIdx) {
        randIdx = (randIdx + 1) % queue.length;
      }
      await playTrack(queue[randIdx].id);
      return;
    }

    if (currentIdx === -1) {
      await playTrack(queue[0].id);
      return;
    }

    const nextIdx = (currentIdx + 1) % queue.length;
    await playTrack(queue[nextIdx].id);
  }, [playTrack, resolveActiveQueue]);

  playNextRef.current = playNext;

  const playPrevious = useCallback(async () => {
    const audio = audioRef.current;
    const queue = resolveActiveQueue();
    if (queue.length === 0) return;

    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      updateMediaSessionPosition('my-music', audio);
      return;
    }

    const currentIdx = queue.findIndex((t) => t.id === currentTrackIdRef.current);
    const prevIdx = currentIdx <= 0 ? queue.length - 1 : currentIdx - 1;
    await playTrack(queue[prevIdx].id);
  }, [playTrack, resolveActiveQueue]);

  playPreviousRef.current = playPrevious;

  const playShuffleAll = useCallback(
    async (customQueueIds?: string[], openPlayer = false) => {
      const poolIds =
        customQueueIds && customQueueIds.length > 0
          ? customQueueIds
          : tracksRef.current.map((t) => t.id);
      if (poolIds.length === 0) return;

      const targetId = isShuffleRef.current
        ? poolIds[Math.floor(Math.random() * poolIds.length)]
        : poolIds[0];
      await playTrack(targetId, poolIds, openPlayer);
    },
    [playTrack]
  );

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrackIdRef.current) {
      if (tracksRef.current.length > 0) {
        await playTrack(tracksRef.current[0].id);
      }
      return;
    }

    const activeTrack = tracksRef.current.find((t) => t.id === currentTrackIdRef.current);

    if (audio.paused) {
      window.dispatchEvent(
        new CustomEvent('aio:audio-claim', { detail: { source: 'my-music' } })
      );
      setIsActiveMiniPlayer(true);
      if (activeTrack) {
        claimMediaControls(activeTrack, 'playing');
      }
      try {
        if (mixEnabledRef.current || audioCtxRef.current) {
          ensureAudioGraph();
        }
        await audio.play();
        setIsPlaying(true);
        updateMediaSessionPlaybackState('my-music', 'playing');
        updateMediaSessionPosition('my-music', audio);
      } catch {
        setPlaybackError('Tap Play again to resume audio.');
      }
    } else {
      audio.pause();
      setIsPlaying(false);
      updateMediaSessionPlaybackState('my-music', 'paused');
      updateMediaSessionPosition('my-music', audio);
    }
  }, [claimMediaControls, ensureAudioGraph, playTrack]);

  togglePlayPauseRef.current = togglePlayPause;

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.min(1, Math.max(0, vol));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    writeJsonStorage(STORAGE_KEYS.VOLUME, clamped);
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffle((prev) => {
      const next = !prev;
      isShuffleRef.current = next;
      writeJsonStorage(STORAGE_KEYS.SHUFFLE, next);
      return next;
    });
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      const next: MyMusicRepeatMode = prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off';
      repeatModeRef.current = next;
      if (audioRef.current) {
        audioRef.current.loop = next === 'one';
      }
      writeJsonStorage(STORAGE_KEYS.REPEAT, next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((trackId: string) => {
    setFavoriteList((prev) => {
      const exists = prev.includes(trackId);
      const next = exists ? prev.filter((id) => id !== trackId) : [trackId, ...prev];
      writeJsonStorage(STORAGE_KEYS.FAVORITES, next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (trackId: string) => favoriteIds.has(trackId),
    [favoriteIds]
  );

  const stopMyMusic = useCallback(() => {
    playRequestIdRef.current += 1;
    currentTrackIdRef.current = null;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    revokeActiveObjectUrl();
    setIsPlaying(false);
    setCurrentTrackId(null);
    setCurrentTime(0);
    setDuration(0);
    setIsPlayerOpen(false);
    setIsActiveMiniPlayer(false);
    setPlaybackError(null);
    releaseMediaSessionOwner('my-music');
  }, [revokeActiveObjectUrl]);

  stopMyMusicRef.current = stopMyMusic;

  const clearPlaybackError = useCallback(() => setPlaybackError(null), []);

  const setMixEnabled = useCallback(
    (enabled: boolean) => {
      setMixEnabledState(enabled);
      mixEnabledRef.current = enabled;
      if (enabled) {
        ensureAudioGraph();
      } else {
        applyMixToGraph(false, bassLevelRef.current, trebleLevelRef.current);
      }
      writeJsonStorage(STORAGE_KEYS.MIX, {
        enabled,
        bass: bassLevelRef.current,
        treble: trebleLevelRef.current,
      });
    },
    [applyMixToGraph, ensureAudioGraph]
  );

  const toggleMixEnabled = useCallback(() => {
    setMixEnabled(!mixEnabledRef.current);
  }, [setMixEnabled]);

  const setBassLevel = useCallback(
    (db: number) => {
      const clamped = Math.min(12, Math.max(-12, Math.round(db)));
      setBassLevelState(clamped);
      bassLevelRef.current = clamped;
      if (mixEnabledRef.current) {
        ensureAudioGraph();
      } else {
        applyMixToGraph(false, clamped, trebleLevelRef.current);
      }
      writeJsonStorage(STORAGE_KEYS.MIX, {
        enabled: mixEnabledRef.current,
        bass: clamped,
        treble: trebleLevelRef.current,
      });
    },
    [applyMixToGraph, ensureAudioGraph]
  );

  const setTrebleLevel = useCallback(
    (db: number) => {
      const clamped = Math.min(12, Math.max(-12, Math.round(db)));
      setTrebleLevelState(clamped);
      trebleLevelRef.current = clamped;
      if (mixEnabledRef.current) {
        ensureAudioGraph();
      } else {
        applyMixToGraph(false, bassLevelRef.current, clamped);
      }
      writeJsonStorage(STORAGE_KEYS.MIX, {
        enabled: mixEnabledRef.current,
        bass: bassLevelRef.current,
        treble: clamped,
      });
    },
    [applyMixToGraph, ensureAudioGraph]
  );

  const resetMixLevels = useCallback(() => {
    setBassLevelState(0);
    setTrebleLevelState(0);
    bassLevelRef.current = 0;
    trebleLevelRef.current = 0;
    applyMixToGraph(mixEnabledRef.current, 0, 0);
    writeJsonStorage(STORAGE_KEYS.MIX, {
      enabled: mixEnabledRef.current,
      bass: 0,
      treble: 0,
    });
  }, [applyMixToGraph]);

  // Listen for Music Player claiming audio focus so players never overlap
  useEffect(() => {
    const handleClaim = (event: Event) => {
      const custom = event as CustomEvent<{ source?: string }>;
      if (custom.detail?.source && custom.detail.source !== 'my-music') {
        const audio = audioRef.current;
        if (audio && !audio.paused) {
          audio.pause();
        }
        setIsPlaying(false);
        setIsActiveMiniPlayer(false);
      }
    };
    window.addEventListener('aio:audio-claim', handleClaim);
    return () => window.removeEventListener('aio:audio-claim', handleClaim);
  }, []);

  // Initialize persistent HTMLAudioElement once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.volume = volume;
    audio.setAttribute('playsinline', 'true');
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      const nowTime = audio.currentTime || 0;
      setCurrentTime(nowTime);
      const nowMs = Date.now();
      if (nowMs - lastPositionSyncRef.current >= 1000) {
        lastPositionSyncRef.current = nowMs;
        updateMediaSessionPosition('my-music', audio);
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        updateMediaSessionPosition('my-music', audio);
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      updateMediaSessionPlaybackState('my-music', 'playing');
      updateMediaSessionPosition('my-music', audio);
    };

    const handlePause = () => {
      setIsPlaying(false);
      updateMediaSessionPlaybackState('my-music', 'paused');
      updateMediaSessionPosition('my-music', audio);
    };

    const handleSeeked = () => {
      updateMediaSessionPosition('my-music', audio);
    };

    const handleError = () => {
      if (!audio.getAttribute('src') || !currentTrackIdRef.current) {
        return;
      }
      if (
        activeObjectUrlRef.current &&
        audio.getAttribute('src') === activeObjectUrlRef.current &&
        (typeof navigator === 'undefined' || navigator.onLine !== false)
      ) {
        const track = tracksRef.current.find((t) => t.id === currentTrackIdRef.current);
        if (track && track.audioUrl) {
          preResolvedBlobUrlsRef.current.delete(track.audioUrl);
          revokeActiveObjectUrl();
          audio.src = track.audioUrl;
          audio.load();
          void audio.play().catch(() => {
            setIsPlaying(false);
            setPlaybackError('Audio file could not be decoded on this device.');
          });
          return;
        }
      }
      setIsPlaying(false);
      setPlaybackError('Audio file could not be decoded on this device.');
    };

    const handleEnded = () => {
      if (repeatModeRef.current === 'one') {
        audio.currentTime = 0;
        void audio.play().catch(() => setIsPlaying(false));
        return;
      }

      const queue = resolveActiveQueue();
      if (queue.length === 0) {
        setIsPlaying(false);
        return;
      }

      const currentIdx = queue.findIndex((t) => t.id === currentTrackIdRef.current);

      if (isShuffleRef.current && queue.length > 1) {
        let randIdx = Math.floor(Math.random() * queue.length);
        if (randIdx === currentIdx) randIdx = (randIdx + 1) % queue.length;
        void playTrackRef.current(queue[randIdx].id);
        return;
      }

      if (currentIdx >= 0 && currentIdx + 1 < queue.length) {
        void playTrackRef.current(queue[currentIdx + 1].id);
        return;
      }

      if (repeatModeRef.current === 'all') {
        void playTrackRef.current(queue[0].id);
        return;
      }

      setIsPlaying(false);
      setCurrentTime(0);
      updateMediaSessionPlaybackState('my-music', 'paused');
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleLoadedMetadata);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('seeked', handleSeeked);
    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleLoadedMetadata);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('seeked', handleSeeked);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      revokeActiveObjectUrl();
      releaseMediaSessionOwner('my-music');
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const contextValue = useMemo<MyMusicContextValue>(
    () => ({
      tracks,
      categories,
      isLoadingLibrary,
      currentTrack,
      isPlaying,
      volume,
      isShuffle,
      repeatMode,
      favoriteIds,
      recentTracks,
      favoriteTracks,
      isPlayerOpen,
      isActiveMiniPlayer,
      playbackError,
      mediaSessionSupported,
      mixEnabled,
      bassLevel,
      trebleLevel,
      cachedTrackIds,
      isCachingOffline,
      setIsPlayerOpen,
      clearPlaybackError,
      reloadLibrary,
      cacheAllTracksOffline,
      playTrack,
      playShuffleAll,
      togglePlayPause,
      playNext,
      playPrevious,
      seekTo,
      setVolume,
      toggleShuffle,
      cycleRepeat,
      toggleFavorite,
      isFavorite,
      stopMyMusic,
      setMixEnabled,
      toggleMixEnabled,
      setBassLevel,
      setTrebleLevel,
      resetMixLevels,
    }),
    [
      tracks,
      categories,
      isLoadingLibrary,
      currentTrack,
      isPlaying,
      volume,
      isShuffle,
      repeatMode,
      favoriteIds,
      recentTracks,
      favoriteTracks,
      isPlayerOpen,
      isActiveMiniPlayer,
      playbackError,
      mediaSessionSupported,
      mixEnabled,
      bassLevel,
      trebleLevel,
      cachedTrackIds,
      isCachingOffline,
      clearPlaybackError,
      reloadLibrary,
      cacheAllTracksOffline,
      playTrack,
      playShuffleAll,
      togglePlayPause,
      playNext,
      playPrevious,
      seekTo,
      setVolume,
      toggleShuffle,
      cycleRepeat,
      toggleFavorite,
      isFavorite,
      stopMyMusic,
      setMixEnabled,
      toggleMixEnabled,
      setBassLevel,
      setTrebleLevel,
      resetMixLevels,
    ]
  );

  const progressValue = useMemo<MyMusicProgressValue>(
    () => ({ currentTime, duration }),
    [currentTime, duration]
  );

  return (
    <MyMusicContext.Provider value={contextValue}>
      <MyMusicProgressContext.Provider value={progressValue}>
        {children}
      </MyMusicProgressContext.Provider>
    </MyMusicContext.Provider>
  );
};

export function useMyMusic(): MyMusicContextValue {
  const ctx = useContext(MyMusicContext);
  if (!ctx) {
    throw new Error('useMyMusic must be used within MyMusicProvider');
  }
  return ctx;
}

export function useMyMusicProgress(): MyMusicProgressValue {
  return useContext(MyMusicProgressContext);
}
