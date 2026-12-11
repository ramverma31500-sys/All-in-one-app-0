import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FolderOpen,
  Heart,
  Layers,
  Loader2,
  MoreVertical,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { MyMusicIcon } from '../components/music/MyMusicIcon';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { useMyMusic } from '../contexts/MyMusicContext';
import { BundledTrack } from '../data/myMusicLibrary';
import { formatDuration } from '../utils/formatters';

type MyMusicTab = 'all' | 'categories' | 'favorites' | 'recent';

const TRANSPORT_SPRING = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 22,
  mass: 0.68,
};

export const MyMusicPage: React.FC = () => {
  const {
    tracks,
    categories,
    isLoadingLibrary,
    currentTrack,
    isPlaying,
    isShuffle,
    repeatMode,
    favoriteTracks,
    recentTracks,
    playbackError,
    mediaSessionSupported,
    cachedTrackIds,
    isCachingOffline,
    clearPlaybackError,
    cacheAllTracksOffline,
    playTrack,
    playShuffleAll,
    togglePlayPause,
    playNext,
    playPrevious,
    toggleShuffle,
    cycleRepeat,
    toggleFavorite,
    isFavorite,
    setIsPlayerOpen,
  } = useMyMusic();

  const [tab, setTab] = useState<MyMusicTab>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  useRegisterBackHandler(tab !== 'all', () => setTab('all'));
  useRegisterBackHandler(selectedCategory !== 'All', () => setSelectedCategory('All'));

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const track of tracks) {
      map.set(track.category, (map.get(track.category) || 0) + 1);
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [tracks]);

  const displayedTracks: BundledTrack[] = useMemo(() => {
    let base: BundledTrack[] = tracks;
    if (tab === 'favorites') {
      base = favoriteTracks;
    } else if (tab === 'recent') {
      base = recentTracks;
    } else if (selectedCategory !== 'All') {
      base = tracks.filter((t) => t.category === selectedCategory);
    }

    const q = search.trim().toLowerCase();
    if (!q) return base;

    return base.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [tracks, favoriteTracks, recentTracks, tab, selectedCategory, search]);

  const activeQueueIds = useMemo(
    () => displayedTracks.map((t) => t.id),
    [displayedTracks]
  );

  const featuredTrack = currentTrack || displayedTracks[0] || tracks[0] || null;
  const featuredFav = featuredTrack ? isFavorite(featuredTrack.id) : false;
  const allSavedOffline = tracks.length > 0 && cachedTrackIds.size >= tracks.length;

  const handleOpenAndPlayTrack = (trackId: string) => {
    if (currentTrack?.id === trackId) {
      setIsPlayerOpen(true);
      if (!isPlaying) {
        void togglePlayPause();
      }
      return;
    }
    void playTrack(trackId, activeQueueIds, true);
  };

  return (
    <div className="space-y-4">
      {/* Matte Graphite Neumorphic Library Showcase Card (matches Right Screen in reference image) */}
      <section className="rounded-[30px] bg-gradient-to-b from-[#26272B] via-[#1B1C20] to-[#131417] text-[#F3F4F6] p-5 sm:p-6 shadow-[0_18px_44px_rgba(0,0,0,0.28)] border border-white/[0.06] space-y-5">
        {/* Top Row: Album/Library Title + Controls */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4D6DC] truncate">
              {selectedCategory !== 'All' ? `MY MUSIC · ${selectedCategory}` : 'MY MUSIC · LIBRARY'}
            </p>
            <p className="mt-0.5 text-xs text-[#8C9099] truncate">
              <span className="font-mono-tabular">{tracks.length}</span>{' '}
              {tracks.length === 1 ? 'Song' : 'Songs'}
              <span aria-hidden="true"> · </span>
              <span className="font-mono-tabular">{categories.length}</span>{' '}
              {categories.length === 1 ? 'Category' : 'Categories'}
              <span aria-hidden="true"> · </span>
              <span className="font-mono-tabular">{favoriteTracks.length}</span> Favorites
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (currentTrack) {
                setIsPlayerOpen(true);
              } else if (featuredTrack) {
                void playTrack(featuredTrack.id, activeQueueIds, true);
              }
            }}
            aria-label="Open full player"
            className="h-10 w-10 rounded-full bg-[#222328] border border-white/[0.06] shadow-[4px_4px_12px_rgba(0,0,0,0.55),-3px_-3px_8px_rgba(255,255,255,0.03)] flex items-center justify-center text-[#D4D6DC] hover:text-white active:scale-95 transition shrink-0 cursor-pointer"
          >
            <MoreVertical className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Center Showcase Trio: [Heart Button] — [Rounded Artwork] — [Offline Download Button] */}
        <div className="flex items-center justify-center gap-5 sm:gap-8 py-1">
          <button
            type="button"
            onClick={() => {
              if (featuredTrack) {
                toggleFavorite(featuredTrack.id);
              } else {
                setTab('favorites');
              }
            }}
            aria-label={featuredFav ? 'Remove featured song from favorites' : 'Save featured song to favorites'}
            className={`h-12 w-12 rounded-full border flex items-center justify-center shadow-[6px_8px_18px_rgba(0,0,0,0.65),-4px_-4px_10px_rgba(255,255,255,0.04)] active:scale-95 transition cursor-pointer ${
              featuredFav
                ? 'bg-rose-500/20 border-rose-400/50 text-rose-400'
                : 'bg-[#212226] border-white/[0.06] text-[#C8CCD4] hover:text-white'
            }`}
          >
            <Heart className={`h-4.5 w-4.5 ${featuredFav ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => {
              if (currentTrack) {
                setIsPlayerOpen(true);
              } else if (featuredTrack) {
                void playTrack(featuredTrack.id, activeQueueIds, true);
              }
            }}
            aria-label={featuredTrack ? `Open player for ${featuredTrack.title}` : 'My Music artwork'}
            className="h-28 w-28 sm:h-32 sm:w-32 rounded-[24px] overflow-hidden bg-[#151619] p-1.5 shadow-[12px_16px_34px_rgba(0,0,0,0.8),-6px_-6px_16px_rgba(255,255,255,0.04)] border border-white/[0.08] flex items-center justify-center active:scale-97 transition cursor-pointer shrink-0"
          >
            <div className="h-full w-full rounded-[18px] overflow-hidden bg-[#101113] flex items-center justify-center">
              {featuredTrack?.coverUrl ? (
                <img
                  src={featuredTrack.coverUrl}
                  alt={`${featuredTrack.title} album cover`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#2B2E36] via-[#1C1E23] to-[#121316] flex items-center justify-center p-5">
                  <MyMusicIcon variant="glyph" className="h-14 w-14 text-blue-400" />
                </div>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!allSavedOffline && !isCachingOffline && tracks.length > 0) {
                void cacheAllTracksOffline();
              }
            }}
            aria-label={allSavedOffline ? 'All songs saved offline' : 'Save all songs offline'}
            className={`h-12 w-12 rounded-full border flex items-center justify-center shadow-[6px_8px_18px_rgba(0,0,0,0.65),-4px_-4px_10px_rgba(255,255,255,0.04)] active:scale-95 transition cursor-pointer ${
              allSavedOffline
                ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                : 'bg-[#212226] border-white/[0.06] text-[#C8CCD4] hover:text-white'
            }`}
          >
            {isCachingOffline ? (
              <Loader2 className="h-4.5 w-4.5 animate-spin text-blue-400" />
            ) : allSavedOffline ? (
              <CheckCircle2 className="h-4.5 w-4.5" />
            ) : (
              <Download className="h-4.5 w-4.5" />
            )}
          </button>
        </div>

        {/* Transport & Quick Modes Bar (with Blue Shadow on Previous, Play/Pause, Next) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleShuffle}
              aria-pressed={isShuffle}
              aria-label="Toggle shuffle"
              className={`min-h-[40px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition cursor-pointer ${
                isShuffle
                  ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                  : 'bg-[#212227] border-white/[0.06] text-[#B8BCC6] hover:text-white'
              }`}
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle</span>
            </button>

            <button
              type="button"
              onClick={cycleRepeat}
              aria-label={`Repeat mode: ${repeatMode}`}
              className={`min-h-[40px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition cursor-pointer ${
                repeatMode !== 'off'
                  ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                  : 'bg-[#212227] border-white/[0.06] text-[#B8BCC6] hover:text-white'
              }`}
            >
              {repeatMode === 'one' ? (
                <Repeat1 className="h-3.5 w-3.5" />
              ) : (
                <Repeat className="h-3.5 w-3.5" />
              )}
              <span className="capitalize">
                {repeatMode === 'off' ? 'Repeat' : repeatMode}
              </span>
            </button>
          </div>

          {displayedTracks.length > 0 && (
            <div className="flex items-center gap-2 ml-auto">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08, x: -2 }}
                whileTap={{ scale: 0.88, x: -5 }}
                transition={TRANSPORT_SPRING}
                onClick={() => void playPrevious()}
                aria-label="Previous song"
                className="h-10 w-10 rounded-full bg-[#1E2129] border border-blue-400/40 text-white shadow-[0_0_16px_rgba(59,130,246,0.58),0_4px_12px_rgba(37,99,235,0.45)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <SkipBack className="h-4 w-4 fill-current" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                transition={TRANSPORT_SPRING}
                onClick={() => {
                  if (currentTrack) {
                    void togglePlayPause();
                  } else {
                    void playShuffleAll(activeQueueIds, true);
                  }
                }}
                className="min-h-[42px] px-4 rounded-full bg-[#1F2533] border border-blue-400/55 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-[0_0_22px_rgba(59,130,246,0.72),0_6px_16px_rgba(37,99,235,0.5)] hover:bg-[#252D3F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {currentTrack && isPlaying ? (
                    <motion.span
                      key="page-pause"
                      initial={{ scale: 0.6, opacity: 0, rotate: -18 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.6, opacity: 0, rotate: 18 }}
                      transition={TRANSPORT_SPRING}
                      className="inline-flex items-center gap-2"
                    >
                      <Pause className="h-3.5 w-3.5 fill-current" />
                      <span>Pause</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="page-play"
                      initial={{ scale: 0.6, opacity: 0, rotate: 18 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.6, opacity: 0, rotate: -18 }}
                      transition={TRANSPORT_SPRING}
                      className="inline-flex items-center gap-2"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{currentTrack ? 'Resume' : 'Play All'}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.08, x: 2 }}
                whileTap={{ scale: 0.88, x: 5 }}
                transition={TRANSPORT_SPRING}
                onClick={() => void playNext()}
                aria-label="Next song"
                className="h-10 w-10 rounded-full bg-[#1E2129] border border-blue-400/40 text-white shadow-[0_0_16px_rgba(59,130,246,0.58),0_4px_12px_rgba(37,99,235,0.45)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <SkipForward className="h-4 w-4 fill-current" />
              </motion.button>
            </div>
          )}
        </div>

        <p className="text-[11px] text-[#8C9099] text-center">
          {isLoadingLibrary ? (
            'Loading offline music library...'
          ) : allSavedOffline ? (
            `All ${tracks.length} songs saved offline`
          ) : isCachingOffline ? (
            `Saving songs offline (${cachedTrackIds.size}/${tracks.length})...`
          ) : (
            `Offline ready: ${cachedTrackIds.size}/${tracks.length} songs`
          )}
          <span aria-hidden="true"> · </span>
          {mediaSessionSupported
            ? 'Background & lock screen controls active'
            : 'Background playback active'}
        </p>
      </section>

      {/* Error Alert */}
      {playbackError && (
        <div
          role="alert"
          className="rounded-2xl bg-red-950/80 border border-red-500/35 p-3.5 flex items-start justify-between gap-3 text-sm text-red-200"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{playbackError}</span>
          </div>
          <button
            type="button"
            onClick={clearPlaybackError}
            aria-label="Dismiss playback error"
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center hover:bg-red-900/40 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search Bar & Primary Tabs (Matte Dark Graphite Surface) */}
      <div className="rounded-[28px] bg-gradient-to-b from-[#202125] to-[#141518] text-[#F3F4F6] p-4 sm:p-5 shadow-[0_14px_34px_rgba(0,0,0,0.22)] border border-white/[0.06] space-y-4">
        <div className="relative">
          <Search className="h-4 w-4 text-[#8C9099] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search songs, artists, albums, or categories..."
            aria-label="Search Music"
            className="w-full min-h-[46px] rounded-2xl bg-[#141518] border border-white/[0.06] shadow-[inset_3px_3px_8px_rgba(0,0,0,0.65)] pl-11 pr-10 text-sm font-medium text-white placeholder:text-[#7E828C] focus:border-blue-400/60 focus:outline-none transition"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="min-h-[40px] min-w-[40px] absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#9A9FA8] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#131417] border border-white/[0.05]">
          {(
            [
              { id: 'all', label: 'All Songs' },
              { id: 'categories', label: 'Categories' },
              { id: 'favorites', label: 'Favorites' },
              { id: 'recent', label: 'Recent' },
            ] as { id: MyMusicTab; label: string }[]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap shrink-0 flex-1 sm:flex-none cursor-pointer ${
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

        {/* Category Filter Strip inside All Songs */}
        {tab === 'all' && categories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {['All', ...categories].map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-4 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-500/20 border border-blue-400/50 text-blue-300 shadow-[0_0_12px_rgba(59,130,246,0.35)]'
                      : 'bg-[#17181C] text-[#9A9FA8] border border-white/[0.05] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Library Content */}
        {isLoadingLibrary ? (
          <div className="rounded-2xl bg-[#16171B] p-10 text-center border border-white/[0.05]">
            <Loader2 className="h-7 w-7 mx-auto animate-spin text-blue-400" />
            <p className="mt-3 text-sm font-semibold text-[#9A9FA8]">
              Scanning bundled offline music library...
            </p>
          </div>
        ) : tab === 'categories' ? (
          categoryCounts.length === 0 ? (
            <EmptyAssetStructureCard />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {categoryCounts.map(({ name, count }) => (
                <motion.button
                  key={name}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedCategory(name);
                    setTab('all');
                  }}
                  className="rounded-2xl bg-[#1B1C21] p-4 text-left shadow-[6px_8px_18px_rgba(0,0,0,0.45)] border border-white/[0.06] hover:border-blue-400/40 transition flex items-center gap-3.5 cursor-pointer"
                >
                  <div className="h-11 w-11 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300 flex items-center justify-center shrink-0">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-extrabold text-white truncate">{name}</h2>
                    <p className="mt-0.5 text-xs font-mono-tabular text-[#8C9099]">
                      {count} {count === 1 ? 'Song' : 'Songs'}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          )
        ) : tracks.length === 0 ? (
          <EmptyAssetStructureCard />
        ) : displayedTracks.length === 0 ? (
          <div className="rounded-2xl bg-[#16171B] p-8 text-center border border-white/[0.05] space-y-2">
            {tab === 'favorites' ? (
              <Heart className="h-7 w-7 mx-auto text-[#7E828C]" />
            ) : tab === 'recent' ? (
              <Clock className="h-7 w-7 mx-auto text-[#7E828C]" />
            ) : (
              <Search className="h-7 w-7 mx-auto text-[#7E828C]" />
            )}
            <p className="text-sm font-bold text-white">
              {tab === 'favorites'
                ? 'No favorite songs saved yet'
                : tab === 'recent'
                  ? 'No recently played songs yet'
                  : 'No matching songs found'}
            </p>
            <p className="text-xs text-[#8C9099]">
              {tab === 'favorites'
                ? 'Tap the heart button on any song to save it to Favorites.'
                : tab === 'recent'
                  ? 'Play any song from All Songs to view your listening history here.'
                  : 'Try searching with a different song title, artist, or category.'}
            </p>
          </div>
        ) : (
          /* Numbered Song List (matches Right Phone Screen in reference image) */
          <div className="space-y-1.5">
            {displayedTracks.map((track, idx) => {
              const isActive = currentTrack?.id === track.id;
              const fav = isFavorite(track.id);
              return (
                <div
                  key={track.id}
                  className={`px-3 py-2.5 rounded-2xl flex items-center gap-3 transition ${
                    isActive
                      ? 'bg-[#272930] shadow-[8px_10px_22px_rgba(0,0,0,0.55),-4px_-4px_12px_rgba(255,255,255,0.03)] border border-white/[0.08]'
                      : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleOpenAndPlayTrack(track.id)}
                    className="min-w-0 flex-1 flex items-center gap-3 text-left min-h-[48px] cursor-pointer"
                  >
                    <span
                      className={`w-6 text-center text-xs font-bold font-mono-tabular shrink-0 ${
                        isActive ? 'text-blue-400' : 'text-[#737780]'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-bold truncate ${
                          isActive ? 'text-white' : 'text-[#D6D8DE]'
                        }`}
                      >
                        {track.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#8C9099] truncate">
                        {track.artist}
                        <span aria-hidden="true"> · </span>
                        {track.category}
                        {track.duration > 0 && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono-tabular">{formatDuration(track.duration)}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleFavorite(track.id)}
                      aria-label={fav ? `Remove ${track.title} from favorites` : `Add ${track.title} to favorites`}
                      className={`min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center transition cursor-pointer ${
                        fav
                          ? 'text-rose-400 bg-rose-500/15'
                          : 'text-[#8C9099] hover:text-white'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
                    </button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.88 }}
                      transition={TRANSPORT_SPRING}
                      onClick={() => {
                        if (isActive && isPlaying) {
                          void togglePlayPause();
                        } else {
                          handleOpenAndPlayTrack(track.id);
                        }
                      }}
                      aria-label={isActive && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                      className={`min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                        isActive && isPlaying
                          ? 'bg-[#1F2737] border-blue-400/60 text-white shadow-[0_0_20px_rgba(59,130,246,0.78)]'
                          : 'bg-[#202228] border-blue-400/35 text-white shadow-[0_0_14px_rgba(59,130,246,0.48)] hover:shadow-[0_0_18px_rgba(59,130,246,0.7)]'
                      }`}
                    >
                      {isActive && isPlaying ? (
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
      </div>
    </div>
  );
};

const EmptyAssetStructureCard: React.FC = () => (
  <section className="rounded-2xl bg-[#18191D] p-6 sm:p-8 text-center border border-white/[0.06] space-y-5">
    <div className="mx-auto flex justify-center">
      <MyMusicIcon variant="badge" className="h-16 w-16" />
    </div>

    <div className="max-w-md mx-auto space-y-1.5">
      <h2 className="text-lg font-extrabold text-white">
        Offline Music Asset Library Ready
      </h2>
      <p className="text-xs sm:text-sm text-[#8C9099] leading-relaxed">
        No bundled MP3 files are added yet. Add your MP3 tracks directly into the app bundle so
        every user receives the exact same offline library with zero internet required.
      </p>
    </div>

    <div className="max-w-lg mx-auto rounded-2xl bg-[#121316] border border-white/[0.05] p-4 text-left space-y-3">
      <div className="flex items-center gap-2 text-xs font-extrabold text-white">
        <FolderOpen className="h-4 w-4 text-blue-400" />
        <span>Bundled Asset Structure</span>
      </div>

      <div className="space-y-2 text-xs font-mono-tabular text-[#B8BCC6]">
        <p className="rounded-xl bg-[#1C1D22] border border-white/[0.05] px-3 py-2">
          src/assets/music/&lt;Category&gt;/&lt;Artist - Song&gt;.mp3
        </p>
        <p className="rounded-xl bg-[#1C1D22] border border-white/[0.05] px-3 py-2">
          public/music/library.json + public/music/tracks/*.mp3
        </p>
      </div>

      <p className="text-xs text-[#8C9099] leading-relaxed">
        Embedded ID3 Song Name, Artist Name, Album Cover, Categories, Favorites, Shuffle, Repeat,
        Mini Player, and Lock Screen Controls activate automatically as soon as MP3 files are
        bundled.
      </p>
    </div>
  </section>
);
