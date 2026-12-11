import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { useMyMusic, useMyMusicProgress } from '../../contexts/MyMusicContext';
import { MyMusicIcon } from './MyMusicIcon';

const TRANSPORT_SPRING = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 22,
  mass: 0.68,
};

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
            className="mx-auto max-w-xl pointer-events-auto relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#25262A] to-[#17181C] text-white shadow-[0_16px_36px_rgba(0,0,0,0.45)] border border-white/[0.08] px-3 py-2.5 flex items-center gap-2 sm:gap-3 cursor-pointer"
          >
            {currentTrack.coverUrl ? (
              <img
                src={currentTrack.coverUrl}
                alt={`${currentTrack.title} cover`}
                referrerPolicy="no-referrer"
                className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl object-cover shrink-0 bg-black/20 border border-white/10"
              />
            ) : (
              <MyMusicIcon variant="badge" className="h-10 w-10 sm:h-11 sm:w-11 shrink-0" />
            )}

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold truncate text-white">{currentTrack.title}</p>
              <p className="text-xs truncate text-[#8C9099]">
                {currentTrack.artist} · {currentTrack.category}
              </p>
            </div>

            <div
              className="flex items-center gap-1 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => toggleFavorite(currentTrack.id)}
                aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center transition cursor-pointer ${
                  fav ? 'text-rose-400' : 'text-white/70 hover:bg-white/10'
                }`}
              >
                <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
              </button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, x: -2 }}
                whileTap={{ scale: 0.88, x: -4 }}
                transition={TRANSPORT_SPRING}
                onClick={() => void playPrevious()}
                aria-label="Previous song"
                className="flex h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#1E2129] border border-blue-400/40 text-white shadow-[0_0_14px_rgba(59,130,246,0.55)] items-center justify-center transition-colors cursor-pointer"
              >
                <SkipBack className="h-4 w-4 fill-current" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.88 }}
                transition={TRANSPORT_SPRING}
                onClick={() => void togglePlayPause()}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="h-10 w-10 sm:h-[42px] sm:w-[42px] rounded-full bg-[#1F2533] border border-blue-400/55 text-white shadow-[0_0_20px_rgba(59,130,246,0.75)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isPlaying ? (
                    <motion.span
                      key="mini-pause"
                      initial={{ scale: 0.55, opacity: 0, rotate: -20 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.55, opacity: 0, rotate: 20 }}
                      transition={TRANSPORT_SPRING}
                      className="flex items-center justify-center"
                    >
                      <Pause className="h-4 w-4 fill-current" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="mini-play"
                      initial={{ scale: 0.55, opacity: 0, rotate: 20 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.55, opacity: 0, rotate: -20 }}
                      transition={TRANSPORT_SPRING}
                      className="flex items-center justify-center"
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, x: 2 }}
                whileTap={{ scale: 0.88, x: 4 }}
                transition={TRANSPORT_SPRING}
                onClick={() => void playNext()}
                aria-label="Next song"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#1E2129] border border-blue-400/40 text-white shadow-[0_0_14px_rgba(59,130,246,0.55)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <SkipForward className="h-4 w-4 fill-current" />
              </motion.button>

              <button
                type="button"
                onClick={stopMyMusic}
                aria-label="Close mini player"
                title="Close player"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full text-white/70 hover:text-white hover:bg-white/10 flex items-center justify-center active:scale-95 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Slim progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
              <div
                className="h-full bg-blue-400 transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
