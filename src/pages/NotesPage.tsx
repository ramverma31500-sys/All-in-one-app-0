import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpDown,
  Check,
  FileText,
  Heart,
  Pin,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { NoteColor, NoteRecord } from '../types/app';
import { formatNoteDateTime } from '../utils/formatters';

interface NotesPageProps {
  notes: NoteRecord[];
  initialSelectedNoteId: string | null;
  onClearInitialSelection: () => void;
  onSaveNote: (note: NoteRecord) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<void>;
}

type NoteFilter = 'all' | 'pinned' | 'favourites';
type SortOrder = 'newest' | 'oldest';

const COLOR_STYLES: Record<
  NoteColor,
  { label: string; cardBg: string; swatch: string }
> = {
  default: {
    label: 'Clean White',
    cardBg: 'bg-white dark:bg-[#151815]',
    swatch: 'bg-[#F4F5F2] border-black/15',
  },
  lime: {
    label: 'Fresh Lime',
    cardBg: 'bg-accent-100 dark:bg-accent-900',
    swatch: 'bg-accent-300 border-accent-600/30',
  },
  sky: {
    label: 'Sky Mist',
    cardBg: 'bg-sky-50 dark:bg-sky-950/45',
    swatch: 'bg-sky-200 border-sky-400/40',
  },
  amber: {
    label: 'Warm Sand',
    cardBg: 'bg-amber-50 dark:bg-amber-950/45',
    swatch: 'bg-amber-200 border-amber-400/40',
  },
  rose: {
    label: 'Soft Rose',
    cardBg: 'bg-rose-50 dark:bg-rose-950/45',
    swatch: 'bg-rose-200 border-rose-400/40',
  },
  lavender: {
    label: 'Lavender',
    cardBg: 'bg-violet-50 dark:bg-violet-950/45',
    swatch: 'bg-violet-200 border-violet-400/40',
  },
};

export const NotesPage: React.FC<NotesPageProps> = ({
  notes,
  initialSelectedNoteId,
  onClearInitialSelection,
  onSaveNote,
  onDeleteNote,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<NoteFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [editingNote, setEditingNote] = useState<NoteRecord | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const saveTimerRef = useRef<number | null>(null);
  const pendingDirtyNoteRef = useRef<NoteRecord | null>(null);
  const onSaveNoteRef = useRef(onSaveNote);
  onSaveNoteRef.current = onSaveNote;

  const createNewNote = () => {
    const now = Date.now();
    const fresh: NoteRecord = {
      id: `note_${now}_${Math.random().toString(36).slice(2, 7)}`,
      title: '',
      content: '',
      color: 'lime',
      isPinned: false,
      isFavorite: false,
      createdAt: now,
      updatedAt: now,
    };
    setEditingNote(fresh);
    setSaveState('idle');
  };

  useEffect(() => {
    if (initialSelectedNoteId) {
      const target = notes.find((n) => n.id === initialSelectedNoteId);
      if (target) {
        setEditingNote(target);
      }
      onClearInitialSelection();
    }
  }, [initialSelectedNoteId, notes, onClearInitialSelection]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      const pending = pendingDirtyNoteRef.current;
      if (pending && (pending.title.trim() || pending.content.trim())) {
        pendingDirtyNoteRef.current = null;
        void onSaveNoteRef.current({ ...pending, updatedAt: Date.now() });
      }
    };
  }, []);

  const scheduleAutoSave = (updated: NoteRecord) => {
    setEditingNote(updated);
    setSaveState('saving');
    pendingDirtyNoteRef.current = updated;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(async () => {
      saveTimerRef.current = null;
      if (updated.title.trim() || updated.content.trim()) {
        pendingDirtyNoteRef.current = null;
        await onSaveNoteRef.current({ ...updated, updatedAt: Date.now() });
        setSaveState('saved');
      } else {
        pendingDirtyNoteRef.current = null;
        setSaveState('idle');
      }
    }, 280);
  };

  const handleCloseEditor = async () => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    pendingDirtyNoteRef.current = null;
    if (editingNote && (editingNote.title.trim() || editingNote.content.trim())) {
      await onSaveNote({ ...editingNote, updatedAt: Date.now() });
    }
    setEditingNote(null);
    setSaveState('idle');
  };

  useRegisterBackHandler(Boolean(editingNote), () => {
    void handleCloseEditor();
  });
  useRegisterBackHandler(Boolean(confirmDeleteId), () => setConfirmDeleteId(null));

  const filteredNotes = useMemo(() => {
    let list = [...notes];
    if (filter === 'pinned') list = list.filter((n) => n.isPinned);
    if (filter === 'favourites') list = list.filter((n) => n.isFavorite);

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return sortOrder === 'newest' ? b.updatedAt - a.updatedAt : a.updatedAt - b.updatedAt;
    });

    return list;
  }, [notes, filter, search, sortOrder]);

  if (editingNote) {
    const colorCfg = COLOR_STYLES[editingNote.color];
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {/* Editor Top Bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCloseEditor}
            className="min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm inline-flex items-center gap-2 shadow-sm border border-black/5 dark:border-white/10 active:scale-95 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#646A63] dark:text-[#9BA399] px-2">
              {saveState === 'saving'
                ? 'Saving...'
                : saveState === 'saved'
                  ? 'Saved offline'
                  : 'Auto-save'}
            </span>

            <button
              type="button"
              onClick={() =>
                scheduleAutoSave({ ...editingNote, isPinned: !editingNote.isPinned })
              }
              aria-label={editingNote.isPinned ? 'Unpin note' : 'Pin note'}
              className={`h-11 w-11 rounded-full flex items-center justify-center border transition ${
                editingNote.isPinned
                  ? 'bg-accent-300 border-accent-400 text-[#111311]'
                  : 'bg-white dark:bg-[#151815] border-black/5 dark:border-white/10 text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              <Pin className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                scheduleAutoSave({ ...editingNote, isFavorite: !editingNote.isFavorite })
              }
              aria-label={editingNote.isFavorite ? 'Remove favourite' : 'Mark favourite'}
              className={`h-11 w-11 rounded-full flex items-center justify-center border transition ${
                editingNote.isFavorite
                  ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-900 text-rose-500'
                  : 'bg-white dark:bg-[#151815] border-black/5 dark:border-white/10 text-[#646A63] dark:text-[#9BA399]'
              }`}
            >
              <Heart className={`h-4 w-4 ${editingNote.isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setConfirmDeleteId(editingNote.id)}
              aria-label="Delete note"
              className="h-11 w-11 rounded-full bg-white dark:bg-[#151815] border border-black/5 dark:border-white/10 text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-950/40 transition"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Editor Canvas */}
        <div
          className={`rounded-3xl p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.06] dark:border-white/[0.08] ${colorCfg.cardBg}`}
        >
          <p className="text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
            {formatNoteDateTime(editingNote.updatedAt)}
          </p>

          <input
            type="text"
            value={editingNote.title}
            onChange={(e) =>
              scheduleAutoSave({ ...editingNote, title: e.target.value })
            }
            placeholder="Note title..."
            className="mt-3 w-full bg-transparent text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] focus:outline-none"
          />

          <textarea
            value={editingNote.content}
            onChange={(e) =>
              scheduleAutoSave({ ...editingNote, content: e.target.value })
            }
            placeholder="Write your thoughts, checklists, or reminders here..."
            rows={11}
            className="mt-4 w-full resize-none bg-transparent text-base leading-relaxed text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] focus:outline-none"
          />

          {/* Colour Swatches & Done */}
          <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {(Object.keys(COLOR_STYLES) as NoteColor[]).map((colorKey) => {
                const selected = editingNote.color === colorKey;
                return (
                  <button
                    key={colorKey}
                    type="button"
                    aria-label={`Color ${COLOR_STYLES[colorKey].label}`}
                    onClick={() => scheduleAutoSave({ ...editingNote, color: colorKey })}
                    className={`h-8 w-8 rounded-full border flex items-center justify-center transition ${
                      COLOR_STYLES[colorKey].swatch
                    } ${selected ? 'ring-2 ring-[#111311] dark:ring-white scale-110' : ''}`}
                  >
                    {selected && <Check className="h-3.5 w-3.5 text-[#111311]" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCloseEditor}
              className="min-h-[44px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm hover:opacity-90 active:scale-[0.98] transition"
            >
              Done
            </button>
          </div>
        </div>

        <ConfirmDialog
          open={confirmDeleteId !== null}
          title="Delete Note?"
          description="This note will be permanently deleted from your device."
          confirmLabel="Delete"
          onConfirm={async () => {
            if (confirmDeleteId) {
              if (saveTimerRef.current) {
                window.clearTimeout(saveTimerRef.current);
                saveTimerRef.current = null;
              }
              pendingDirtyNoteRef.current = null;
              await onDeleteNote(confirmDeleteId);
              setConfirmDeleteId(null);
              setEditingNote(null);
            }
          }}
          onCancel={() => setConfirmDeleteId(null)}
        />
      </motion.div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          {notes.length} offline {notes.length === 1 ? 'note' : 'notes'} saved locally
        </p>

        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={createNewNote}
          className="min-h-[44px] px-5 rounded-full bg-accent-300 hover:bg-accent-400 text-[#111311] font-bold text-sm inline-flex items-center gap-2 shadow-sm transition whitespace-nowrap"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>New Note</span>
        </motion.button>
      </div>

      {/* Search + Sort + Filters */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#8E948C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full min-h-[48px] rounded-2xl bg-white dark:bg-[#151815] pl-11 pr-4 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] shadow-sm border border-black/[0.04] dark:border-white/[0.06] focus:border-accent-400 focus:outline-none transition"
            />
          </div>

          <button
            type="button"
            onClick={() => setSortOrder((o) => (o === 'newest' ? 'oldest' : 'newest'))}
            className="min-h-[48px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.04] dark:border-white/[0.06] shadow-sm text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <ArrowUpDown className="h-4 w-4 text-accent-600 dark:text-accent-300" />
            <span>{sortOrder === 'newest' ? 'Newest' : 'Oldest'}</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#EFECE6] dark:bg-[#1E221D]">
          {(
            [
              { id: 'all', label: 'All Notes' },
              { id: 'pinned', label: 'Pinned' },
              { id: 'favourites', label: 'Favourites' },
            ] as { id: NoteFilter; label: string }[]
          ).map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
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

      {/* Notes Grid */}
      {notes.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-10 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
          <div className="mx-auto h-16 w-16 rounded-3xl bg-accent-100 dark:bg-accent-900 flex items-center justify-center text-accent-700 dark:text-accent-300">
            <FileText className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Create Your First Note
          </h2>
          <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-sm mx-auto">
            Capture ideas, lists, and reminders offline. Everything saves automatically to your device.
          </p>
          <button
            type="button"
            onClick={createNewNote}
            className="mt-5 min-h-[48px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition"
          >
            <Plus className="h-4 w-4" />
            <span>Create Note</span>
          </button>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm">
          <p className="text-sm font-semibold text-[#111311] dark:text-[#F4F6F3]">
            No notes match your current filter
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <AnimatePresence>
            {filteredNotes.map((note) => {
              const colorCfg = COLOR_STYLES[note.color] || COLOR_STYLES.default;
              return (
                <motion.div
                  key={note.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className={`rounded-3xl p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.05] dark:border-white/[0.08] flex flex-col justify-between ${colorCfg.cardBg}`}
                >
                  <button
                    type="button"
                    onClick={() => setEditingNote(note)}
                    className="text-left flex-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] line-clamp-1">
                        {note.title || 'Untitled Note'}
                      </h3>
                      <div className="flex items-center gap-1 shrink-0 text-accent-700 dark:text-accent-300">
                        {note.isPinned && <Pin className="h-3.5 w-3.5 fill-current" />}
                        {note.isFavorite && <Heart className="h-3.5 w-3.5 fill-current text-rose-500" />}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-[#4B514A] dark:text-[#B8BFB6] line-clamp-3 whitespace-pre-line">
                      {note.content || 'Empty note'}
                    </p>
                  </button>

                  <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#646A63] dark:text-[#9BA399]">
                      {formatNoteDateTime(note.updatedAt)}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSaveNote({ ...note, isPinned: !note.isPinned })}
                        aria-label={note.isPinned ? 'Unpin' : 'Pin'}
                        className="h-8 w-8 rounded-full flex items-center justify-center text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        <Pin className={`h-3.5 w-3.5 ${note.isPinned ? 'text-accent-700 dark:text-accent-300 fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(note.id)}
                        aria-label="Delete note"
                        className="h-8 w-8 rounded-full flex items-center justify-center text-[#646A63] dark:text-[#9BA399] hover:text-red-600 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Delete Note?"
        description="This note will be permanently deleted from your device."
        confirmLabel="Delete"
        onConfirm={async () => {
          if (confirmDeleteId) {
            await onDeleteNote(confirmDeleteId);
            setConfirmDeleteId(null);
          }
        }}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
};
