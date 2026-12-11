import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FolderOpen,
  Heart,
  Layers,
  Loader2,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import { MyMusicIcon } from '../components/music/MyMusicIcon';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { useMyMusic } from '../contexts/MyMusicContext';
import { BundledTrack } from '../data/myMusicLibrary';
import { formatDuration } from '../utils/formatters';

type MyMusicTab = 'all' | 'categories' | 'favorites' | 'recent';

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
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <MyMusicIcon variant="badge" className="h-14 w-14 shrink-0 shadow-sm" />
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] truncate">
                My Music
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                <span className="font-mono-tabular">{tracks.length}</span>{' '}
                {tracks.length === 1 ? 'Song' : 'Songs'}
                <span aria-hidden="true"> · </span>
                <span className="font-mono-tabular">{categories.length}</span>{' '}
                {categories.length === 1 ? 'Category' : 'Categories'}
                <span aria-hidden="true"> · </span>
                <span className="font-mono-tabular">{favoriteTracks.length}</span> Favorites
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleShuffle}
              aria-pressed={isShuffle}
              aria-label="Toggle shuffle"
              className={`min-h-[44px] px-4 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 border transition whitespace-nowrap ${
                isShuffle
                  ? 'bg-accent-100 dark:bg-accent-900 border-accent-400 text-accent-700 dark:text-accent-300'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent text-[#111311] dark:text-[#F4F6F3]'
              }`}
            >
              <Shuffle className="h-4 w-4" />
              <span>Shuffle</span>
            </button>

            <button
              type="button"
              onClick={cycleRepeat}
              aria-label={`Repeat mode: ${repeatMode}`}
              className={`min-h-[44px] px-4 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 border transition whitespace-nowrap ${
                repeatMode !== 'off'
                  ? 'bg-accent-100 dark:bg-accent-900 border-accent-400 text-accent-700 dark:text-accent-300'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent text-[#111311] dark:text-[#F4F6F3]'
              }`}
            >
              {repeatMode === 'one' ? (
                <Repeat1 className="h-4 w-4" />
              ) : (
                <Repeat className="h-4 w-4" />
              )}
              <span>
                {repeatMode === 'one'
                  ? 'Repeat One'
                  : repeatMode === 'all'
                    ? 'Repeat All'
                    : 'Repeat Off'}
              </span>
            </button>

            {displayedTracks.length > 0 && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => void playShuffleAll(activeQueueIds, true)}
                className="min-h-[44px] px-5 rounded-full bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-sm whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Play All</span>
              </motion.button>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#646A63] dark:text-[#9BA399] inline-flex flex-wrap items-center gap-1.5">
            {isLoadingLibrary ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-600 dark:text-accent-300 shrink-0" />
                <span>Loading offline music library...</span>
              </>
            ) : tracks.length > 0 && cachedTrackIds.size >= tracks.length ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300 shrink-0" />
                <span className="font-semibold text-accent-700 dark:text-accent-300">
                  All {tracks.length} songs saved offline
                </span>
              </>
            ) : isCachingOffline ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-accent-600 dark:text-accent-300 shrink-0" />
                <span>
                  Saving songs offline ({cachedTrackIds.size}/{tracks.length})...
                </span>
              </>
            ) : (
              <span>
                Offline ready: {cachedTrackIds.size}/{tracks.length} songs
              </span>
            )}
            <span aria-hidden="true">·</span>
            <span>
              {mediaSessionSupported
                ? 'Background playback & lock screen controls active'
                : 'Background playback active inside app'}
            </span>
          </p>

          {tracks.length > 0 && cachedTrackIds.size < tracks.length && !isCachingOffline && (
            <button
              type="button"
              onClick={() => void cacheAllTracksOffline()}
              className="min-h-[36px] px-3 rounded-xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save All Offline</span>
            </button>
          )}
        </div>
      </section>

      {/* Error Alert */}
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
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search Bar & Primary Tabs */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[#8E948C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search songs, artists, albums, or categories..."
            aria-label="Search Music"
            className="w-full min-h-[48px] rounded-2xl bg-white dark:bg-[#151815] pl-11 pr-10 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] shadow-sm border border-black/[0.04] dark:border-white/[0.06] focus:border-accent-400 focus:outline-none transition"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="min-h-[40px] min-w-[40px] absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#646A63] dark:text-[#9BA399]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EFECE6] dark:bg-[#1E221D]">
          {(
            [
              { id: 'all', label: 'All Songs' },
              { id: 'categories', label: 'Categories' },
              { id: 'favorites', label: 'Favorites' },
              { id: 'recent', label: 'Recently Played' },
            ] as { id: MyMusicTab; label: string }[]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap shrink-0 flex-1 sm:flex-none ${
                  active
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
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
                  className={`min-h-[40px] px-4 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-accent-300 text-[#111311] shadow-sm'
                      : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.05] dark:border-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Loading State */}
      {isLoadingLibrary ? (
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-10 text-center shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
          <Loader2 className="h-7 w-7 mx-auto animate-spin text-accent-600 dark:text-accent-300" />
          <p className="mt-3 text-sm font-semibold text-[#646A63] dark:text-[#9BA399]">
            Scanning bundled offline music library...
          </p>
        </div>
      ) : tab === 'categories' ? (
        /* Categories View */
        categoryCounts.length === 0 ? (
          <EmptyAssetStructureCard />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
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
                className="rounded-3xl bg-white dark:bg-[#151815] p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex items-center gap-4"
              >
                <div className="h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
                  <Layers className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                    {name}
                  </h2>
                  <p className="mt-0.5 text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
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
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-2">
          {tab === 'favorites' ? (
            <Heart className="h-7 w-7 mx-auto text-[#8E948C]" />
          ) : tab === 'recent' ? (
            <Clock className="h-7 w-7 mx-auto text-[#8E948C]" />
          ) : (
            <Search className="h-7 w-7 mx-auto text-[#8E948C]" />
          )}
          <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
            {tab === 'favorites'
              ? 'No favorite songs saved yet'
              : tab === 'recent'
                ? 'No recently played songs yet'
                : 'No matching songs found'}
          </p>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
            {tab === 'favorites'
              ? 'Tap the heart button on any song to save it to Favorites.'
              : tab === 'recent'
                ? 'Play any song from All Songs to view your listening history here.'
                : 'Try searching with a different song title, artist, or category.'}
          </p>
        </div>
      ) : (
        /* Song List */
        <div className="rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden">
          {displayedTracks.map((track) => {
            const isActive = currentTrack?.id === track.id;
            const fav = isFavorite(track.id);
            return (
              <div
                key={track.id}
                className={`p-3.5 sm:px-5 flex items-center gap-3.5 transition ${
                  isActive
                    ? 'bg-accent-100/65 dark:bg-accent-900/55'
                    : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleOpenAndPlayTrack(track.id)}
                  className="min-w-0 flex-1 flex items-center gap-3.5 text-left min-h-[52px]"
                >
                  <div className="relative shrink-0">
                    {track.coverUrl ? (
                      <img
                        src={track.coverUrl}
                        alt={`${track.title} album cover`}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-2xl object-cover bg-[#EFECE6] dark:bg-[#1E221D] shadow-sm"
                      />
                    ) : (
                      <MyMusicIcon variant="badge" className="h-14 w-14 shadow-sm" />
                    )}
                    {isActive && isPlaying && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-[#111311]/45 flex items-end justify-center gap-1 pb-3"
                      >
                        <span className="w-1 h-3 rounded-full bg-accent-300 animate-pulse" />
                        <span className="w-1 h-4.5 rounded-full bg-accent-300 animate-pulse [animation-delay:150ms]" />
                        <span className="w-1 h-2.5 rounded-full bg-accent-300 animate-pulse [animation-delay:300ms]" />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm sm:text-base font-bold truncate ${
                        isActive
                          ? 'text-accent-700 dark:text-accent-300'
                          : 'text-[#111311] dark:text-[#F4F6F3]'
                      }`}
                    >
                      {track.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] truncate">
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
                    className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition ${
                      fav
                        ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40'
                        : 'text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (isActive && isPlaying) {
                        void togglePlayPause();
                      } else {
                        handleOpenAndPlayTrack(track.id);
                      }
                    }}
                    aria-label={isActive && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                    className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition ${
                      isActive && isPlaying
                        ? 'bg-accent-300 text-[#111311] shadow-sm'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] hover:bg-accent-300 hover:text-[#111311]'
                    }`}
                  >
                    {isActive && isPlaying ? (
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
    </div>
  );
};

const EmptyAssetStructureCard: React.FC = () => (
  <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
    <div className="mx-auto flex justify-center">
      <MyMusicIcon variant="badge" className="h-16 w-16" />
    </div>

    <div className="max-w-md mx-auto space-y-1.5">
      <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
        Offline Music Asset Library Ready
      </h2>
      <p className="text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399] leading-relaxed">
        No bundled MP3 files are added yet. Add your MP3 tracks directly into the app bundle so
        every user receives the exact same offline library with zero internet required.
      </p>
    </div>

    <div className="max-w-lg mx-auto rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-left space-y-3">
      <div className="flex items-center gap-2 text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
        <FolderOpen className="h-4 w-4 text-accent-600 dark:text-accent-300" />
        <span>Bundled Asset Structure</span>
      </div>

      <div className="space-y-2 text-xs font-mono-tabular text-[#4E544D] dark:text-[#B4BCB2]">
        <p className="rounded-xl bg-white dark:bg-[#151815] px-3 py-2">
          src/assets/music/&lt;Category&gt;/&lt;Artist - Song&gt;.mp3
        </p>
        <p className="rounded-xl bg-white dark:bg-[#151815] px-3 py-2">
          public/music/library.json + public/music/tracks/*.mp3
        </p>
      </div>

      <p className="text-xs text-[#646A63] dark:text-[#9BA399] leading-relaxed">
        Embedded ID3 Song Name, Artist Name, Album Cover, Categories, Favorites, Shuffle, Repeat,
        Mini Player, and Lock Screen Controls activate automatically as soon as MP3 files are
        bundled.
      </p>
    </div>
  </section>
);
