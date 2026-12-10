import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { extractAudioMetadata, isSupportedAudioFile } from '../services/audioMetadata';
import { dbService } from '../services/db';
import { SongMetadata, SongRecord } from '../types/app';
import {
  preloadAppLogoDataUrl,
  releaseMediaSessionOwner,
  setMediaSessionForOwner,
  updateMediaSessionPlaybackState,
  updateMediaSessionPosition,
} from '../utils/mediaArtwork';

export type RepeatMode = 'off' | 'all' | 'one';

interface ImportResult {
  importedCount: number;
  skippedFiles: string[];
}

interface AudioProgressValue {
  currentTime: number;
  duration: number;
}

interface AudioPlayerContextValue {
  songs: SongMetadata[];
  currentSong: SongMetadata | null;
  isPlaying: boolean;
  volume: number;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  isNowPlayingOpen: boolean;
  isImporting: boolean;
  audioError: string | null;
  setIsNowPlayingOpen: (open: boolean) => void;
  clearAudioError: () => void;
  refreshSongs: () => Promise<void>;
  importFiles: (files: FileList | File[]) => Promise<ImportResult>;
  playSong: (songId: string, openFullScreen?: boolean) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  playNext: () => Promise<void>;
  playPrevious: () => Promise<void>;
  seekTo: (time: number) => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleFavorite: (songId: string) => Promise<void>;
  deleteSong: (songId: string) => Promise<void>;
  stopAndReset: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);
const AudioProgressContext = createContext<AudioProgressValue>({
  currentTime: 0,
  duration: 0,
});

export const AudioPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [songs, setSongs] = useState<SongMetadata[]>([]);
  const [currentSongId, setCurrentSongId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('aio_audio_volume');
      const parsed = saved ? parseFloat(saved) : 0.85;
      return Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0.85;
    } catch {
      return 0.85;
    }
  });
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off');
  const [isNowPlayingOpen, setIsNowPlayingOpen] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);
  const songsRef = useRef<SongMetadata[]>([]);
  const currentSongIdRef = useRef<string | null>(null);
  const repeatModeRef = useRef<RepeatMode>('off');
  const isShuffleRef = useRef<boolean>(false);
  const playRequestIdRef = useRef(0);
  const lastPositionSyncRef = useRef(0);
  const durationRef = useRef(0);

  songsRef.current = songs;
  currentSongIdRef.current = currentSongId;
  repeatModeRef.current = repeatMode;
  isShuffleRef.current = isShuffle;
  durationRef.current = duration;

  const currentSong = useMemo(
    () => songs.find((s) => s.id === currentSongId) || null,
    [songs, currentSongId]
  );

  const refreshSongs = useCallback(async () => {
    try {
      const list = await dbService.getAllSongsMetadata();
      setSongs(list);
    } catch {
      setAudioError('Could not read offline music library from device storage.');
    }
  }, []);

  useEffect(() => {
    void refreshSongs();
    void preloadAppLogoDataUrl();
  }, [refreshSongs]);

  const revokeActiveUrl = () => {
    if (activeObjectUrlRef.current) {
      URL.revokeObjectURL(activeObjectUrlRef.current);
      activeObjectUrlRef.current = null;
    }
  };

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time)) return;
    const limit =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : durationRef.current || 0;
    const clamped = Math.max(0, Math.min(time, limit));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
    updateMediaSessionPosition('user-music', audio);
  }, []);

  const playSongRef = useRef<(songId: string, openFullScreen?: boolean) => Promise<void>>(
    async () => {}
  );
  const playNextRef = useRef<() => Promise<void>>(async () => {});
  const playPreviousRef = useRef<() => Promise<void>>(async () => {});
  const togglePlayPauseRef = useRef<() => Promise<void>>(async () => {});

  const claimMediaControls = useCallback(
    (song: SongMetadata, state: MediaSessionPlaybackState) => {
      setMediaSessionForOwner(
        'user-music',
        {
          title: song.title || 'Unknown Track',
          artist: song.artist || 'Offline Music',
          album: song.album || 'Music Player',
          coverUrl: song.artworkDataUrl,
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
              audio.pause();
              setIsPlaying(false);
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
            const audio = audioRef.current;
            if (audio) {
              audio.pause();
              audio.currentTime = 0;
            }
            setIsPlaying(false);
            setCurrentTime(0);
            updateMediaSessionPlaybackState('user-music', 'paused');
          },
        },
        state
      );
    },
    [seekTo]
  );

  const stopAndReset = useCallback(() => {
    playRequestIdRef.current += 1;
    currentSongIdRef.current = null;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    revokeActiveUrl();
    releaseMediaSessionOwner('user-music');
    setIsPlaying(false);
    setCurrentSongId(null);
    setCurrentTime(0);
    setDuration(0);
    setIsNowPlayingOpen(false);
    setAudioError(null);
    setSongs([]);
  }, []);

  const playSong = useCallback(
    async (songId: string, openFullScreen = false) => {
      const audio = audioRef.current;
      if (!audio) return;

      const reqId = ++playRequestIdRef.current;
      setAudioError(null);
      try {
        const record = await dbService.getSongById(songId);
        if (reqId !== playRequestIdRef.current) return;
        if (!record || !record.blob) {
          setAudioError('This audio file is no longer available in offline storage.');
          return;
        }

        revokeActiveUrl();
        const url = URL.createObjectURL(record.blob);
        activeObjectUrlRef.current = url;

        audio.src = url;
        audio.load();

        currentSongIdRef.current = songId;
        setCurrentSongId(songId);
        setCurrentTime(0);
        setDuration(record.duration || 0);
        if (openFullScreen) {
          setIsNowPlayingOpen(true);
        }

        window.dispatchEvent(
          new CustomEvent('aio:audio-claim', { detail: { source: 'user-music' } })
        );

        claimMediaControls(record, 'playing');

        // Start playback immediately so Android notification focus never expires
        await audio.play();
        if (reqId !== playRequestIdRef.current) return;
        setIsPlaying(true);
        updateMediaSessionPlaybackState('user-music', 'playing');
        updateMediaSessionPosition('user-music', audio);

        const now = Date.now();
        setSongs((prev) =>
          prev.map((item) => (item.id === songId ? { ...item, lastPlayedAt: now } : item))
        );
        void dbService.updateSongMetadata(songId, { lastPlayedAt: now });
        void dbService.logActivity({
          type: 'music',
          title: `Played "${record.title}"`,
          detail: record.artist,
        });
      } catch (err) {
        if (
          reqId !== playRequestIdRef.current ||
          (err instanceof DOMException && err.name === 'AbortError')
        ) {
          return;
        }
        setIsPlaying(false);
        updateMediaSessionPlaybackState('user-music', 'paused');
        const message =
          err instanceof Error && err.name === 'NotSupportedError'
            ? 'This audio format is not supported by your browser.'
            : 'Unable to play this audio file. It may be corrupted or unsupported.';
        setAudioError(message);
      }
    },
    [claimMediaControls]
  );

  playSongRef.current = playSong;

  const getNextSongId = useCallback((): string | null => {
    const list = songsRef.current;
    if (list.length === 0) return null;
    const currentIdx = list.findIndex((s) => s.id === currentSongIdRef.current);

    if (isShuffleRef.current && list.length > 1) {
      let randIdx = Math.floor(Math.random() * list.length);
      if (randIdx === currentIdx) {
        randIdx = (randIdx + 1) % list.length;
      }
      return list[randIdx].id;
    }

    if (currentIdx === -1) return list[0].id;
    if (currentIdx + 1 < list.length) return list[currentIdx + 1].id;
    if (repeatModeRef.current === 'all') return list[0].id;
    return null;
  }, []);

  const playNext = useCallback(async () => {
    const list = songsRef.current;
    if (list.length === 0) return;

    const currentIdx = list.findIndex((s) => s.id === currentSongIdRef.current);
    let nextId: string | null = null;

    if (isShuffleRef.current && list.length > 1) {
      let randIdx = Math.floor(Math.random() * list.length);
      if (randIdx === currentIdx) randIdx = (randIdx + 1) % list.length;
      nextId = list[randIdx].id;
    } else if (currentIdx === -1) {
      nextId = list[0].id;
    } else {
      nextId = list[(currentIdx + 1) % list.length].id;
    }

    if (nextId) {
      await playSong(nextId);
    }
  }, [playSong]);

  playNextRef.current = playNext;

  const playPrevious = useCallback(async () => {
    const audio = audioRef.current;
    const list = songsRef.current;
    if (list.length === 0) return;

    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      updateMediaSessionPosition('user-music', audio);
      return;
    }

    const currentIdx = list.findIndex((s) => s.id === currentSongIdRef.current);
    const prevIdx = currentIdx <= 0 ? list.length - 1 : currentIdx - 1;
    await playSong(list[prevIdx].id);
  }, [playSong]);

  playPreviousRef.current = playPrevious;

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentSongIdRef.current) {
      if (songsRef.current.length > 0) {
        await playSong(songsRef.current[0].id);
      }
      return;
    }

    const activeSong = songsRef.current.find((s) => s.id === currentSongIdRef.current);

    if (audio.paused) {
      try {
        window.dispatchEvent(
          new CustomEvent('aio:audio-claim', { detail: { source: 'user-music' } })
        );
        if (activeSong) {
          claimMediaControls(activeSong, 'playing');
        }
        await audio.play();
        setIsPlaying(true);
        updateMediaSessionPlaybackState('user-music', 'playing');
        updateMediaSessionPosition('user-music', audio);
      } catch {
        setAudioError('Tap play again or check audio format compatibility.');
      }
    } else {
      audio.pause();
      setIsPlaying(false);
      updateMediaSessionPlaybackState('user-music', 'paused');
      updateMediaSessionPosition('user-music', audio);
    }
  }, [claimMediaControls, playSong]);

  togglePlayPauseRef.current = togglePlayPause;

  // Setup persistent HTMLAudioElement once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = volume;
    audio.setAttribute('playsinline', 'true');
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      const nowTime = audio.currentTime || 0;
      setCurrentTime(nowTime);
      const nowMs = Date.now();
      if (nowMs - lastPositionSyncRef.current >= 1000) {
        lastPositionSyncRef.current = nowMs;
        updateMediaSessionPosition('user-music', audio);
      }
    };
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        updateMediaSessionPosition('user-music', audio);
      }
    };
    const handlePlay = () => {
      setIsPlaying(true);
      updateMediaSessionPlaybackState('user-music', 'playing');
      updateMediaSessionPosition('user-music', audio);
    };
    const handlePause = () => {
      setIsPlaying(false);
      updateMediaSessionPlaybackState('user-music', 'paused');
      updateMediaSessionPosition('user-music', audio);
    };
    const handleSeeked = () => {
      updateMediaSessionPosition('user-music', audio);
    };
    const handleError = () => {
      if (!audio.getAttribute('src') || !currentSongIdRef.current) {
        return;
      }
      setIsPlaying(false);
      setAudioError('Playback error: this audio file format cannot be decoded on this device.');
    };
    const handleEnded = () => {
      if (repeatModeRef.current === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
        return;
      }
      const nextId = getNextSongId();
      if (nextId) {
        void playSongRef.current(nextId);
      } else {
        setIsPlaying(false);
        setCurrentTime(0);
        updateMediaSessionPlaybackState('user-music', 'paused');
      }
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
      revokeActiveUrl();
      releaseMediaSessionOwner('user-music');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleClaim = (event: Event) => {
      const custom = event as CustomEvent<{ source?: string }>;
      if (custom.detail?.source && custom.detail.source !== 'user-music') {
        const audio = audioRef.current;
        if (audio && !audio.paused) {
          audio.pause();
        }
        setIsPlaying(false);
      }
    };
    window.addEventListener('aio:audio-claim', handleClaim);
    return () => window.removeEventListener('aio:audio-claim', handleClaim);
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.min(1, Math.max(0, vol));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    try {
      localStorage.setItem('aio_audio_volume', String(clamped));
    } catch {
      // ignore
    }
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffle((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'));
  }, []);

  const clearAudioError = useCallback(() => setAudioError(null), []);

  const importFiles = useCallback(
    async (fileList: FileList | File[]): Promise<ImportResult> => {
      const files = Array.from(fileList);
      if (files.length === 0) return { importedCount: 0, skippedFiles: [] };

      setIsImporting(true);
      setAudioError(null);
      let importedCount = 0;
      const skippedFiles: string[] = [];

      try {
        for (const file of files) {
          if (!isSupportedAudioFile(file)) {
            skippedFiles.push(file.name);
            continue;
          }
          try {
            const meta = await extractAudioMetadata(file);
            const id = `song_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
            const record: SongRecord = {
              id,
              title: meta.title,
              artist: meta.artist,
              album: meta.album,
              duration: meta.duration,
              mimeType: file.type || 'audio/mpeg',
              fileName: file.name,
              size: file.size,
              artworkDataUrl: meta.artworkDataUrl,
              blob: file,
              isFavorite: false,
              addedAt: Date.now(),
            };
            await dbService.saveSong(record);
            importedCount++;
          } catch {
            skippedFiles.push(file.name);
          }
        }

        if (importedCount > 0) {
          await dbService.logActivity({
            type: 'music',
            title: `Imported ${importedCount} ${importedCount === 1 ? 'song' : 'songs'}`,
            detail: 'Saved offline in IndexedDB',
          });
        }

        await refreshSongs();

        if (skippedFiles.length > 0 && importedCount === 0) {
          setAudioError(
            `Unsupported audio format: ${skippedFiles.join(', ')}. Try MP3, WAV, M4A, AAC, or OGG.`
          );
        } else if (skippedFiles.length > 0) {
          setAudioError(`Skipped unsupported file(s): ${skippedFiles.join(', ')}`);
        }
      } finally {
        setIsImporting(false);
      }

      return { importedCount, skippedFiles };
    },
    [refreshSongs]
  );

  const toggleFavorite = useCallback(async (songId: string) => {
    const target = songsRef.current.find((s) => s.id === songId);
    if (!target) return;
    const nextVal = !target.isFavorite;
    await dbService.updateSongMetadata(songId, { isFavorite: nextVal });
    setSongs((prev) =>
      prev.map((s) => (s.id === songId ? { ...s, isFavorite: nextVal } : s))
    );
  }, []);

  const deleteSong = useCallback(
    async (songId: string) => {
      if (currentSongIdRef.current === songId) {
        playRequestIdRef.current += 1;
        currentSongIdRef.current = null;
        const audio = audioRef.current;
        if (audio) {
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
        }
        revokeActiveUrl();
        releaseMediaSessionOwner('user-music');
        setIsPlaying(false);
        setCurrentSongId(null);
        setCurrentTime(0);
        setDuration(0);
        setIsNowPlayingOpen(false);
      }
      await dbService.deleteSong(songId);
      await refreshSongs();
    },
    [refreshSongs]
  );

  const playerContextValue = useMemo<AudioPlayerContextValue>(
    () => ({
      songs,
      currentSong,
      isPlaying,
      volume,
      isShuffle,
      repeatMode,
      isNowPlayingOpen,
      isImporting,
      audioError,
      setIsNowPlayingOpen,
      clearAudioError,
      refreshSongs,
      importFiles,
      playSong,
      togglePlayPause,
      playNext,
      playPrevious,
      seekTo,
      setVolume,
      toggleShuffle,
      cycleRepeat,
      toggleFavorite,
      deleteSong,
      stopAndReset,
    }),
    [
      songs,
      currentSong,
      isPlaying,
      volume,
      isShuffle,
      repeatMode,
      isNowPlayingOpen,
      isImporting,
      audioError,
      clearAudioError,
      refreshSongs,
      importFiles,
      playSong,
      togglePlayPause,
      playNext,
      playPrevious,
      seekTo,
      setVolume,
      toggleShuffle,
      cycleRepeat,
      toggleFavorite,
      deleteSong,
      stopAndReset,
    ]
  );

  const progressContextValue = useMemo<AudioProgressValue>(
    () => ({ currentTime, duration }),
    [currentTime, duration]
  );

  return (
    <AudioPlayerContext.Provider value={playerContextValue}>
      <AudioProgressContext.Provider value={progressContextValue}>
        {children}
      </AudioProgressContext.Provider>
    </AudioPlayerContext.Provider>
  );
};

export function useAudioPlayer(): AudioPlayerContextValue {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioPlayerProvider');
  }
  return ctx;
}

export function useAudioProgress(): AudioProgressValue {
  return useContext(AudioProgressContext);
}
