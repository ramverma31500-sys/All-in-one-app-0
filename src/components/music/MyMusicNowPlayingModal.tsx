import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ChevronDown,
  Heart,
  ListMusic,
  Pause,
  Play,
  Power,
  Repeat,
  Repeat1,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useRegisterBackHandler } from '../../contexts/BackNavigationContext';
import { useMyMusic, useMyMusicProgress } from '../../contexts/MyMusicContext';
import { formatDuration } from '../../utils/formatters';
import { MyMusicIcon } from './MyMusicIcon';

type PlayerLibraryTab = 'all' | 'favorites' | 'recent';

function formatDb(value: number): string {
  if (value > 0) return `+${value} dB`;
  return `${value} dB`;
}

export const MyMusicNowPlayingModal: React.FC = () => {
  const {
    tracks,
    favoriteTracks,
    recentTracks,
    currentTrack,
    isPlaying,
    volume,
    isShuffle,
    repeatMode,
    isPlayerOpen,
    mediaSessionSupported,
    mixEnabled,
    bassLevel,
    trebleLevel,
    playbackError,
    clearPlaybackError,
    setIsPlayerOpen,
    playTrack,
    togglePlayPause,
    playNext,
    playPrevious,
    seekTo,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    toggleFavorite,
    isFavorite,
    toggleMixEnabled,
    setBassLevel,
    setTrebleLevel,
    resetMixLevels,
  } = useMyMusic();
  const { currentTime, duration } = useMyMusicProgress();

  const [queueTab, setQueueTab] = useState<PlayerLibraryTab>('all');
  const [isMixTabOpen, setIsMixTabOpen] = useState(false);

  useRegisterBackHandler(Boolean(isPlayerOpen && currentTrack), () => setIsPlayerOpen(false));
  useRegisterBackHandler(Boolean(isPlayerOpen && currentTrack && isMixTabOpen), () => setIsMixTabOpen(false));

  useEffect(() => {
    if (!isPlayerOpen) {
      setIsMixTabOpen(false);
    }
  }, [isPlayerOpen]);

  const bottomSongs = useMemo(() => {
    if (queueTab === 'favorites') return favoriteTracks;
    if (queueTab === 'recent') return recentTracks;
    return tracks;
  }, [queueTab, tracks, favoriteTracks, recentTracks]);

  const effectiveDuration =
    currentTrack && duration > 0 ? duration : currentTrack?.duration || 0;
  const progressPct =
    effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;
  const fav = currentTrack ? isFavorite(currentTrack.id) : false;
  const queueIds = bottomSongs.map((t) => t.id);

  return (
    <AnimatePresence>
      {isPlayerOpen && currentTrack && (
        <motion.div
          key="my-music-full-player"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed inset-0 z-50 bg-[#F4F5F2] dark:bg-[#0C0E0C] overflow-y-auto pt-safe pb-safe"
          role="dialog"
          aria-modal="true"
          aria-label="My Music Player"
        >
          <div className="mx-auto w-full max-w-2xl px-4 sm:px-6 pt-4 pb-10 space-y-6">
            {/* Top Bar */}
            <header className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsPlayerOpen(false)}
                aria-label="Minimize player"
                className="min-h-[44px] min-w-[44px] rounded-full bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-[#F4F6F3] shadow-sm border border-black/[0.05] dark:border-white/10 active:scale-95 transition shrink-0"
              >
                <ChevronDown className="h-5 w-5" />
              </button>

              <div className="text-center min-w-0 flex-1 px-2">
                <p className="text-xs font-bold text-accent-600 dark:text-accent-300 truncate">
                  My Music · {currentTrack.category}
                </p>
                <p className="text-xs font-medium text-[#646A63] dark:text-[#9BA399] truncate">
                  {currentTrack.album}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleFavorite(currentTrack.id)}
                aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 shrink-0 ${
                  fav
                    ? 'bg-accent-100 border-accent-400 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                    : 'bg-white dark:bg-[#151815] border-black/[0.05] dark:border-white/10 text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                <Heart className={`h-5 w-5 ${fav ? 'fill-current' : ''}`} />
              </button>
            </header>

            {playbackError && (
              <div
                role="alert"
                className="rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3.5 flex items-start justify-between gap-3 text-sm text-red-700 dark:text-red-300"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{playbackError}</span>
                </div>
                <button
                  type="button"
                  onClick={clearPlaybackError}
                  aria-label="Dismiss playback error"
                  className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Primary Player Card */}
            <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.06)] border border-black/[0.04] dark:border-white/[0.06] space-y-6">
              {/* Album Cover Stage */}
              <div className="flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  <div
                    className={`absolute inset-2 rounded-3xl bg-accent-300/30 blur-2xl transition-opacity duration-500 ${
                      isPlaying ? 'opacity-100' : 'opacity-25'
                    }`}
                  />
                  <motion.div
                    animate={{ scale: isPlaying ? 1 : 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-3xl overflow-hidden bg-[#111311] dark:bg-[#1E221D] shadow-[0_20px_50px_rgba(0,0,0,0.18)] border-4 border-white dark:border-white/10 flex items-center justify-center"
                  >
                    {currentTrack.coverUrl ? (
                      <img
                        src={currentTrack.coverUrl}
                        alt={`${currentTrack.title} album cover`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 flex items-center justify-center p-10">
                        <MyMusicIcon variant="glyph" className="h-24 w-24 text-[#111311]" />
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Song Info */}
                <div className="mt-6 w-full text-center px-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] leading-snug line-clamp-2 text-balance">
                    {currentTrack.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#646A63] dark:text-[#9BA399] truncate">
                    {currentTrack.artist}
                  </p>
                  <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                    {mediaSessionSupported
                      ? 'ALL IN ONE APP · made by ❤️ DIPANSHU'
                      : 'Offline Playback · made by ❤️ DIPANSHU'}
                  </p>
                </div>
              </div>

              {/* Progress Seekbar */}
              <div>
                <input
                  type="range"
                  min={0}
                  max={effectiveDuration || 100}
                  step={0.1}
                  value={Math.min(currentTime, effectiveDuration || 100)}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--aio-accent-400) ${progressPct}%, rgba(128,128,128,0.22) ${progressPct}%)`,
                  }}
                  className="lime-range w-full h-1.5 rounded-full"
                  aria-label="Seek song position"
                />
                <div className="mt-2 flex items-center justify-between text-xs font-semibold font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                  <span>{formatDuration(currentTime)}</span>
                  <span>{formatDuration(effectiveDuration)}</span>
                </div>
              </div>

              {/* Transport Controls */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={toggleShuffle}
                  aria-label={isShuffle ? 'Disable shuffle' : 'Enable shuffle'}
                  aria-pressed={isShuffle}
                  className={`min-h-[44px] min-w-[44px] rounded-2xl flex items-center justify-center transition ${
                    isShuffle
                      ? 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
                  }`}
                >
                  <Shuffle className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => void playPrevious()}
                  aria-label="Previous song"
                  className="min-h-[52px] min-w-[52px] rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center active:scale-95 transition"
                >
                  <SkipBack className="h-6 w-6 fill-current" />
                </button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.93 }}
                  onClick={() => void togglePlayPause()}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="h-[74px] w-[74px] sm:h-20 sm:w-20 rounded-full bg-accent-300 text-[#111311] flex items-center justify-center shadow-lg shadow-accent-300/30 hover:bg-accent-400 transition"
                >
                  {isPlaying ? (
                    <Pause className="h-8 w-8 fill-current" />
                  ) : (
                    <Play className="h-8 w-8 fill-current ml-1" />
                  )}
                </motion.button>

                <button
                  type="button"
                  onClick={() => void playNext()}
                  aria-label="Next song"
                  className="min-h-[52px] min-w-[52px] rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center active:scale-95 transition"
                >
                  <SkipForward className="h-6 w-6 fill-current" />
                </button>

                <button
                  type="button"
                  onClick={cycleRepeat}
                  aria-label={`Repeat mode: ${repeatMode}`}
                  className={`min-h-[44px] min-w-[44px] rounded-2xl flex items-center justify-center transition ${
                    repeatMode !== 'off'
                      ? 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
                  }`}
                >
                  {repeatMode === 'one' ? (
                    <Repeat1 className="h-5 w-5" />
                  ) : (
                    <Repeat className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Volume & Mix Button Row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="flex-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVolume(volume > 0 ? 0 : 0.9)}
                    aria-label={volume === 0 ? 'Unmute' : 'Mute'}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#646A63] dark:text-[#9BA399]"
                  >
                    {volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, var(--aio-accent-400) ${volume * 100}%, rgba(128,128,128,0.22) ${volume * 100}%)`,
                    }}
                    className="lime-range flex-1 h-1.5 rounded-full"
                    aria-label="Volume"
                  />
                  <span className="text-xs font-mono-tabular font-semibold text-[#646A63] dark:text-[#9BA399] w-10 text-right">
                    {Math.round(volume * 100)}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMixTabOpen(true)}
                  aria-label="Open Mix Equalizer"
                  aria-expanded={isMixTabOpen}
                  className={`min-h-[52px] px-4 rounded-2xl border flex items-center justify-center gap-2 text-sm font-bold transition active:scale-95 shrink-0 ${
                    mixEnabled
                      ? 'bg-accent-100 border-accent-400 text-accent-700 dark:bg-accent-900 dark:border-accent-400/60 dark:text-accent-300'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-black/[0.04] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] hover:border-accent-400'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4 shrink-0" />
                  <span>Mix</span>
                  {mixEnabled && (
                    <span className="text-[11px] font-extrabold uppercase tracking-wide">ON</span>
                  )}
                </button>
              </div>
            </section>

            {/* Bottom Section Inside Full Player: All Songs / Favorites / Recent */}
            <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ListMusic className="h-5 w-5 text-accent-600 dark:text-accent-300" />
                  <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                    All Songs
                  </h3>
                  <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                    ({bottomSongs.length})
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFECE6] dark:bg-[#1E221D]">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'favorites', label: 'Favorites' },
                      { id: 'recent', label: 'Recent' },
                    ] as { id: PlayerLibraryTab; label: string }[]
                  ).map((item) => {
                    const active = queueTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setQueueTab(item.id)}
                        className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                          active
                            ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                            : 'text-[#646A63] dark:text-[#9BA399]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {bottomSongs.length === 0 ? (
                <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
                  {queueTab === 'favorites'
                    ? 'Tap the heart icon on any song to add it to Favorites.'
                    : 'Your recently played songs will appear here.'}
                </div>
              ) : (
                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] -mx-1">
                  {bottomSongs.map((track) => {
                    const isRowActive = currentTrack.id === track.id;
                    const isRowFav = isFavorite(track.id);
                    return (
                      <div
                        key={track.id}
                        className={`px-2.5 py-2.5 rounded-2xl flex items-center gap-3 transition ${
                          isRowActive
                            ? 'bg-accent-100/70 dark:bg-accent-900/60'
                            : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.03]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isRowActive) {
                              void togglePlayPause();
                            } else {
                              void playTrack(track.id, queueIds, true);
                            }
                          }}
                          className="min-w-0 flex-1 flex items-center gap-3 text-left min-h-[44px]"
                        >
                          {track.coverUrl ? (
                            <img
                              src={track.coverUrl}
                              alt={`${track.title} cover`}
                              referrerPolicy="no-referrer"
                              className="h-11 w-11 rounded-xl object-cover shrink-0 bg-[#EFECE6] dark:bg-[#1E221D]"
                            />
                          ) : (
                            <MyMusicIcon variant="badge" className="h-11 w-11 shrink-0" />
                          )}
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-bold truncate ${
                                isRowActive
                                  ? 'text-accent-700 dark:text-accent-300'
                                  : 'text-[#111311] dark:text-[#F4F6F3]'
                              }`}
                            >
                              {track.title}
                            </p>
                            <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                              {track.artist}
                              <span aria-hidden="true"> · </span>
                              {track.category}
                              {track.duration > 0 && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span className="font-mono-tabular">
                                    {formatDuration(track.duration)}
                                  </span>
                                </>
                              )}
                            </p>
                          </div>
                        </button>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(track.id)}
                            aria-label={isRowFav ? 'Remove from favorites' : 'Save to favorites'}
                            className={`min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center transition ${
                              isRowFav
                                ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40'
                                : 'text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isRowFav ? 'fill-current' : ''}`} />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (isRowActive) {
                                void togglePlayPause();
                              } else {
                                void playTrack(track.id, queueIds, true);
                              }
                            }}
                            aria-label={isRowActive && isPlaying ? 'Pause' : 'Play'}
                            className={`min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center transition ${
                              isRowActive && isPlaying
                                ? 'bg-accent-300 text-[#111311]'
                                : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]'
                            }`}
                          >
                            {isRowActive && isPlaying ? (
                              <Pause className="h-4 w-4 fill-current" />
                            ) : (
                              <Play className="h-4 w-4 fill-current ml-0.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Dedicated Mix Tab / Panel (Bass & Treble + ON/OFF + Close) */}
          <AnimatePresence>
            {isMixTabOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
                onClick={() => setIsMixTabOpen(false)}
              >
                <motion.div
                  initial={{ y: 36, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 36, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mix Equalizer Tab"
                  onClick={(e) => e.stopPropagation()}
                  className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.28)] border border-black/[0.06] dark:border-white/10 space-y-5 pb-safe"
                >
                  {/* Mix Tab Header */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
                        <SlidersHorizontal className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                          Mix Equalizer
                        </h3>
                        <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                          {mixEnabled ? 'Treble & Bass Active' : 'Mix is currently OFF'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={toggleMixEnabled}
                        aria-pressed={mixEnabled}
                        aria-label={mixEnabled ? 'Turn Mix Off' : 'Turn Mix On'}
                        className={`min-h-[40px] px-3.5 rounded-xl flex items-center gap-1.5 text-xs font-extrabold transition active:scale-95 ${
                          mixEnabled
                            ? 'bg-accent-300 text-[#111311] shadow-sm'
                            : 'bg-[#EFECE6] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                        }`}
                      >
                        <Power className="h-3.5 w-3.5" />
                        <span>{mixEnabled ? 'ON' : 'OFF'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsMixTabOpen(false)}
                        aria-label="Close Mix tab"
                        className="min-h-[40px] min-w-[40px] rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center hover:opacity-85 active:scale-95 transition"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Bass & Treble Sliders */}
                  <div className="space-y-4">
                    {/* Bass */}
                    <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                          Bass
                        </span>
                        <span
                          className={`text-xs font-mono-tabular font-bold ${
                            mixEnabled
                              ? 'text-accent-700 dark:text-accent-300'
                              : 'text-[#646A63] dark:text-[#9BA399]'
                          }`}
                        >
                          {formatDb(bassLevel)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-12}
                        max={12}
                        step={1}
                        value={bassLevel}
                        onChange={(e) => setBassLevel(Number(e.target.value))}
                        style={{
                          background: `linear-gradient(to right, ${
                            mixEnabled ? 'var(--aio-accent-400)' : '#8E948C'
                          } ${((bassLevel + 12) / 24) * 100}%, rgba(128,128,128,0.22) ${
                            ((bassLevel + 12) / 24) * 100
                          }%)`,
                        }}
                        className="lime-range w-full h-1.5 rounded-full"
                        aria-label="Bass level"
                      />
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                        <span>-12 dB</span>
                        <span>0 dB</span>
                        <span>+12 dB</span>
                      </div>
                    </div>

                    {/* Treble */}
                    <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                          Treble
                        </span>
                        <span
                          className={`text-xs font-mono-tabular font-bold ${
                            mixEnabled
                              ? 'text-accent-700 dark:text-accent-300'
                              : 'text-[#646A63] dark:text-[#9BA399]'
                          }`}
                        >
                          {formatDb(trebleLevel)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-12}
                        max={12}
                        step={1}
                        value={trebleLevel}
                        onChange={(e) => setTrebleLevel(Number(e.target.value))}
                        style={{
                          background: `linear-gradient(to right, ${
                            mixEnabled ? 'var(--aio-accent-400)' : '#8E948C'
                          } ${((trebleLevel + 12) / 24) * 100}%, rgba(128,128,128,0.22) ${
                            ((trebleLevel + 12) / 24) * 100
                          }%)`,
                        }}
                        className="lime-range w-full h-1.5 rounded-full"
                        aria-label="Treble level"
                      />
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                        <span>-12 dB</span>
                        <span>0 dB</span>
                        <span>+12 dB</span>
                      </div>
                    </div>
                  </div>

                  {/* Mix Tab Footer Actions */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={resetMixLevels}
                      className="min-h-[46px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center gap-1.5 hover:opacity-85 active:scale-95 transition"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Reset</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMixTabOpen(false)}
                      className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-extrabold flex items-center justify-center hover:opacity-90 active:scale-95 transition"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
