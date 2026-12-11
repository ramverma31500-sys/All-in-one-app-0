import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ChevronLeft,
  Heart,
  MoreVertical,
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

const TRANSPORT_SPRING = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 22,
  mass: 0.68,
};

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
  useRegisterBackHandler(Boolean(isPlayerOpen && currentTrack && isMixTabOpen), () =>
    setIsMixTabOpen(false)
  );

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
  const remainingTime = Math.max(0, effectiveDuration - currentTime);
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
          className="fixed inset-0 z-50 bg-gradient-to-b from-[#26272A] via-[#1A1B1E] to-[#111214] text-[#F3F4F6] overflow-y-auto pt-safe pb-safe"
          role="dialog"
          aria-modal="true"
          aria-label="My Music Player"
        >
          <div className="mx-auto w-full max-w-xl px-4 sm:px-6 pt-4 pb-10 space-y-6">
            {/* Top Bar — matches '<  TITLE  ⋮' */}
            <header className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsPlayerOpen(false)}
                aria-label="Minimize player"
                className="h-11 w-11 rounded-full bg-[#222327] border border-white/[0.06] shadow-[6px_6px_14px_rgba(0,0,0,0.6),-4px_-4px_10px_rgba(255,255,255,0.03)] flex items-center justify-center text-[#E5E7EB] hover:text-white active:scale-95 transition shrink-0 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="text-center min-w-0 flex-1 px-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4D6DC] truncate">
                  {currentTrack.album || currentTrack.category || 'MY MUSIC'}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#8C9099] truncate">
                  My Music · {currentTrack.category}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsMixTabOpen(true)}
                aria-label="Open Mix Equalizer"
                aria-expanded={isMixTabOpen}
                className={`h-11 w-11 rounded-full border flex items-center justify-center shadow-[6px_6px_14px_rgba(0,0,0,0.6),-4px_-4px_10px_rgba(255,255,255,0.03)] active:scale-95 transition shrink-0 cursor-pointer ${
                  mixEnabled
                    ? 'bg-blue-500/20 border-blue-400/50 text-blue-300 shadow-[0_0_16px_rgba(59,130,246,0.45)]'
                    : 'bg-[#222327] border-white/[0.06] text-[#E5E7EB] hover:text-white'
                }`}
              >
                <MoreVertical className="h-5 w-5" />
              </button>
            </header>

            {playbackError && (
              <div
                role="alert"
                className="rounded-2xl bg-red-950/60 border border-red-500/30 p-3.5 flex items-start justify-between gap-3 text-sm text-red-200"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{playbackError}</span>
                </div>
                <button
                  type="button"
                  onClick={clearPlaybackError}
                  aria-label="Dismiss playback error"
                  className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center hover:bg-red-900/40 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Main Neumorphic Click-Wheel Player Stage */}
            <section className="rounded-[32px] bg-gradient-to-b from-[#232428] to-[#16171A] p-5 sm:p-7 shadow-[18px_22px_48px_rgba(0,0,0,0.72),-8px_-8px_24px_rgba(255,255,255,0.03)] border border-white/[0.06] space-y-6">
              {/* Album Cover Artwork Frame */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ scale: isPlaying ? 1 : 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-[28px] overflow-hidden bg-[#141517] shadow-[14px_18px_40px_rgba(0,0,0,0.85),-6px_-6px_18px_rgba(255,255,255,0.04)] border border-white/[0.08] flex items-center justify-center p-1.5"
                >
                  <div className="h-full w-full rounded-[22px] overflow-hidden bg-[#101113] flex items-center justify-center">
                    {currentTrack.coverUrl ? (
                      <img
                        src={currentTrack.coverUrl}
                        alt={`${currentTrack.title} album cover`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#2B2E36] via-[#1C1E23] to-[#121316] flex items-center justify-center p-10">
                        <MyMusicIcon variant="glyph" className="h-24 w-24 text-blue-400" />
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* Song Title & Artist */}
                <div className="mt-6 w-full text-center px-2">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F6F8] leading-snug line-clamp-2 text-balance">
                    {currentTrack.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#9296A0] truncate">
                    {currentTrack.artist}
                  </p>
                </div>
              </div>

              {/* Neumorphic Progress Bar */}
              <div className="px-1">
                <div className="relative flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={effectiveDuration || 100}
                    step={0.1}
                    value={Math.min(currentTime, effectiveDuration || 100)}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #D8DCE6 ${progressPct}%, rgba(255,255,255,0.12) ${progressPct}%)`,
                    }}
                    className="lime-range w-full h-1.5 rounded-full cursor-pointer"
                    aria-label="Seek song position"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold font-mono-tabular text-[#8C9099]">
                  <span>{formatDuration(currentTime)}</span>
                  <span>
                    {effectiveDuration > 0 ? `-${formatDuration(remainingTime)}` : '0:00'}
                  </span>
                </div>
              </div>

              {/* Signature Tactile Circular Click-Wheel Controller */}
              <div className="flex justify-center py-1">
                <div className="relative h-[238px] w-[238px] sm:h-[260px] sm:w-[260px] rounded-full bg-gradient-to-b from-[#28292D] via-[#1F2024] to-[#17181B] shadow-[16px_20px_42px_rgba(0,0,0,0.85),-8px_-8px_22px_rgba(255,255,255,0.04)] border border-white/[0.06] flex items-center justify-center">
                  {/* Top: Shuffle */}
                  <div className="absolute top-3.5 left-1/2 -translate-x-1/2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.88 }}
                      transition={TRANSPORT_SPRING}
                      onClick={toggleShuffle}
                      aria-label={isShuffle ? 'Disable shuffle' : 'Enable shuffle'}
                      aria-pressed={isShuffle}
                      className={`h-11 w-11 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isShuffle
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-400/40 shadow-[0_0_16px_rgba(59,130,246,0.5)]'
                          : 'text-[#C8CCD4] hover:text-white'
                      }`}
                    >
                      <Shuffle className="h-4.5 w-4.5" />
                    </motion.button>
                  </div>

                  {/* Left: Previous (Blue Shadow + Spring) */}
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08, x: -2 }}
                      whileTap={{ scale: 0.88, x: -5 }}
                      transition={TRANSPORT_SPRING}
                      onClick={() => void playPrevious()}
                      aria-label="Previous song"
                      className="h-12 w-12 rounded-full bg-[#1E2129] border border-blue-400/40 text-white shadow-[0_0_22px_rgba(59,130,246,0.65),0_6px_14px_rgba(37,99,235,0.5)] hover:bg-[#232834] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <SkipBack className="h-5 w-5 fill-current" />
                    </motion.button>
                  </div>

                  {/* Right: Next (Blue Shadow + Spring) */}
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08, x: 2 }}
                      whileTap={{ scale: 0.88, x: 5 }}
                      transition={TRANSPORT_SPRING}
                      onClick={() => void playNext()}
                      aria-label="Next song"
                      className="h-12 w-12 rounded-full bg-[#1E2129] border border-blue-400/40 text-white shadow-[0_0_22px_rgba(59,130,246,0.65),0_6px_14px_rgba(37,99,235,0.5)] hover:bg-[#232834] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <SkipForward className="h-5 w-5 fill-current" />
                    </motion.button>
                  </div>

                  {/* Bottom: Play / Pause (Blue Shadow + Spring Morph) */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.88 }}
                      animate={{ scale: isPlaying ? 1.03 : 1 }}
                      transition={TRANSPORT_SPRING}
                      onClick={() => void togglePlayPause()}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="h-14 w-14 rounded-full bg-[#1F2533] border border-blue-400/55 text-white shadow-[0_0_28px_rgba(59,130,246,0.8),0_8px_18px_rgba(37,99,235,0.55)] hover:bg-[#252D3F] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isPlaying ? (
                          <motion.span
                            key="wheel-pause"
                            initial={{ scale: 0.55, opacity: 0, rotate: -20 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            exit={{ scale: 0.55, opacity: 0, rotate: 20 }}
                            transition={TRANSPORT_SPRING}
                            className="flex items-center justify-center"
                          >
                            <Pause className="h-6 w-6 fill-current" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="wheel-play"
                            initial={{ scale: 0.55, opacity: 0, rotate: 20 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            exit={{ scale: 0.55, opacity: 0, rotate: -20 }}
                            transition={TRANSPORT_SPRING}
                            className="flex items-center justify-center"
                          >
                            <Play className="h-6 w-6 fill-current ml-0.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>

                  {/* Center Indented Tactile Hub */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.92 }}
                    transition={TRANSPORT_SPRING}
                    onClick={() => void togglePlayPause()}
                    aria-label={isPlaying ? 'Pause playback' : 'Resume playback'}
                    className={`h-[86px] w-[86px] sm:h-[94px] sm:w-[94px] rounded-full bg-gradient-to-b from-[#151619] to-[#202126] shadow-[inset_6px_6px_14px_rgba(0,0,0,0.85),inset_-4px_-4px_10px_rgba(255,255,255,0.04)] border transition-colors flex items-center justify-center cursor-pointer ${
                      isPlaying
                        ? 'border-blue-400/40 shadow-[inset_6px_6px_14px_rgba(0,0,0,0.85),0_0_20px_rgba(59,130,246,0.35)]'
                        : 'border-white/[0.06]'
                    }`}
                  >
                    <motion.span
                      animate={{ scale: isPlaying ? [1, 1.25, 1] : 1 }}
                      transition={
                        isPlaying
                          ? { repeat: Infinity, duration: 1.8, ease: 'easeInOut' }
                          : TRANSPORT_SPRING
                      }
                      className="h-3 w-3 rounded-full bg-blue-400/75 shadow-[0_0_12px_rgba(59,130,246,0.85)]"
                    />
                  </motion.button>
                </div>
              </div>

              {/* Compact Secondary Utility Bar: Favorite, Repeat, Volume & Mix */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(currentTrack.id)}
                    aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
                    className={`min-h-[44px] px-3.5 rounded-2xl border flex items-center justify-center gap-1.5 text-xs font-bold transition active:scale-95 cursor-pointer ${
                      fav
                        ? 'bg-rose-500/20 border-rose-400/50 text-rose-300'
                        : 'bg-[#1D1E22] border-white/[0.06] text-[#B8BCC6] hover:text-white'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
                    <span>{fav ? 'Saved' : 'Favorite'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={cycleRepeat}
                    aria-label={`Repeat mode: ${repeatMode}`}
                    className={`min-h-[44px] px-3.5 rounded-2xl border flex items-center justify-center gap-1.5 text-xs font-bold transition active:scale-95 cursor-pointer ${
                      repeatMode !== 'off'
                        ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                        : 'bg-[#1D1E22] border-white/[0.06] text-[#B8BCC6] hover:text-white'
                    }`}
                  >
                    {repeatMode === 'one' ? (
                      <Repeat1 className="h-4 w-4" />
                    ) : (
                      <Repeat className="h-4 w-4" />
                    )}
                    <span className="capitalize">
                      {repeatMode === 'off' ? 'Repeat' : repeatMode}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMixTabOpen(true)}
                    aria-label="Open Mix Equalizer"
                    aria-expanded={isMixTabOpen}
                    className={`ml-auto min-h-[44px] px-4 rounded-2xl border flex items-center justify-center gap-1.5 text-xs font-bold transition active:scale-95 cursor-pointer ${
                      mixEnabled
                        ? 'bg-blue-500/20 border-blue-400/50 text-blue-300 shadow-[0_0_16px_rgba(59,130,246,0.35)]'
                        : 'bg-[#1D1E22] border-white/[0.06] text-[#E5E7EB] hover:border-blue-400/40'
                    }`}
                  >
                    <SlidersHorizontal className="h-4 w-4 shrink-0" />
                    <span>Mix</span>
                    {mixEnabled && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wide">
                        ON
                      </span>
                    )}
                  </button>
                </div>

                {/* Volume Slider */}
                <div className="rounded-2xl bg-[#191A1E] border border-white/[0.05] shadow-[inset_3px_3px_8px_rgba(0,0,0,0.6)] px-3.5 py-2.5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVolume(volume > 0 ? 0 : 0.9)}
                    aria-label={volume === 0 ? 'Unmute' : 'Mute'}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#9A9FA8] hover:text-white cursor-pointer"
                  >
                    {volume === 0 ? (
                      <VolumeX className="h-4.5 w-4.5" />
                    ) : (
                      <Volume2 className="h-4.5 w-4.5" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #3B82F6 ${volume * 100}%, rgba(255,255,255,0.14) ${volume * 100}%)`,
                    }}
                    className="lime-range flex-1 h-1.5 rounded-full cursor-pointer"
                    aria-label="Volume"
                  />
                  <span className="text-xs font-mono-tabular font-semibold text-[#9A9FA8] w-10 text-right">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </div>

              <p className="text-center text-[11px] font-semibold tracking-wide text-[#7E828C]">
                {mediaSessionSupported
                  ? 'ALL IN ONE APP · made by ❤️ DIPANSHU'
                  : 'Offline Playback · made by ❤️ DIPANSHU'}
              </p>
            </section>

            {/* Numbered Tracklist Queue Section (matches Right Screen style) */}
            <section className="rounded-[28px] bg-gradient-to-b from-[#202125] to-[#141518] p-4 sm:p-5 shadow-[12px_16px_36px_rgba(0,0,0,0.65)] border border-white/[0.06] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#E5E7EB]">
                    Up Next
                  </h3>
                  <span className="text-xs font-mono-tabular text-[#8C9099]">
                    ({bottomSongs.length})
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#131417] border border-white/[0.05]">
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
                        className={`min-h-[34px] px-3 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#282A30] text-white shadow-sm'
                            : 'text-[#8C9099] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {bottomSongs.length === 0 ? (
                <div className="rounded-2xl bg-[#16171A] p-5 text-center text-xs text-[#8C9099]">
                  {queueTab === 'favorites'
                    ? 'Tap the heart icon on any song to add it to Favorites.'
                    : 'Your recently played songs will appear here.'}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {bottomSongs.map((track, idx) => {
                    const isRowActive = currentTrack.id === track.id;
                    const isRowFav = isFavorite(track.id);
                    return (
                      <div
                        key={track.id}
                        className={`px-3 py-2.5 rounded-2xl flex items-center gap-3 transition ${
                          isRowActive
                            ? 'bg-[#26282E] shadow-[6px_8px_18px_rgba(0,0,0,0.45),-3px_-3px_10px_rgba(255,255,255,0.03)] border border-white/[0.07]'
                            : 'hover:bg-white/[0.03]'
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
                          className="min-w-0 flex-1 flex items-center gap-3 text-left min-h-[44px] cursor-pointer"
                        >
                          <span
                            className={`w-5 text-center text-xs font-bold font-mono-tabular shrink-0 ${
                              isRowActive ? 'text-blue-400' : 'text-[#737780]'
                            }`}
                          >
                            {idx + 1}
                          </span>

                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-bold truncate ${
                                isRowActive ? 'text-white' : 'text-[#D6D8DE]'
                              }`}
                            >
                              {track.title}
                            </p>
                            <p className="text-xs text-[#8C9099] truncate">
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

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(track.id)}
                            aria-label={isRowFav ? 'Remove from favorites' : 'Save to favorites'}
                            className={`min-h-[38px] min-w-[38px] rounded-full flex items-center justify-center transition cursor-pointer ${
                              isRowFav
                                ? 'text-rose-400 bg-rose-500/15'
                                : 'text-[#8C9099] hover:text-white'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isRowFav ? 'fill-current' : ''}`} />
                          </button>

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.88 }}
                            transition={TRANSPORT_SPRING}
                            onClick={() => {
                              if (isRowActive) {
                                void togglePlayPause();
                              } else {
                                void playTrack(track.id, queueIds, true);
                              }
                            }}
                            aria-label={isRowActive && isPlaying ? 'Pause' : 'Play'}
                            className={`min-h-[38px] min-w-[38px] rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                              isRowActive && isPlaying
                                ? 'bg-[#1F2737] border-blue-400/55 text-white shadow-[0_0_18px_rgba(59,130,246,0.75)]'
                                : 'bg-[#22242A] border-blue-400/30 text-white shadow-[0_0_12px_rgba(59,130,246,0.45)] hover:shadow-[0_0_16px_rgba(59,130,246,0.65)]'
                            }`}
                          >
                            {isRowActive && isPlaying ? (
                              <Pause className="h-4 w-4 fill-current" />
                            ) : (
                              <Play className="h-4 w-4 fill-current ml-0.5" />
                            )}
                          </motion.button>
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
                className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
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
                  className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#1D1E22] text-[#F3F4F6] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-white/10 space-y-5 pb-safe"
                >
                  {/* Mix Tab Header */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-11 w-11 rounded-2xl bg-blue-500/15 border border-blue-400/35 text-blue-300 flex items-center justify-center shrink-0">
                        <SlidersHorizontal className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-white truncate">
                          Mix Equalizer
                        </h3>
                        <p className="text-xs text-[#9A9FA8] truncate">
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
                        className={`min-h-[40px] px-3.5 rounded-xl flex items-center gap-1.5 text-xs font-extrabold transition active:scale-95 cursor-pointer ${
                          mixEnabled
                            ? 'bg-blue-500 text-white shadow-[0_0_16px_rgba(59,130,246,0.55)]'
                            : 'bg-[#28292E] text-[#9A9FA8]'
                        }`}
                      >
                        <Power className="h-3.5 w-3.5" />
                        <span>{mixEnabled ? 'ON' : 'OFF'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsMixTabOpen(false)}
                        aria-label="Close Mix tab"
                        className="min-h-[40px] min-w-[40px] rounded-full bg-[#28292E] text-white flex items-center justify-center hover:opacity-85 active:scale-95 transition cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Bass & Treble Sliders */}
                  <div className="space-y-4">
                    {/* Bass */}
                    <div className="rounded-2xl bg-[#151619] border border-white/[0.06] p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">Bass</span>
                        <span
                          className={`text-xs font-mono-tabular font-bold ${
                            mixEnabled ? 'text-blue-400' : 'text-[#8C9099]'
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
                            mixEnabled ? '#3B82F6' : '#6B7280'
                          } ${((bassLevel + 12) / 24) * 100}%, rgba(255,255,255,0.14) ${
                            ((bassLevel + 12) / 24) * 100
                          }%)`,
                        }}
                        className="lime-range w-full h-1.5 rounded-full cursor-pointer"
                        aria-label="Bass level"
                      />
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#8C9099]">
                        <span>-12 dB</span>
                        <span>0 dB</span>
                        <span>+12 dB</span>
                      </div>
                    </div>

                    {/* Treble */}
                    <div className="rounded-2xl bg-[#151619] border border-white/[0.06] p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">Treble</span>
                        <span
                          className={`text-xs font-mono-tabular font-bold ${
                            mixEnabled ? 'text-blue-400' : 'text-[#8C9099]'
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
                            mixEnabled ? '#3B82F6' : '#6B7280'
                          } ${((trebleLevel + 12) / 24) * 100}%, rgba(255,255,255,0.14) ${
                            ((trebleLevel + 12) / 24) * 100
                          }%)`,
                        }}
                        className="lime-range w-full h-1.5 rounded-full cursor-pointer"
                        aria-label="Treble level"
                      />
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#8C9099]">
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
                      className="min-h-[46px] px-4 rounded-2xl bg-[#28292E] text-sm font-bold text-white flex items-center justify-center gap-1.5 hover:opacity-85 active:scale-95 transition cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Reset</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMixTabOpen(false)}
                      className="flex-1 min-h-[46px] px-4 rounded-2xl bg-blue-500 text-white text-sm font-extrabold shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center hover:bg-blue-600 active:scale-95 transition cursor-pointer"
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
