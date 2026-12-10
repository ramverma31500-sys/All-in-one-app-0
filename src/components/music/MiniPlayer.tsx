import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play, SkipForward } from 'lucide-react';
import { useAudioPlayer, useAudioProgress } from '../../contexts/AudioPlayerContext';
import { useMyMusic } from '../../contexts/MyMusicContext';
import { ArtworkThumb } from '../common/ArtworkThumb';

export const MiniPlayer: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    isNowPlayingOpen,
    setIsNowPlayingOpen,
    togglePlayPause,
    playNext,
  } = useAudioPlayer();
  const { currentTime, duration } = useAudioProgress();
  const { isActiveMiniPlayer: isMyMusicActive } = useMyMusic();

  if (!currentSong || isNowPlayingOpen || isMyMusicActive) return null;

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-[98px] left-0 right-0 z-30 px-3 sm:px-6 pb-safe pointer-events-none"
      >
        <div
          onClick={() => setIsNowPlayingOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsNowPlayingOpen(true);
            }
          }}
          aria-label={`Now playing ${currentSong.title} by ${currentSong.artist}. Tap to expand.`}
          className="mx-auto max-w-xl pointer-events-auto relative overflow-hidden rounded-2xl bg-[#111311] dark:bg-[#1E221D] text-white shadow-[0_10px_28px_rgba(0,0,0,0.2)] border border-white/10 px-3 py-2.5 flex items-center gap-3 cursor-pointer"
        >
          <ArtworkThumb
            src={currentSong.artworkDataUrl}
            title={currentSong.title}
            sizeClass="h-10 w-10"
            roundedClass="rounded-xl"
          />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold truncate text-white">{currentSong.title}</p>
            <p className="text-xs truncate text-white/65">{currentSong.artist}</p>
          </div>

          <div
            className="flex items-center gap-1 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="h-10 w-10 rounded-full bg-accent-300 text-[#111311] flex items-center justify-center active:scale-95 transition"
            >
              {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={playNext}
              aria-label="Next track"
              className="h-10 w-10 rounded-full text-white/80 hover:bg-white/10 flex items-center justify-center active:scale-95 transition"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Slim bottom progress hairline */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15">
            <div
              className="h-full bg-accent-300 transition-[width] duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
