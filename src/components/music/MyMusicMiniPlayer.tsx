import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { useMyMusic, useMyMusicProgress } from '../../contexts/MyMusicContext';
import { MyMusicIcon } from './MyMusicIcon';

export const MyMusicMiniPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    isPlayerOpen,
    isActiveMiniPlayer,
    setIsPlayerOpen,
    togglePlayPause,
    playNext,
    playPrevious,
    toggleFavorite,
    isFavorite,
    stopMyMusic,
  } = useMyMusic();
  const { currentTime, duration } = useMyMusicProgress();

  const showMini = Boolean(currentTrack && isActiveMiniPlayer && !isPlayerOpen);
  const effectiveDuration =
    currentTrack && duration > 0 ? duration : currentTrack?.duration || 0;
  const progressPct =
    effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;
  const fav = currentTrack ? isFavorite(currentTrack.id) : false;

  return (
    <AnimatePresence>
      {showMini && currentTrack && (
        <motion.div
          key="my-music-mini-player"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-[98px] left-0 right-0 z-30 px-3 sm:px-6 pb-safe pointer-events-none"
        >
          <div
            onClick={() => setIsPlayerOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsPlayerOpen(true);
              }
            }}
            aria-label={`My Music playing ${currentTrack.title} ${currentTrack.artist}. Tap to expand.`}
            className="mx-auto max-w-xl pointer-events-auto relative overflow-hidden rounded-2xl bg-[#111311] dark:bg-[#1E221D] text-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] border border-white/10 px-3 py-2.5 flex items-center gap-2.5 sm:gap-3 cursor-pointer"
          >
            {currentTrack.coverUrl ? (
              <img
                src={currentTrack.coverUrl}
                alt={`${currentTrack.title} cover`}
                referrerPolicy="no-referrer"
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl object-cover shrink-0 bg-black/20"
              />
            ) : (
              <MyMusicIcon variant="badge" className="h-10 w-10 sm:h-11 sm:w-11 shrink-0" />
            )}

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold truncate text-white">{currentTrack.title}</p>
              <p className="text-xs truncate text-white/65">
                {currentTrack.artist} · {currentTrack.category}
              </p>
            </div>

            <div
              className="flex items-center gap-0.5 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => toggleFavorite(currentTrack.id)}
                aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center transition ${
                  fav ? 'text-rose-400' : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => void playPrevious()}
                aria-label="Previous song"
                className="hidden sm:flex h-10 w-10 rounded-full text-white/80 hover:bg-white/10 items-center justify-center active:scale-95 transition"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => void togglePlayPause()}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="h-10 w-10 sm:h-[42px] sm:w-[42px] rounded-full bg-accent-300 text-[#111311] flex items-center justify-center active:scale-95 transition"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => void playNext()}
                aria-label="Next song"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full text-white/80 hover:bg-white/10 flex items-center justify-center active:scale-95 transition"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={stopMyMusic}
                aria-label="Close mini player"
                title="Close player"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full text-white/70 hover:text-white hover:bg-white/10 flex items-center justify-center active:scale-95 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Slim progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15">
              <div
                className="h-full bg-accent-300 transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
