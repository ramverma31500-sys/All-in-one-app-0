import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  FileText,
  HardDrive,
  Heart,
  Music2,
  Square,
  Trash2,
} from 'lucide-react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { useAudioPlayer } from '../../contexts/AudioPlayerContext';
import { dbService } from '../../services/db';
import { NoteRecord } from '../../types/app';
import { formatBytes } from '../../utils/formatters';

interface StorageDataPageProps {
  notes: NoteRecord[];
  onDeleteNotesBatch: (noteIds: string[]) => Promise<void>;
  onClearAllAppData: () => Promise<void>;
  onBack: () => void;
}

export const StorageDataPage: React.FC<StorageDataPageProps> = ({
  notes,
  onDeleteNotesBatch,
  onClearAllAppData,
  onBack,
}) => {
  const { songs, deleteSong } = useAudioPlayer();
  const [selectedSongIds, setSelectedSongIds] = useState<Set<string>>(new Set());
  const [selectedNoteIds, setSelectedNoteIds] = useState<Set<string>>(new Set());
  const [storageEstimate, setStorageEstimate] = useState<{
    supported: boolean;
    usedBytes: number;
    quotaBytes: number;
    songsBytes: number;
  }>({ supported: false, usedBytes: 0, quotaBytes: 0, songsBytes: 0 });
  const [statusBanner, setStatusBanner] = useState('');
  const [dialogType, setDialogType] = useState<
    null | 'clear-cache' | 'delete-songs' | 'delete-notes' | 'clear-all'
  >(null);
  const bannerTimerRef = useRef<number | null>(null);

  const loadStorageInfo = async () => {
    const stats = await dbService.getStorageStats();
    const hasNativeEstimate =
      typeof navigator !== 'undefined' && !!navigator.storage?.estimate && stats.quotaBytes > 0;
    setStorageEstimate({
      supported: hasNativeEstimate,
      usedBytes: stats.usedBytes,
      quotaBytes: stats.quotaBytes,
      songsBytes: stats.songsBytes,
    });
  };

  useEffect(() => {
    loadStorageInfo();
  }, [songs.length, notes.length]);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
    };
  }, []);

  const favouriteCount = songs.filter((s) => s.isFavorite).length;

  const toggleSongSelection = (id: string) => {
    setSelectedSongIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleNoteSelection = (id: string) => {
    setSelectedNoteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleConfirm = async () => {
    const active = dialogType;
    setDialogType(null);

    if (active === 'clear-cache') {
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          const removable = keys.filter(
            (k) => !k.startsWith('workbox-precache') && k !== 'aio-my-music-audio-v1'
          );
          await Promise.all(removable.map((k) => caches.delete(k)));
        }
        setStatusBanner(
          'Temporary cache cleared. Your offline app shell, saved notes, and music remain intact.'
        );
      } catch {
        setStatusBanner('Browser cache API is unavailable in this environment.');
      }
      await loadStorageInfo();
    } else if (active === 'delete-songs') {
      const ids = Array.from(selectedSongIds);
      for (const id of ids) {
        await deleteSong(id);
      }
      setSelectedSongIds(new Set());
      setStatusBanner(`Deleted ${ids.length} selected ${ids.length === 1 ? 'song' : 'songs'}.`);
      await loadStorageInfo();
    } else if (active === 'delete-notes') {
      const ids = Array.from(selectedNoteIds);
      await onDeleteNotesBatch(ids);
      setSelectedNoteIds(new Set());
      setStatusBanner(`Deleted ${ids.length} selected ${ids.length === 1 ? 'note' : 'notes'}.`);
      await loadStorageInfo();
    } else if (active === 'clear-all') {
      await onClearAllAppData();
    }

    if (bannerTimerRef.current !== null) {
      window.clearTimeout(bannerTimerRef.current);
    }
    bannerTimerRef.current = window.setTimeout(() => {
      bannerTimerRef.current = null;
      setStatusBanner('');
    }, 4000);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Manage local notes, audio files, and browser cache
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      {statusBanner && (
        <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-3.5 text-xs sm:text-sm font-semibold text-accent-700 dark:text-accent-300">
          {statusBanner}
        </div>
      )}

      {/* Summary Counts */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
          <FileText className="h-5 w-5 text-accent-600 dark:text-accent-300" />
          <p className="mt-2 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
            {notes.length}
          </p>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Saved Notes</p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
          <Music2 className="h-5 w-5 text-accent-600 dark:text-accent-300" />
          <p className="mt-2 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
            {songs.length}
          </p>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Imported Songs</p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
          <Heart className="h-5 w-5 text-rose-500" />
          <p className="mt-2 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
            {favouriteCount}
          </p>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Favourite Songs</p>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
          <HardDrive className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <p className="mt-2 text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
            {storageEstimate.supported
              ? formatBytes(storageEstimate.usedBytes)
              : formatBytes(storageEstimate.songsBytes)}
          </p>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
            {storageEstimate.supported ? 'Estimated Browser Usage' : 'Audio File Size'}
          </p>
        </div>
      </section>

      {/* Storage Measurement Transparency */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Browser Storage Details
          </h2>
          {storageEstimate.supported ? (
            <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
              {formatBytes(storageEstimate.usedBytes)} / {formatBytes(storageEstimate.quotaBytes)}
            </span>
          ) : (
            <span className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Total browser quota unavailable
            </span>
          )}
        </div>
        <p className="text-xs leading-relaxed text-[#646A63] dark:text-[#9BA399]">
          {storageEstimate.supported
            ? 'Usage figures are browser-reported estimates via navigator.storage.estimate() and may include offline cached assets.'
            : 'This browser does not expose exact total storage estimates. Imported audio file sizes are calculated directly from stored files.'}
        </p>

        <button
          type="button"
          onClick={() => setDialogType('clear-cache')}
          className="min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:opacity-90 transition"
        >
          <Trash2 className="h-4 w-4" />
          <span>Clear Cache</span>
        </button>
      </section>

      {/* Delete Selected Music */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Imported Music ({songs.length})
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Select tracks to remove from IndexedDB
            </p>
          </div>
          {songs.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedSongIds(
                    selectedSongIds.size === songs.length
                      ? new Set()
                      : new Set(songs.map((s) => s.id))
                  )
                }
                className="min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
              >
                {selectedSongIds.size === songs.length ? 'Deselect All' : 'Select All'}
              </button>
              <button
                type="button"
                disabled={selectedSongIds.size === 0}
                onClick={() => setDialogType('delete-songs')}
                className="min-h-[36px] px-3.5 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition"
              >
                Delete Selected ({selectedSongIds.size})
              </button>
            </div>
          )}
        </div>

        {songs.length === 0 ? (
          <p className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-xs text-[#646A63] dark:text-[#9BA399]">
            No imported songs in local storage.
          </p>
        ) : (
          <div className="max-h-56 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {songs.map((song) => {
              const checked = selectedSongIds.has(song.id);
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => toggleSongSelection(song.id)}
                  className="w-full py-2.5 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {checked ? (
                      <CheckSquare className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
                    ) : (
                      <Square className="h-4 w-4 text-[#9BA399] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                        {song.title}
                      </p>
                      <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                        {song.artist}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399] shrink-0">
                    {formatBytes(song.size)}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Delete Selected Notes */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Saved Notes ({notes.length})
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Select notes to delete permanently
            </p>
          </div>
          {notes.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedNoteIds(
                    selectedNoteIds.size === notes.length
                      ? new Set()
                      : new Set(notes.map((n) => n.id))
                  )
                }
                className="min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
              >
                {selectedNoteIds.size === notes.length ? 'Deselect All' : 'Select All'}
              </button>
              <button
                type="button"
                disabled={selectedNoteIds.size === 0}
                onClick={() => setDialogType('delete-notes')}
                className="min-h-[36px] px-3.5 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition"
              >
                Delete Selected ({selectedNoteIds.size})
              </button>
            </div>
          )}
        </div>

        {notes.length === 0 ? (
          <p className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-xs text-[#646A63] dark:text-[#9BA399]">
            No saved notes in local storage.
          </p>
        ) : (
          <div className="max-h-56 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {notes.map((note) => {
              const checked = selectedNoteIds.has(note.id);
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => toggleNoteSelection(note.id)}
                  className="w-full py-2.5 flex items-center gap-3 text-left"
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
                  ) : (
                    <Square className="h-4 w-4 text-[#9BA399] shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                      {note.title || 'Untitled Note'}
                    </p>
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                      {note.content || 'Empty note'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Clear All App Data */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-red-200/60 dark:border-red-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-extrabold text-red-600 dark:text-red-400">
            Clear All App Data
          </h2>
          <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]">
            Permanently deletes all imported music, notes, activities, and profile preferences.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDialogType('clear-all')}
          className="min-h-[44px] px-5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 transition"
        >
          <Trash2 className="h-4 w-4" />
          <span>Clear All Data</span>
        </button>
      </section>

      <ConfirmDialog
        open={dialogType !== null}
        title={
          dialogType === 'clear-cache'
            ? 'Clear App Cache?'
            : dialogType === 'delete-songs'
              ? `Delete ${selectedSongIds.size} Selected Song(s)?`
              : dialogType === 'delete-notes'
                ? `Delete ${selectedNoteIds.size} Selected Note(s)?`
                : 'Clear All App Data?'
        }
        description={
          dialogType === 'clear-cache'
            ? 'Cached static files will be cleared. Your saved notes and imported songs will NOT be deleted.'
            : dialogType === 'delete-songs'
              ? 'Selected songs will be permanently removed from your offline library.'
              : dialogType === 'delete-notes'
                ? 'Selected notes will be permanently deleted from your device.'
                : 'This will permanently erase all songs, notes, profile details, and preferences.'
        }
        confirmLabel={dialogType === 'clear-cache' ? 'Clear Cache' : 'Delete'}
        destructive={dialogType !== 'clear-cache'}
        onConfirm={handleConfirm}
        onCancel={() => setDialogType(null)}
      />
    </div>
  );
};
