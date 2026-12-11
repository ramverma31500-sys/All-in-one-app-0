import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Heart,
  Music,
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
import { useAudioPlayer, useAudioProgress } from '../../contexts/AudioPlayerContext';
import { useRegisterBackHandler } from '../../contexts/BackNavigationContext';
import { formatDuration } from '../../utils/formatters';

function formatDb(value: number): string {
  if (value > 0) return `+${value} dB`;
  return `${value} dB`;
}

export const NowPlayingModal: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    volume,
    isShuffle,
    repeatMode,
    isNowPlayingOpen,
    mixEnabled,
    bassLevel,
    trebleLevel,
    setIsNowPlayingOpen,
    togglePlayPause,
    playNext,
    playPrevious,
    seekTo,
    setVolume,
    toggleShuffle,
    cycleRepeat,
    toggleFavorite,
    toggleMixEnabled,
    setBassLevel,
    setTrebleLevel,
    resetMixLevels,
  } = useAudioPlayer();
  const { currentTime, duration } = useAudioProgress();
  const [isMixTabOpen, setIsMixTabOpen] = useState(false);

  useRegisterBackHandler(Boolean(isNowPlayingOpen && currentSong), () => setIsNowPlayingOpen(false));
  useRegisterBackHandler(Boolean(isNowPlayingOpen && currentSong && isMixTabOpen), () => setIsMixTabOpen(false));

  useEffect(() => {
    if (!isNowPlayingOpen) {
      setIsMixTabOpen(false);
    }
  }, [isNowPlayingOpen]);

  if (!currentSong) return null;

  const effectiveDuration = duration > 0 ? duration : currentSong.duration || 0;
  const progressPct = effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;

  return (
    <AnimatePresence>
      {isNowPlayingOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed inset-0 z-50 bg-[#F4F5F2] dark:bg-[#0C0E0C] flex flex-col justify-between px-5 sm:px-8 pt-safe pb-safe overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Now Playing"
        >
          {/* Header */}
          <div className="mx-auto w-full max-w-lg pt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsNowPlayingOpen(false)}
              aria-label="Minimize player"
              className="min-h-[44px] min-w-[44px] rounded-full bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-[#F4F6F3] shadow-sm border border-black/5 dark:border-white/10 active:scale-95 transition"
            >
              <ChevronDown className="h-5 w-5" />
            </button>

            <div className="text-center">
              <p className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
                Now Playing
              </p>
              <p className="text-xs font-medium text-[#111311] dark:text-[#F4F6F3] truncate max-w-[180px]">
                {currentSong.album}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMixTabOpen(true)}
                aria-label="Open Mix Equalizer"
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 ${
                  mixEnabled
                    ? 'bg-accent-100 border-accent-400 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                    : 'bg-white dark:bg-[#151815] border-black/5 dark:border-white/10 text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                <SlidersHorizontal className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite(currentSong.id)}
                aria-label={currentSong.isFavorite ? 'Remove from favourites' : 'Add to favourites'}
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 ${
                  currentSong.isFavorite
                    ? 'bg-accent-100 border-accent-400 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                    : 'bg-white dark:bg-[#151815] border-black/5 dark:border-white/10 text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                <Heart className={`h-5 w-5 ${currentSong.isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Spinning Disc Artwork */}
          <div className="mx-auto w-full max-w-lg my-6 flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              {/* Soft outer ambient halo */}
              <div
                className={`absolute inset-4 rounded-full bg-accent-300/25 blur-2xl transition-opacity duration-500 ${
                  isPlaying ? 'opacity-100' : 'opacity-30'
                }`}
              />
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={
                  isPlaying
                    ? { repeat: Infinity, duration: 16, ease: 'linear' }
                    : { duration: 0.4 }
                }
                className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-full p-3 bg-[#111311] dark:bg-[#1B201A] shadow-[0_24px_60px_rgba(0,0,0,0.22)] border-4 border-white/80 dark:border-white/10 flex items-center justify-center overflow-hidden"
              >
                {currentSong.artworkDataUrl ? (
                  <img
                    src={currentSong.artworkDataUrl}
                    alt={`${currentSong.title} artwork`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-accent-200 via-accent-500 to-accent-700 flex items-center justify-center">
                    <Music className="h-20 w-20 text-[#111311]/80" />
                  </div>
                )}
                {/* Center vinyl spindle hole */}
                <div className="absolute h-10 w-10 rounded-full bg-[#F4F5F2] dark:bg-[#0C0E0C] border-4 border-[#111311]/30 shadow-inner" />
              </motion.div>
            </div>

            {/* Song Info */}
            <div className="mt-7 w-full text-center px-2">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] line-clamp-2">
                {currentSong.title}
              </h2>
              <p className="mt-1 text-sm sm:text-base font-medium text-[#646A63] dark:text-[#9BA399] truncate">
                {currentSong.artist}
              </p>
            </div>
          </div>

          {/* Seek Bar + Transport + Volume */}
          <div className="mx-auto w-full max-w-lg pb-6 space-y-6">
            {/* Progress Slider */}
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
                aria-label="Seek playback position"
              />
              <div className="mt-2 flex items-center justify-between text-xs font-medium font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(effectiveDuration)}</span>
              </div>
            </div>

            {/* Primary Controls */}
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={toggleShuffle}
                aria-label={isShuffle ? 'Disable shuffle' : 'Enable shuffle'}
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition ${
                  isShuffle
                    ? 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                    : 'text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <Shuffle className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={playPrevious}
                aria-label="Previous song"
                className="min-h-[52px] min-w-[52px] rounded-full bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shadow-sm border border-black/5 dark:border-white/10 active:scale-95 transition"
              >
                <SkipBack className="h-6 w-6 fill-current" />
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.93 }}
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="h-20 w-20 rounded-full bg-accent-300 text-[#111311] flex items-center justify-center shadow-lg shadow-accent-300/30 hover:bg-accent-400 transition"
              >
                {isPlaying ? (
                  <Pause className="h-8 w-8 fill-current" />
                ) : (
                  <Play className="h-8 w-8 fill-current ml-1" />
                )}
              </motion.button>

              <button
                type="button"
                onClick={playNext}
                aria-label="Next song"
                className="min-h-[52px] min-w-[52px] rounded-full bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shadow-sm border border-black/5 dark:border-white/10 active:scale-95 transition"
              >
                <SkipForward className="h-6 w-6 fill-current" />
              </button>

              <button
                type="button"
                onClick={cycleRepeat}
                aria-label={`Repeat mode: ${repeatMode}`}
                className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition ${
                  repeatMode !== 'off'
                    ? 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                    : 'text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="h-5 w-5" />
                ) : (
                  <Repeat className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Volume Control */}
            <div className="rounded-2xl bg-white dark:bg-[#151815] px-4 py-3 flex items-center gap-3 shadow-sm border border-black/5 dark:border-white/10">
              <button
                type="button"
                onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
                aria-label={volume === 0 ? 'Unmute' : 'Mute'}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#646A63] dark:text-[#9BA399]"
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
              <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399] w-9 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>

            <p className="text-center text-[11px] font-semibold tracking-wide text-[#646A63] dark:text-[#9BA399]">
              ALL IN ONE APP · made by ❤️ DIPANSHU
            </p>
          </div>

          {/* Mix Equalizer Bottom Drawer Modal */}
          <AnimatePresence>
            {isMixTabOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
                onClick={() => setIsMixTabOpen(false)}
              >
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '100%', opacity: 0 }}
                transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.28)] border border-black/[0.06] dark:border-white/10 space-y-5 pb-safe"
              >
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

                {/* Sliders */}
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

                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={resetMixLevels}
                    className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-xs font-bold inline-flex items-center justify-center gap-2 hover:opacity-90 transition"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Equalizer</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMixTabOpen(false)}
                    className="flex-1 min-h-[44px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-2 transition"
                  >
                    <span>Done</span>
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
