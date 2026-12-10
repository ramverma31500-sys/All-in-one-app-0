import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckSquare,
  Download,
  Edit3,
  FileArchive,
  FileText,
  Folder,
  FolderInput,
  FolderPlus,
  Plus,
  Search,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { VaultFileMeta, VaultFolder, VaultTheme } from '../../types/vault';
import { formatBytes } from '../../utils/formatters';
import { VAULT_THEME_STYLES } from './vaultTheme';

interface VaultFilesViewProps {
  category: 'documents' | 'other';
  vaultTheme: VaultTheme;
  items: VaultFileMeta[];
  folders: VaultFolder[];
  importing: boolean;
  onImport: (files: File[], folderId: string | null) => void;
  onOpenItem: (item: VaultFileMeta) => void;
  onRenameFile: (fileId: string, newName: string) => Promise<void>;
  onMoveFiles: (fileIds: string[], targetFolderId: string | null) => Promise<void>;
  onCreateFolder: (category: 'documents' | 'other', name: string) => Promise<void>;
  onDeleteFolder: (folderId: string) => Promise<void>;
  onRestoreBulk: (ids: string[]) => Promise<void>;
  onDeleteBulk: (ids: string[]) => Promise<void>;
}

export const VaultFilesView: React.FC<VaultFilesViewProps> = ({
  category,
  vaultTheme,
  items,
  folders,
  importing,
  onImport,
  onOpenItem,
  onRenameFile,
  onMoveFiles,
  onCreateFolder,
  onDeleteFolder,
  onRestoreBulk,
  onDeleteBulk,
}) => {
  const theme = VAULT_THEME_STYLES[vaultTheme];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState('');
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState<VaultFolder | null>(null);

  // Modals for folder create, rename file, move file(s)
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [renameTarget, setRenameTarget] = useState<VaultFileMeta | null>(null);
  const [renameInput, setRenameInput] = useState('');
  const [moveTargets, setMoveTargets] = useState<string[] | null>(null);

  const categoryFolders = useMemo(
    () => folders.filter((f) => f.category === category),
    [folders, category]
  );

  const activeFolder = useMemo(
    () => categoryFolders.find((f) => f.id === activeFolderId) || null,
    [categoryFolders, activeFolderId]
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (q) return item.name.toLowerCase().includes(q);
      return (item.folderId ?? null) === activeFolderId;
    });
  }, [items, search, activeFolderId]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === visibleItems.length && visibleItems.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(visibleItems.map((i) => i.id)));
    }
  };

  const acceptStr =
    category === 'documents'
      ? '.pdf,.doc,.docx,.txt,.md,.csv,.rtf,.xls,.xlsx,.ppt,.pptx,.zip,application/pdf,text/*'
      : '*/*';

  const getFileTypeLabel = (file: VaultFileMeta) => {
    const ext = file.name.split('.').pop()?.toUpperCase();
    return ext && ext.length <= 6 ? ext : file.mimeType || 'FILE';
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
          if (list.length > 0) onImport(list, activeFolderId);
        }}
      />

      {/* Search & Primary Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${category === 'documents' ? 'documents' : 'files'}...`}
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

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setNewFolderName('');
              setNewFolderOpen(true);
            }}
            className={`min-h-[44px] px-3.5 rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 hover:border-[#7C3AED]/60`}
          >
            <FolderPlus className="h-4 w-4 text-[#A78BFA]" />
            <span>New Folder</span>
          </button>

          {visibleItems.length > 0 && (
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
            <span>{importing ? 'Encrypting...' : 'Import'}</span>
          </button>
        </div>
      </div>

      {/* Folder Breadcrumbs / Tabs */}
      {!search.trim() && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => {
              setActiveFolderId(null);
              setSelectedIds(new Set());
            }}
            className={`min-h-[40px] px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition ${
              activeFolderId === null
                ? `${theme.accentBg} text-white`
                : `${theme.cardBg} border ${theme.borderSubtle} text-slate-300`
            }`}
          >
            <Folder className="h-3.5 w-3.5" />
            <span>Root ({items.filter((i) => !i.folderId).length})</span>
          </button>

          {categoryFolders.map((folder) => {
            const count = items.filter((i) => i.folderId === folder.id).length;
            const active = activeFolderId === folder.id;
            return (
              <div key={folder.id} className="inline-flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFolderId(folder.id);
                    setSelectedIds(new Set());
                  }}
                  className={`min-h-[40px] px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition ${
                    active
                      ? `${theme.accentBg} text-white`
                      : `${theme.cardBg} border ${theme.borderSubtle} text-slate-300`
                  }`}
                >
                  <Folder className="h-3.5 w-3.5" />
                  <span>
                    {folder.name} ({count})
                  </span>
                </button>
                {active && (
                  <button
                    type="button"
                    onClick={() => setFolderToDelete(folder)}
                    aria-label={`Delete folder ${folder.name}`}
                    className="h-9 w-9 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center hover:bg-rose-500/25"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Multi-Select Action Bar */}
      {selectMode && visibleItems.length > 0 && (
        <div
          className={`rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} px-4 py-3 flex flex-wrap items-center justify-between gap-2`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSelectAll}
              className="text-xs font-bold text-[#A78BFA] hover:underline"
            >
              {selectedIds.size === visibleItems.length ? 'Deselect All' : 'Select All'}
            </button>
            <span className="text-xs font-mono-tabular text-slate-300">
              {selectedIds.size} selected
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={selectedIds.size === 0}
              onClick={() => setMoveTargets(Array.from(selectedIds))}
              className="min-h-[38px] px-3 rounded-xl bg-white/[0.08] text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <FolderInput className="h-3.5 w-3.5" />
              <span>Move</span>
            </button>
            <button
              type="button"
              disabled={selectedIds.size === 0}
              onClick={async () => {
                await onRestoreBulk(Array.from(selectedIds));
                setSelectedIds(new Set());
                setSelectMode(false);
              }}
              className="min-h-[38px] px-3 rounded-xl bg-blue-500/20 text-blue-300 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Restore</span>
            </button>
            <button
              type="button"
              disabled={selectedIds.size === 0}
              onClick={() => setConfirmDeleteOpen(true)}
              className="min-h-[38px] px-3 rounded-xl bg-rose-500/20 text-rose-300 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}

      {/* Files List */}
      {visibleItems.length === 0 ? (
        <section
          className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-8 text-center space-y-3`}
        >
          <div className="mx-auto h-14 w-14 rounded-2xl bg-white/[0.06] flex items-center justify-center text-[#A78BFA]">
            {category === 'documents' ? (
              <FileText className="h-7 w-7" />
            ) : (
              <FileArchive className="h-7 w-7" />
            )}
          </div>
          <h3 className="text-base font-extrabold text-white">
            {search
              ? `No files matched "${search}"`
              : activeFolder
                ? `Folder "${activeFolder.name}" Is Empty`
                : `No Encrypted ${category === 'documents' ? 'Documents' : 'Files'} Yet`}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {category === 'documents'
              ? 'Import PDF, DOC, DOCX, TXT, CSV, or ZIP files and organize them inside encrypted Vault folders.'
              : 'Store any other private archives, backups, or files securely encrypted offline.'}
          </p>
        </section>
      ) : (
        <section
          className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} divide-y divide-white/[0.06] overflow-hidden`}
        >
          {visibleItems.map((item) => {
            const isSelected = selectedIds.has(item.id);
            const typeLabel = getFileTypeLabel(item);
            return (
              <div
                key={item.id}
                className="px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (selectMode) toggleSelect(item.id);
                    else onOpenItem(item);
                  }}
                  className="flex items-center gap-3 min-w-0 flex-1 text-left"
                >
                  {selectMode && (
                    <span
                      className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                          : 'border-white/40'
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  )}

                  <div className="h-11 w-11 rounded-2xl bg-white/[0.07] text-[#A78BFA] flex items-center justify-center shrink-0">
                    {category === 'documents' ? (
                      <FileText className="h-5 w-5" />
                    ) : (
                      <FileArchive className="h-5 w-5" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{item.name}</p>
                    <p className="text-xs text-slate-400 font-mono-tabular truncate">
                      {typeLabel} · {formatBytes(item.size)}
                    </p>
                  </div>
                </button>

                {!selectMode && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setRenameTarget(item);
                        setRenameInput(item.name);
                      }}
                      aria-label={`Rename ${item.name}`}
                      title="Rename"
                      className="h-9 w-9 rounded-xl hover:bg-white/10 text-slate-300 flex items-center justify-center"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMoveTargets([item.id])}
                      aria-label={`Move ${item.name} to folder`}
                      title="Move to folder"
                      className="h-9 w-9 rounded-xl hover:bg-white/10 text-slate-300 flex items-center justify-center"
                    >
                      <FolderInput className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRestoreBulk([item.id])}
                      aria-label={`Restore ${item.name}`}
                      title="Restore"
                      className="h-9 w-9 rounded-xl hover:bg-white/10 text-[#60A5FA] flex items-center justify-center"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIds(new Set([item.id]));
                        setConfirmDeleteOpen(true);
                      }}
                      aria-label={`Delete ${item.name}`}
                      title="Delete permanently"
                      className="h-9 w-9 rounded-xl hover:bg-rose-500/15 text-rose-400 flex items-center justify-center"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* New Folder Modal */}
      <AnimatePresence>
        {newFolderOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setNewFolderOpen(false)}
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newFolderName.trim()) return;
                await onCreateFolder(category, newFolderName);
                setNewFolderOpen(false);
              }}
              className="w-full max-w-sm rounded-3xl bg-[#121122] border border-white/10 p-6 text-white space-y-4"
            >
              <h3 className="text-base font-extrabold">Create Secure Folder</h3>
              <input
                type="text"
                autoFocus
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Folder name (e.g. IDs, Tax, Contracts)"
                className="w-full min-h-[44px] rounded-2xl bg-white/[0.07] border border-white/10 px-3.5 text-sm text-white focus:border-[#7C3AED] focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setNewFolderOpen(false)}
                  className="flex-1 min-h-[42px] rounded-2xl bg-white/[0.08] text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 min-h-[42px] rounded-2xl ${theme.accentBg} text-xs font-bold`}
                >
                  Create Folder
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rename Modal */}
      <AnimatePresence>
        {renameTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setRenameTarget(null)}
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={async (e) => {
                e.preventDefault();
                if (!renameInput.trim()) return;
                await onRenameFile(renameTarget.id, renameInput);
                setRenameTarget(null);
              }}
              className="w-full max-w-sm rounded-3xl bg-[#121122] border border-white/10 p-6 text-white space-y-4"
            >
              <h3 className="text-base font-extrabold">Rename File</h3>
              <input
                type="text"
                autoFocus
                value={renameInput}
                onChange={(e) => setRenameInput(e.target.value)}
                className="w-full min-h-[44px] rounded-2xl bg-white/[0.07] border border-white/10 px-3.5 text-sm text-white focus:border-[#7C3AED] focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRenameTarget(null)}
                  className="flex-1 min-h-[42px] rounded-2xl bg-white/[0.08] text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 min-h-[42px] rounded-2xl ${theme.accentBg} text-xs font-bold`}
                >
                  Save Name
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Move to Folder Modal */}
      <AnimatePresence>
        {moveTargets && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setMoveTargets(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-[#121122] border border-white/10 p-6 text-white space-y-4"
            >
              <h3 className="text-base font-extrabold">Move to Folder</h3>
              <div className="space-y-2 max-h-60 overflow-auto">
                <button
                  type="button"
                  onClick={async () => {
                    await onMoveFiles(moveTargets, null);
                    setMoveTargets(null);
                    setSelectedIds(new Set());
                    setSelectMode(false);
                  }}
                  className="w-full min-h-[44px] px-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] text-left text-xs font-bold flex items-center gap-2.5"
                >
                  <Folder className="h-4 w-4 text-[#A78BFA]" />
                  <span>Root Directory</span>
                </button>
                {categoryFolders.map((folder) => (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={async () => {
                      await onMoveFiles(moveTargets, folder.id);
                      setMoveTargets(null);
                      setSelectedIds(new Set());
                      setSelectMode(false);
                    }}
                    className="w-full min-h-[44px] px-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] text-left text-xs font-bold flex items-center gap-2.5"
                  >
                    <Folder className="h-4 w-4 text-[#60A5FA]" />
                    <span>{folder.name}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMoveTargets(null)}
                className="w-full min-h-[42px] rounded-2xl bg-white/[0.08] text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Permanent Delete Files */}
      <ConfirmDialog
        open={confirmDeleteOpen}
        title={`Permanently delete ${selectedIds.size} ${selectedIds.size === 1 ? 'file' : 'files'}?`}
        description="This permanently erases the encrypted file payload from Vault storage."
        confirmLabel="Delete Permanently"
        destructive
        onConfirm={async () => {
          await onDeleteBulk(Array.from(selectedIds));
          setSelectedIds(new Set());
          setSelectMode(false);
          setConfirmDeleteOpen(false);
        }}
        onCancel={() => setConfirmDeleteOpen(false)}
      />

      {/* Confirm Delete Folder */}
      <ConfirmDialog
        open={Boolean(folderToDelete)}
        title={`Delete folder "${folderToDelete?.name}"?`}
        description="Files inside this folder will be safely moved back to the Root directory (no files are deleted)."
        confirmLabel="Delete Folder"
        destructive
        onConfirm={async () => {
          if (!folderToDelete) return;
          await onDeleteFolder(folderToDelete.id);
          if (activeFolderId === folderToDelete.id) setActiveFolderId(null);
          setFolderToDelete(null);
        }}
        onCancel={() => setFolderToDelete(null)}
      />
    </div>
  );
};
