import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckSquare,
  Download,
  Image as ImageIcon,
  Play,
  Plus,
  Search,
  Square,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { VaultFileMeta, VaultTheme } from '../../types/vault';
import { formatBytes, formatDuration } from '../../utils/formatters';
import { VAULT_THEME_STYLES } from './vaultTheme';

interface VaultMediaGridViewProps {
  mode: 'photos' | 'videos';
  vaultTheme: VaultTheme;
  items: VaultFileMeta[];
  thumbUrls: Record<string, string>;
  importing: boolean;
  onImport: (files: File[]) => void;
  onOpenItem: (item: VaultFileMeta) => void;
  onRestoreBulk: (ids: string[]) => Promise<void>;
  onDeleteBulk: (ids: string[]) => Promise<void>;
}

export const VaultMediaGridView: React.FC<VaultMediaGridViewProps> = ({
  mode,
  vaultTheme,
  items,
  thumbUrls,
  importing,
  onImport,
  onOpenItem,
  onRestoreBulk,
  onDeleteBulk,
}) => {
  const theme = VAULT_THEME_STYLES[vaultTheme];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState('');
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [busyAction, setBusyAction] = useState(false);

  const isPhotos = mode === 'photos';
  const acceptStr = isPhotos
    ? '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp,image/*'
    : 'video/mp4,video/webm,video/quicktime,video/*';

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.name.toLowerCase().includes(q));
  }, [items, search]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === filtered.length && filtered.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((i) => i.id)));
    }
  };

  const handleBulkRestore = async () => {
    if (selectedIds.size === 0 || busyAction) return;
    setBusyAction(true);
    try {
      await onRestoreBulk(Array.from(selectedIds));
      setSelectedIds(new Set());
      setSelectMode(false);
    } finally {
      setBusyAction(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedIds.size === 0) return;
    setBusyAction(true);
    try {
      await onDeleteBulk(Array.from(selectedIds));
      setSelectedIds(new Set());
      setSelectMode(false);
      setConfirmDeleteOpen(false);
    } finally {
      setBusyAction(false);
    }
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptStr}
        multiple
        className="hidden"
        onChange={(e) => {
          const list = e.target.files ? Array.from(e.target.files) : [];
          e.target.value = '';
          if (list.length > 0) onImport(list);
        }}
      />

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${isPhotos ? 'photos' : 'videos'} by filename...`}
            className={`w-full min-h-[44px] rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} pl-10 pr-9 text-sm text-white placeholder:text-slate-400 ${theme.ringAccent} focus:outline-none focus:ring-2`}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectMode((v) => !v);
                setSelectedIds(new Set());
              }}
              className={`min-h-[44px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 border ${
                selectMode
                  ? 'bg-[#7C3AED]/25 border-[#7C3AED] text-white'
                  : `${theme.cardBg} ${theme.borderSubtle} text-slate-200`
              }`}
            >
              {selectMode ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4" />}
              <span>{selectMode ? 'Cancel' : 'Select'}</span>
            </button>
          )}

          <button
            type="button"
            disabled={importing}
            onClick={() => fileInputRef.current?.click()}
            className={`min-h-[44px] px-4 rounded-2xl ${theme.accentBg} text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md disabled:opacity-60`}
          >
            <Plus className="h-4 w-4" />
            <span>{importing ? 'Encrypting...' : isPhotos ? 'Import Image' : 'Import Videos'}</span>
          </button>
        </div>
      </div>

      {/* Multi-select Bulk Actions Bar */}
      {selectMode && filtered.length > 0 && (
        <div
          className={`rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} px-4 py-3 flex flex-wrap items-center justify-between gap-2`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSelectAll}
              className="text-xs font-bold text-[#A78BFA] hover:underline"
            >
              {selectedIds.size === filtered.length ? 'Deselect All' : 'Select All'}
            </button>
            <span className="text-xs font-mono-tabular text-slate-300">
              {selectedIds.size} selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={selectedIds.size === 0 || busyAction}
              onClick={handleBulkRestore}
              className="min-h-[38px] px-3.5 rounded-xl bg-blue-500/20 text-blue-300 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Restore</span>
            </button>
            <button
              type="button"
              disabled={selectedIds.size === 0 || busyAction}
              onClick={() => setConfirmDeleteOpen(true)}
              className="min-h-[38px] px-3.5 rounded-xl bg-rose-500/20 text-rose-300 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}

      {/* Grid or Empty (Not Found) */}
      {filtered.length === 0 ? (
        <section
          className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-8 text-center space-y-3`}
        >
          <div className="mx-auto h-14 w-14 rounded-2xl bg-white/[0.06] flex items-center justify-center text-[#A78BFA]">
            {isPhotos ? <ImageIcon className="h-7 w-7" /> : <Video className="h-7 w-7" />}
          </div>
          <h3 className="text-base font-extrabold text-white">
            {search
              ? `${isPhotos ? 'No Photos Found' : 'No Videos Found'} matching "${search}"`
              : isPhotos
                ? 'Not Found — No Images in Gallery'
                : 'Not Found — No Videos in Vault'}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            {isPhotos
              ? 'No private images are saved yet. Tap Import Image to add photos from your phone—encrypted and saved offline on this device.'
              : 'No private videos are saved yet. Import MP4, WebM, or MOV videos for encrypted offline playback.'}
          </p>
          {!search && (
            <button
              type="button"
              disabled={importing}
              onClick={() => fileInputRef.current?.click()}
              className={`min-h-[46px] px-5 rounded-2xl ${theme.accentBg} text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg disabled:opacity-60`}
            >
              <Plus className="h-4 w-4" />
              <span>{importing ? 'Encrypting...' : isPhotos ? 'Import Image' : 'Import Videos'}</span>
            </button>
          )}
        </section>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item) => {
            const thumb = thumbUrls[item.id];
            const isSelected = selectedIds.has(item.id);

            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (selectMode) toggleSelect(item.id);
                  else onOpenItem(item);
                }}
                onContextMenu={(e) => e.preventDefault()}
                className={`group relative aspect-square rounded-2xl overflow-hidden ${theme.cardMutedBg} border text-left transition ${
                  isSelected
                    ? 'border-[#A78BFA] ring-2 ring-[#7C3AED]'
                    : `${theme.borderSubtle} hover:border-[#7C3AED]/60`
                }`}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={item.name}
                    draggable={false}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-3 text-slate-400">
                    {isPhotos ? <ImageIcon className="h-8 w-8" /> : <Video className="h-8 w-8" />}
                    <span className="mt-2 text-[11px] font-semibold truncate w-full text-center">
                      {item.name}
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5">
                  <p className="text-[11px] font-bold text-white truncate">{item.name}</p>
                  <p className="text-[10px] font-mono-tabular text-slate-300">
                    {formatBytes(item.size)}
                    {!isPhotos && item.duration ? ` · ${formatDuration(item.duration)}` : ''}
                  </p>
                </div>

                {!isPhotos && !selectMode && (
                  <span className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </span>
                )}

                {selectMode && (
                  <span
                    className={`absolute top-2.5 right-2.5 h-6 w-6 rounded-full border flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                        : 'bg-black/50 border-white/60'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={confirmDeleteOpen}
        title={`Permanently delete ${selectedIds.size} ${selectedIds.size === 1 ? 'item' : 'items'}?`}
        description="Encrypted copies inside Private Vault will be permanently wiped and cannot be recovered."
        confirmLabel="Delete Permanently"
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  );
};
