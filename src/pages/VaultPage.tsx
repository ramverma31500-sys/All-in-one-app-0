import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  CheckSquare,
  Download,
  FileText,
  FolderArchive,
  Home,
  Image as ImageIcon,
  Lock,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Square,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { VaultFilesView } from '../components/vault/VaultFilesView';
import { VaultHomeView } from '../components/vault/VaultHomeView';
import { VaultLockScreen } from '../components/vault/VaultLockScreen';
import { VaultPermissionGate } from '../components/vault/VaultPermissionGate';
import { FullScreenImageViewer } from '../components/vault/FullScreenImageViewer';
import {
  DocumentPreviewModal,
  ImportVerificationModal,
  VideoPlayerModal,
} from '../components/vault/VaultMediaModals';
import { VaultMediaGridView } from '../components/vault/VaultMediaGridView';
import { VaultSettingsView } from '../components/vault/VaultSettingsView';
import { VaultSetupView } from '../components/vault/VaultSetupView';
import { VAULT_THEME_STYLES } from '../components/vault/vaultTheme';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { useVault } from '../hooks/useVault';
import {
  areAllVaultPermissionsGranted,
  getVaultPermissions,
  VaultPermissionState,
} from '../services/permissions';
import {
  VaultCategory,
  VaultFileMeta,
  VaultImportOutcome,
  VaultSubView,
} from '../types/vault';
import { formatBytes } from '../utils/formatters';

interface VaultPageProps {
  userName: string;
  onExitVault: () => void;
}

const VAULT_NAV: {
  id: VaultSubView;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'photos', label: 'Gallery', Icon: ImageIcon },
  { id: 'home', label: 'Vault Home', Icon: Home },
  { id: 'videos', label: 'Videos', Icon: Video },
  { id: 'documents', label: 'Documents', Icon: FileText },
  { id: 'other', label: 'Other Files', Icon: FolderArchive },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export const VaultPage: React.FC<VaultPageProps> = ({ userName, onExitVault }) => {
  const [vaultPerms, setVaultPerms] = useState<VaultPermissionState>(() => getVaultPermissions());
  const [permsConfirmed, setPermsConfirmed] = useState(() =>
    areAllVaultPermissionsGranted(getVaultPermissions())
  );
  const vault = useVault(userName);
  const [subView, setSubView] = useState<VaultSubView>('photos');
  const [setupHoldingRecovery, setSetupHoldingRecovery] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importOutcome, setImportOutcome] = useState<VaultImportOutcome | null>(null);
  const [statusToast, setStatusToast] = useState<string | null>(null);

  // Active decrypted media preview state (revoked immediately on close or lock)
  const [activeViewerFile, setActiveViewerFile] = useState<VaultFileMeta | null>(null);
  const [viewerBlob, setViewerBlob] = useState<Blob | null>(null);
  const [viewerBlobUrl, setViewerBlobUrl] = useState<string | null>(null);
  const [viewerLoading, setViewerLoading] = useState(false);
  const viewerRevokeRef = useRef<(() => void) | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const openFileReqIdRef = useRef(0);
  const isMountedRef = useRef(true);

  const [singleDeleteTarget, setSingleDeleteTarget] = useState<VaultFileMeta | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [photoSearch, setPhotoSearch] = useState('');
  const [photoSelectMode, setPhotoSelectMode] = useState(false);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<Set<string>>(() => new Set());
  const [confirmPhotoBulkDelete, setConfirmPhotoBulkDelete] = useState(false);

  const closeActiveViewer = useCallback(() => {
    openFileReqIdRef.current += 1;
    if (viewerRevokeRef.current) {
      viewerRevokeRef.current();
      viewerRevokeRef.current = null;
    }
    setActiveViewerFile(null);
    setViewerBlob(null);
    setViewerBlobUrl(null);
    setViewerLoading(false);
  }, []);

  useRegisterBackHandler(!vault.isLocked && subView !== 'photos', () => setSubView('photos'));
  useRegisterBackHandler(Boolean(activeViewerFile), closeActiveViewer);
  useRegisterBackHandler(Boolean(importOutcome), () => setImportOutcome(null));
  useRegisterBackHandler(Boolean(singleDeleteTarget), () => setSingleDeleteTarget(null));
  useRegisterBackHandler(confirmPhotoBulkDelete, () => setConfirmPhotoBulkDelete(false));

  // Automatically close & revoke any open viewer if vault locks
  useEffect(() => {
    if (vault.isLocked) {
      closeActiveViewer();
      setPhotoSelectMode(false);
      setSelectedPhotoIds(new Set());
      setPhotoSearch('');
      setSubView('photos');
    }
  }, [vault.isLocked, closeActiveViewer]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      openFileReqIdRef.current += 1;
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (viewerRevokeRef.current) viewerRevokeRef.current();
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setStatusToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setStatusToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  const handleOpenFile = useCallback(
    async (file: VaultFileMeta) => {
      const reqId = ++openFileReqIdRef.current;
      if (viewerRevokeRef.current) {
        viewerRevokeRef.current();
        viewerRevokeRef.current = null;
      }
      setActiveViewerFile(file);
      setViewerBlob(null);
      setViewerBlobUrl(null);
      setViewerLoading(true);
      try {
        const res = await vault.decryptFileForViewing(file.id);
        if (!isMountedRef.current || reqId !== openFileReqIdRef.current) {
          res.revoke();
          return;
        }
        viewerRevokeRef.current = res.revoke;
        setViewerBlob(res.blob);
        setViewerBlobUrl(res.blobUrl);
        setViewerLoading(false);
      } catch (err) {
        if (!isMountedRef.current || reqId !== openFileReqIdRef.current) return;
        closeActiveViewer();
        showToast(err instanceof Error ? err.message : 'Unable to decrypt file.');
      }
    },
    [vault, closeActiveViewer, showToast]
  );

  const handleImport = async (
    selected: File[],
    categoryOverride?: VaultCategory,
    folderId: string | null = null
  ) => {
    if (selected.length === 0 || importing) return;
    setImporting(true);
    try {
      const outcome = await vault.importFiles(selected, categoryOverride, folderId);
      setImportOutcome(outcome);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Import failed.');
    } finally {
      setImporting(false);
    }
  };

  const handleRestoreBulk = async (ids: string[]) => {
    try {
      const res = await vault.restoreFiles(ids);
      if (res.restored > 0 && res.failed.length === 0) {
        showToast(`Verified & restored ${res.restored} ${res.restored === 1 ? 'file' : 'files'}.`);
      } else if (res.restored > 0) {
        showToast(`Restored ${res.restored} files; ${res.failed.length} skipped or failed.`);
      } else {
        showToast(res.failed[0]?.reason || 'Restore failed.');
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Restore failed.');
    }
  };

  const photos = useMemo(() => vault.files.filter((f) => f.category === 'photos'), [vault.files]);
  const filteredPhotos = useMemo(() => {
    const q = photoSearch.trim().toLowerCase();
    if (!q) return photos;
    return photos.filter((p) => p.name.toLowerCase().includes(q));
  }, [photos, photoSearch]);
  const videos = useMemo(() => vault.files.filter((f) => f.category === 'videos'), [vault.files]);
  const documents = useMemo(
    () => vault.files.filter((f) => f.category === 'documents'),
    [vault.files]
  );
  const otherFiles = useMemo(() => vault.files.filter((f) => f.category === 'other'), [vault.files]);

  const activePhotoIndex = useMemo(() => {
    if (!activeViewerFile || activeViewerFile.category !== 'photos') return -1;
    return photos.findIndex((p) => p.id === activeViewerFile.id);
  }, [activeViewerFile, photos]);

  const togglePhotoSelection = (id: string) => {
    setSelectedPhotoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    setSelectedPhotoIds((prev) => {
      if (prev.size === 0) return prev;
      const validIds = new Set(photos.map((p) => p.id));
      let changed = false;
      const next = new Set<string>();
      prev.forEach((id) => {
        if (validIds.has(id)) next.add(id);
        else changed = true;
      });
      return changed ? next : prev;
    });
  }, [photos]);

  useEffect(() => {
    const syncPerms = () => {
      const latest = getVaultPermissions();
      setVaultPerms(latest);
      setPermsConfirmed(areAllVaultPermissionsGranted(latest));
    };
    window.addEventListener('focus', syncPerms);
    return () => window.removeEventListener('focus', syncPerms);
  }, []);

  if (!permsConfirmed || !areAllVaultPermissionsGranted(vaultPerms)) {
    return (
      <VaultPermissionGate
        permissions={vaultPerms}
        onChangePermissions={(next) => {
          setVaultPerms(next);
          if (areAllVaultPermissionsGranted(next)) {
            setPermsConfirmed(true);
          }
        }}
        onGrantedContinue={() => setPermsConfirmed(areAllVaultPermissionsGranted(getVaultPermissions()))}
        onExit={onExitVault}
      />
    );
  }

  if (vault.loading) {
    return (
      <div className="rounded-3xl bg-[#0A0914] text-white border border-white/[0.08] p-10 text-center space-y-3">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#2563EB] flex items-center justify-center animate-pulse">
          <Lock className="h-6 w-6" />
        </div>
        <p className="text-sm font-bold text-slate-300">Initializing Encrypted Vault...</p>
      </div>
    );
  }

  // First-time setup OR showing newly generated recovery key before entering unlocked vault
  if (!vault.isInitialized || setupHoldingRecovery) {
    return (
      <VaultSetupView
        biometricSupported={vault.biometricSupported}
        onExitVault={onExitVault}
        onCompleteSetup={async (params) => {
          const res = await vault.setupVault(params);
          if (res.recoveryKey) {
            setSetupHoldingRecovery(true);
          }
          return res;
        }}
        onFinishIntoVault={() => {
          setSetupHoldingRecovery(false);
          setSubView('photos');
        }}
      />
    );
  }

  // PIN / Biometric Lock Screen
  if (vault.isLocked && vault.config) {
    return (
      <VaultLockScreen
        config={vault.config}
        biometricSupported={vault.biometricSupported}
        onExitVault={onExitVault}
        onUnlockWithPin={vault.unlockWithPin}
        onUnlockWithBiometric={vault.unlockWithBiometric}
        onRecoverWithKey={vault.recoverVaultWithKey}
      />
    );
  }

  const activeTheme = vault.config?.vaultTheme || 'obsidian-violet';
  const theme = VAULT_THEME_STYLES[activeTheme];

  const subViewTitles: Record<VaultSubView, string> = {
    home: 'Private Vault',
    photos: 'Private Gallery',
    videos: 'Videos Vault',
    documents: 'Documents Vault',
    other: 'Other Files',
    settings: 'Vault Settings',
  };

  return (
    <div
      className={`rounded-3xl ${theme.shellBg} text-white border ${theme.borderSubtle} shadow-2xl p-4 sm:p-6 space-y-5`}
    >
      {/* Internal Vault Header with Back Button on Every Screen + Lock Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (subView === 'home') onExitVault();
              else setSubView('home');
            }}
            className="min-h-[40px] px-3.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-bold inline-flex items-center gap-1.5 transition shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{subView === 'home' ? 'App Home' : 'Vault Home'}</span>
          </button>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold tracking-tight truncate flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#A78BFA] shrink-0" />
              <span className="truncate">{subViewTitles[subView]}</span>
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={vault.lockVault}
          className="min-h-[40px] px-3.5 rounded-2xl bg-white/[0.08] hover:bg-rose-500/20 text-xs font-bold inline-flex items-center gap-1.5 text-slate-200 hover:text-rose-200 transition shrink-0"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Lock</span>
        </button>
      </div>

      {/* Vault Sub-Navigation Tabs */}
      <LayoutGroup id="vault-subnav">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {VAULT_NAV.map(({ id, label, Icon }) => {
            const active = subView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSubView(id)}
                className={`relative min-h-[42px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-white' : 'bg-white/[0.05] text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vault-subnav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-2xl ${theme.accentBg} shadow-md`}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* Status Toast */}
      <AnimatePresence>
        {statusToast && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-2xl bg-[#7C3AED]/25 border border-[#7C3AED]/50 px-4 py-2.5 text-xs font-semibold text-white"
          >
            {statusToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Vault Sub-View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={subView}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
        >
          {subView === 'home' && (
            <VaultHomeView
              vaultTheme={activeTheme}
              files={vault.files}
              storageSummary={vault.storageSummary}
              thumbUrls={vault.thumbUrls}
              importing={importing}
              onNavigateSubView={setSubView}
              onImportFiles={(list, cat) => handleImport(list, cat)}
              onOpenFile={handleOpenFile}
            />
          )}

          {subView === 'photos' && (
            <div className="space-y-4">
              <input
                ref={photoInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp,image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  const list = e.target.files ? Array.from(e.target.files) : [];
                  e.target.value = '';
                  if (list.length > 0) handleImport(list, 'photos');
                }}
              />

              {/* Gallery Search + Select + Import Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={photoSearch}
                    onChange={(e) => setPhotoSearch(e.target.value)}
                    placeholder="Search private images by filename..."
                    className={`w-full min-h-[44px] rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} pl-10 pr-9 text-sm text-white placeholder:text-slate-400 ${theme.ringAccent} focus:outline-none focus:ring-2`}
                  />
                  {photoSearch && (
                    <button
                      type="button"
                      onClick={() => setPhotoSearch('')}
                      aria-label="Clear image search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/10"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {photos.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoSelectMode((v) => !v);
                        setSelectedPhotoIds(new Set());
                      }}
                      className={`min-h-[44px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 border ${
                        photoSelectMode
                          ? 'bg-[#7C3AED]/25 border-[#7C3AED] text-white'
                          : `${theme.cardBg} ${theme.borderSubtle} text-slate-200`
                      }`}
                    >
                      {photoSelectMode ? (
                        <CheckSquare className="h-4 w-4" />
                      ) : (
                        <Square className="h-4 w-4" />
                      )}
                      <span>{photoSelectMode ? 'Cancel' : 'Select'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={importing}
                    onClick={() => photoInputRef.current?.click()}
                    className={`min-h-[44px] px-4 rounded-2xl ${theme.accentBg} text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md disabled:opacity-60`}
                  >
                    <Plus className="h-4 w-4" />
                    <span>{importing ? 'Encrypting...' : 'Import Images'}</span>
                  </button>
                </div>
              </div>

              {/* Selection Mode Helper Bar */}
              {photoSelectMode && filteredPhotos.length > 0 && (
                <div
                  className={`rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} px-4 py-2.5 flex flex-wrap items-center justify-between gap-2`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (selectedPhotoIds.size === filteredPhotos.length) {
                          setSelectedPhotoIds(new Set());
                        } else {
                          setSelectedPhotoIds(new Set(filteredPhotos.map((p) => p.id)));
                        }
                      }}
                      className="text-xs font-bold text-[#A78BFA] hover:underline"
                    >
                      {selectedPhotoIds.size === filteredPhotos.length
                        ? 'Deselect All'
                        : 'Select All'}
                    </button>
                    <span className="text-xs font-mono-tabular text-slate-300">
                      {selectedPhotoIds.size} selected
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Tap images below to toggle selection
                  </p>
                </div>
              )}

              {/* Responsive Private Image Grid or 'No images found' Placeholder */}
              {filteredPhotos.length === 0 ? (
                <section
                  className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-8 sm:p-10 text-center space-y-3.5`}
                >
                  <div className="mx-auto h-14 w-14 rounded-2xl bg-white/[0.06] flex items-center justify-center text-[#A78BFA]">
                    <ImageIcon className="h-7 w-7" />
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white">
                    No images found
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                    {photoSearch.trim()
                      ? `No encrypted images matched "${photoSearch}". Try clearing your search or import new photos.`
                      : 'Your Private Gallery has no images yet. Import photos from your device to encrypt and store them offline.'}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
                    {photoSearch.trim() && (
                      <button
                        type="button"
                        onClick={() => setPhotoSearch('')}
                        className="min-h-[44px] px-4 rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-bold text-white"
                      >
                        Clear Search
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={importing}
                      onClick={() => photoInputRef.current?.click()}
                      className={`min-h-[46px] px-5 rounded-2xl ${theme.accentBg} text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg disabled:opacity-60`}
                    >
                      <Plus className="h-4 w-4" />
                      <span>{importing ? 'Encrypting...' : 'Import Images'}</span>
                    </button>
                  </div>
                </section>
              ) : (
                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5 ${
                    selectedPhotoIds.size > 0 ? 'pb-20' : ''
                  }`}
                >
                  {filteredPhotos.map((item) => {
                    const thumb = vault.thumbUrls[item.id];
                    const isSelected = selectedPhotoIds.has(item.id);
                    return (
                      <motion.div
                        key={item.id}
                        whileTap={{ scale: 0.97 }}
                        onContextMenu={(e) => e.preventDefault()}
                        className={`group relative aspect-square rounded-2xl overflow-hidden ${theme.cardMutedBg} border transition ${
                          isSelected
                            ? 'border-[#A78BFA] ring-2 ring-[#7C3AED]'
                            : `${theme.borderSubtle} hover:border-[#7C3AED]/60`
                        }`}
                      >
                        <button
                          type="button"
                          aria-pressed={photoSelectMode ? isSelected : undefined}
                          aria-label={
                            photoSelectMode
                              ? `${isSelected ? 'Deselect' : 'Select'} ${item.name}`
                              : `Open ${item.name}`
                          }
                          onClick={() => {
                            if (photoSelectMode) togglePhotoSelection(item.id);
                            else void handleOpenFile(item);
                          }}
                          className="block h-full w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                        >
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={item.name}
                              draggable={false}
                              className={`h-full w-full object-cover transition-transform duration-200 ${
                                isSelected ? 'scale-95 brightness-90' : 'group-hover:scale-105'
                              }`}
                            />
                          ) : (
                            <div className="h-full w-full flex flex-col items-center justify-center p-3 text-slate-400">
                              <ImageIcon className="h-8 w-8" />
                              <span className="mt-2 text-[11px] font-semibold truncate w-full text-center">
                                {item.name}
                              </span>
                            </div>
                          )}

                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 pointer-events-none">
                            <p className="text-[11px] font-bold text-white truncate">{item.name}</p>
                            <p className="text-[10px] font-mono-tabular text-slate-300">
                              {formatBytes(item.size)}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          aria-label={isSelected ? `Deselect ${item.name}` : `Select ${item.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!photoSelectMode) setPhotoSelectMode(true);
                            togglePhotoSelection(item.id);
                          }}
                          className={`absolute top-2.5 right-2.5 h-7 w-7 rounded-full border flex items-center justify-center transition ${
                            isSelected
                              ? 'bg-[#7C3AED] border-[#A78BFA] text-white shadow-md'
                              : photoSelectMode
                                ? 'bg-black/55 border-white/70 text-transparent hover:border-white'
                                : 'bg-black/45 border-white/40 text-transparent opacity-85 sm:opacity-0 sm:group-hover:opacity-100 hover:border-white'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {subView === 'videos' && (
            <VaultMediaGridView
              mode="videos"
              vaultTheme={activeTheme}
              items={videos}
              thumbUrls={vault.thumbUrls}
              importing={importing}
              onImport={(list) => handleImport(list, 'videos')}
              onOpenItem={handleOpenFile}
              onRestoreBulk={handleRestoreBulk}
              onDeleteBulk={vault.deleteVaultFiles}
            />
          )}

          {subView === 'documents' && (
            <VaultFilesView
              category="documents"
              vaultTheme={activeTheme}
              items={documents}
              folders={vault.folders}
              importing={importing}
              onImport={(list, folderId) => handleImport(list, 'documents', folderId)}
              onOpenItem={handleOpenFile}
              onRenameFile={vault.renameVaultFile}
              onMoveFiles={vault.moveFilesToFolder}
              onCreateFolder={vault.createFolder}
              onDeleteFolder={vault.deleteFolder}
              onRestoreBulk={handleRestoreBulk}
              onDeleteBulk={vault.deleteVaultFiles}
            />
          )}

          {subView === 'other' && (
            <VaultFilesView
              category="other"
              vaultTheme={activeTheme}
              items={otherFiles}
              folders={vault.folders}
              importing={importing}
              onImport={(list, folderId) => handleImport(list, 'other', folderId)}
              onOpenItem={handleOpenFile}
              onRenameFile={vault.renameVaultFile}
              onMoveFiles={vault.moveFilesToFolder}
              onCreateFolder={vault.createFolder}
              onDeleteFolder={vault.deleteFolder}
              onRestoreBulk={handleRestoreBulk}
              onDeleteBulk={vault.deleteVaultFiles}
            />
          )}

          {subView === 'settings' && vault.config && vault.unlockedScope && (
            <VaultSettingsView
              config={vault.config}
              unlockedScope={vault.unlockedScope}
              biometricSupported={vault.biometricSupported}
              storageSummary={vault.storageSummary}
              intruderLogs={vault.intruderLogs}
              onChangePin={vault.changePin}
              onToggleBiometric={vault.toggleBiometric}
              onUpdateAutoLock={vault.updateAutoLock}
              onUpdateVaultTheme={vault.updateVaultTheme}
              onRegenerateRecoveryKey={vault.regenerateRecoveryKey}
              onDisableRecoveryKey={vault.disableRecoveryKey}
              onConfigureDecoyMode={vault.configureDecoyMode}
              onDisableDecoyMode={vault.disableDecoyMode}
              onClearIntruderLogs={vault.clearIntruderLogs}
              onClearCurrentVault={vault.clearCurrentScopeVault}
              onResetEntireVault={vault.resetEntireVault}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Media & Document Modals */}
      <FullScreenImageViewer
        open={activeViewerFile?.category === 'photos'}
        photoMeta={activeViewerFile?.category === 'photos' ? activeViewerFile : null}
        blobUrl={viewerBlobUrl}
        loading={viewerLoading}
        hasPrev={activePhotoIndex > 0}
        hasNext={activePhotoIndex >= 0 && activePhotoIndex < photos.length - 1}
        onPrev={() => {
          if (activePhotoIndex > 0) handleOpenFile(photos[activePhotoIndex - 1]);
        }}
        onNext={() => {
          if (activePhotoIndex >= 0 && activePhotoIndex < photos.length - 1) {
            handleOpenFile(photos[activePhotoIndex + 1]);
          }
        }}
        onRestore={(meta) => handleRestoreBulk([meta.id])}
        onDelete={(meta) => setSingleDeleteTarget(meta)}
        onClose={closeActiveViewer}
      />

      <VideoPlayerModal
        open={activeViewerFile?.category === 'videos'}
        videoMeta={activeViewerFile?.category === 'videos' ? activeViewerFile : null}
        blobUrl={viewerBlobUrl}
        loading={viewerLoading}
        onRestore={(meta) => handleRestoreBulk([meta.id])}
        onDelete={(meta) => setSingleDeleteTarget(meta)}
        onClose={closeActiveViewer}
      />

      <DocumentPreviewModal
        open={
          activeViewerFile?.category === 'documents' || activeViewerFile?.category === 'other'
        }
        fileMeta={
          activeViewerFile?.category === 'documents' || activeViewerFile?.category === 'other'
            ? activeViewerFile
            : null
        }
        blob={viewerBlob}
        blobUrl={viewerBlobUrl}
        loading={viewerLoading}
        onRestore={(meta) => handleRestoreBulk([meta.id])}
        onDelete={(meta) => setSingleDeleteTarget(meta)}
        onClose={closeActiveViewer}
      />

      <ImportVerificationModal
        outcome={importOutcome}
        thumbUrls={vault.thumbUrls}
        onClose={() => setImportOutcome(null)}
      />

      <ConfirmDialog
        open={Boolean(singleDeleteTarget)}
        title={`Delete "${singleDeleteTarget?.name}" permanently?`}
        description="This permanently erases the encrypted file from Private Vault."
        confirmLabel="Delete Permanently"
        destructive
        onConfirm={async () => {
          if (!singleDeleteTarget) return;
          const id = singleDeleteTarget.id;
          setSingleDeleteTarget(null);
          closeActiveViewer();
          await vault.deleteVaultFiles([id]);
          showToast('File permanently deleted from Vault.');
        }}
        onCancel={() => setSingleDeleteTarget(null)}
      />

      <ConfirmDialog
        open={confirmPhotoBulkDelete}
        title={`Permanently delete ${selectedPhotoIds.size} ${selectedPhotoIds.size === 1 ? 'image' : 'images'}?`}
        description="Encrypted copies inside Private Gallery will be permanently wiped and cannot be recovered."
        confirmLabel="Delete Permanently"
        destructive
        onConfirm={async () => {
          await vault.deleteVaultFiles(Array.from(selectedPhotoIds));
          setSelectedPhotoIds(new Set());
          setPhotoSelectMode(false);
          setConfirmPhotoBulkDelete(false);
          showToast('Selected images permanently deleted from Vault.');
        }}
        onCancel={() => setConfirmPhotoBulkDelete(false)}
      />

      {/* Persistent Selection Action Footer (visible only when items are selected) */}
      <AnimatePresence>
        {subView === 'photos' && selectedPhotoIds.size > 0 && !activeViewerFile && (
          <motion.footer
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Selected images actions"
            className="fixed bottom-[98px] left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none"
          >
            <div className="mx-auto max-w-3xl pointer-events-auto rounded-2xl bg-[#121024]/95 backdrop-blur-xl border border-[#7C3AED]/40 shadow-[0_14px_40px_rgba(0,0,0,0.55)] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-lg bg-[#7C3AED] text-white text-xs font-mono-tabular font-extrabold">
                  {selectedPhotoIds.size}
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  {selectedPhotoIds.size === 1 ? 'image selected' : 'images selected'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPhotoIds(new Set());
                    setPhotoSelectMode(false);
                  }}
                  className="ml-1 text-xs font-semibold text-slate-300 hover:text-white underline underline-offset-2"
                >
                  Clear
                </button>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={async () => {
                    await handleRestoreBulk(Array.from(selectedPhotoIds));
                    setSelectedPhotoIds(new Set());
                    setPhotoSelectMode(false);
                  }}
                  className="min-h-[42px] px-3.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 text-blue-200 text-xs font-bold inline-flex items-center gap-1.5 transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Restore</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmPhotoBulkDelete(true)}
                  className="min-h-[42px] px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-lg shadow-rose-600/25 transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Selected</span>
                </button>
              </div>
            </div>
          </motion.footer>
        )}
      </AnimatePresence>
    </div>
  );
};
