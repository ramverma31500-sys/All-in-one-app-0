import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Heart,
  Loader2,
  Maximize2,
  Music2,
  Pause,
  Play,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ArtworkThumb } from '../components/common/ArtworkThumb';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { useAudioPlayer } from '../contexts/AudioPlayerContext';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { SongMetadata } from '../types/app';
import { isAndroidNativeBridgeAvailable } from '../utils/androidBridge';
import { formatBytes, formatDuration } from '../utils/formatters';

type MusicTab = 'library' | 'recent' | 'favourites';

interface MusicPlayerPageProps {
  triggerImportSignal?: number;
}

export const MusicPlayerPage: React.FC<MusicPlayerPageProps> = () => {
  const {
    songs,
    currentSong,
    isPlaying,
    isImporting,
    audioError,
    clearAudioError,
    importFiles,
    playSong,
    togglePlayPause,
    toggleFavorite,
    deleteSong,
    setIsNowPlayingOpen,
  } = useAudioPlayer();

  const [tab, setTab] = useState<MusicTab>('library');
  const [search, setSearch] = useState('');
  const [pendingDelete, setPendingDelete] = useState<SongMetadata | null>(null);
  useRegisterBackHandler(Boolean(pendingDelete), () => setPendingDelete(null));
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const res = await importFiles(files);
    if (res.importedCount > 0) {
      setImportFeedback(`Imported ${res.importedCount} ${res.importedCount === 1 ? 'track' : 'tracks'} for offline playback.`);
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      feedbackTimerRef.current = window.setTimeout(() => {
        feedbackTimerRef.current = null;
        setImportFeedback(null);
      }, 4000);
    }
    e.target.value = '';
  };

  const filteredSongs = useMemo(() => {
    let list = [...songs];
    if (tab === 'recent') {
      list = list
        .filter((s) => typeof s.lastPlayedAt === 'number')
        .sort((a, b) => (b.lastPlayedAt || 0) - (a.lastPlayedAt || 0));
    } else if (tab === 'favourites') {
      list = list.filter((s) => s.isFavorite);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q)
      );
    }
    return list;
  }, [songs, tab, search]);

  return (
    <div className="space-y-5">
      {/* Hidden File Picker — native Android uses * / * so Downloads like videoplayback without extensions are selectable */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={
          isAndroidNativeBridgeAvailable()
            ? '*/*'
            : 'audio/*,video/*,application/ogg,.mp3,.wav,.m4a,.mp4,.aac,.ogg,.oga,.opus,.flac,.webm,.3gp,.amr,.wma,.mkv,.mka'
        }
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          {songs.length} offline {songs.length === 1 ? 'track' : 'tracks'} stored on device
        </p>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => fileInputRef.current?.click()}
          disabled={isImporting}
          className="min-h-[44px] px-5 rounded-full bg-accent-300 hover:bg-accent-400 text-[#111311] font-bold text-sm inline-flex items-center gap-2 shadow-sm disabled:opacity-60 transition whitespace-nowrap"
        >
          {isImporting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4 stroke-[2.5]" />
          )}
          <span>{isImporting ? 'Importing...' : 'Import Music'}</span>
        </motion.button>
      </div>

      {/* Error / Import Feedback */}
      {audioError && (
        <div
          role="alert"
          className="rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3.5 flex items-start justify-between gap-3 text-sm text-red-700 dark:text-red-300"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{audioError}</span>
          </div>
          <button
            type="button"
            onClick={clearAudioError}
            aria-label="Dismiss error"
            className="p-1 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {importFeedback && (
        <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-sm font-semibold text-accent-700 dark:text-accent-300">
          {importFeedback}
        </div>
      )}

      {/* Active Song Card */}
      {currentSong && (
        <div className="rounded-3xl bg-[#111311] dark:bg-[#151815] text-white p-5 shadow-lg border border-white/10 flex items-center gap-4">
          <ArtworkThumb
            src={currentSong.artworkDataUrl}
            title={currentSong.title}
            sizeClass="h-16 w-16"
            roundedClass="rounded-2xl"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-accent-300">Currently Loaded</p>
            <h2 className="text-base sm:text-lg font-extrabold truncate">{currentSong.title}</h2>
            <p className="text-xs sm:text-sm text-white/70 truncate">{currentSong.artist}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="h-11 w-11 rounded-full bg-accent-300 text-[#111311] flex items-center justify-center active:scale-95 transition"
            >
              {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => setIsNowPlayingOpen(true)}
              aria-label="Open full-screen Now Playing"
              className="h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center active:scale-95 transition"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter Tabs */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[#8E948C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search songs, artists, or albums..."
            className="w-full min-h-[48px] rounded-2xl bg-white dark:bg-[#151815] pl-11 pr-4 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] shadow-sm border border-black/[0.04] dark:border-white/[0.06] focus:border-accent-400 focus:outline-none transition"
          />
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#EFECE6] dark:bg-[#1E221D]">
          {(
            [
              { id: 'library', label: 'Library' },
              { id: 'recent', label: 'Recently Played' },
              { id: 'favourites', label: 'Favourites' },
            ] as { id: MusicTab; label: string }[]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[38px] px-4 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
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
      </div>

      {/* Song List / Empty States */}
      {songs.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-10 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
          <div className="mx-auto h-16 w-16 rounded-3xl bg-accent-100 dark:bg-accent-900 flex items-center justify-center text-accent-700 dark:text-accent-300">
            <Music2 className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Your Offline Library is Empty
          </h2>
          <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-sm mx-auto">
            Select any music or audio file (MP3, M4A, MP4, WAV, AAC, OGG, OPUS, FLAC, WEBM) from your device. Songs are saved locally and play completely offline.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-5 min-h-[48px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition"
          >
            <Upload className="h-4 w-4" />
            <span>Select Audio Files</span>
          </button>
        </div>
      ) : filteredSongs.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
          <p className="text-sm font-semibold text-[#111311] dark:text-[#F4F6F3]">
            No matching songs in this view
          </p>
          <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
            {tab === 'favourites'
              ? 'Tap the heart icon on any track to add it to Favourites.'
              : tab === 'recent'
                ? 'Play a track from your library to see it in Recently Played.'
                : 'Try a different search keyword.'}
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden">
          {filteredSongs.map((song) => {
            const isActive = currentSong?.id === song.id;
            return (
              <div
                key={song.id}
                className={`p-3.5 sm:px-5 flex items-center gap-3.5 transition ${
                  isActive ? 'bg-accent-100/60 dark:bg-accent-900/55' : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      setIsNowPlayingOpen(true);
                    } else {
                      playSong(song.id, true);
                    }
                  }}
                  className="min-w-0 flex-1 flex items-center gap-3.5 text-left"
                >
                  <ArtworkThumb src={song.artworkDataUrl} title={song.title} sizeClass="h-12 w-12" />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-bold truncate ${
                        isActive
                          ? 'text-accent-700 dark:text-accent-300'
                          : 'text-[#111311] dark:text-[#F4F6F3]'
                      }`}
                    >
                      {song.title}
                    </p>
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                      {song.artist} · <span className="font-mono-tabular">{formatDuration(song.duration)}</span> · {formatBytes(song.size)}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(song.id)}
                    aria-label={song.isFavorite ? 'Remove favourite' : 'Mark favourite'}
                    className={`min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center transition ${
                      song.isFavorite
                        ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40'
                        : 'text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${song.isFavorite ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => (isActive ? togglePlayPause() : playSong(song.id))}
                    aria-label={isActive && isPlaying ? 'Pause' : 'Play'}
                    className={`min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center transition ${
                      isActive && isPlaying
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]'
                    }`}
                  >
                    {isActive && isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPendingDelete(song)}
                    aria-label={`Delete ${song.title}`}
                    className="min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center text-[#646A63] dark:text-[#9BA399] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        title="Remove Song?"
        description={
          pendingDelete
            ? `"${pendingDelete.title}" will be removed from your offline library.`
            : ''
        }
        confirmLabel="Remove"
        onConfirm={async () => {
          if (pendingDelete) {
            await deleteSong(pendingDelete.id);
            setPendingDelete(null);
          }
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
};
