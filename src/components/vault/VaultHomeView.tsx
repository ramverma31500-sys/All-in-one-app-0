import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  FileSpreadsheet,
  FolderArchive,
  HardDrive,
  Image as ImageIcon,
  Lock,
  Plus,
  Search,
  ShieldCheck,
  Upload,
  Video,
  X,
} from 'lucide-react';
import {
  VaultCategory,
  VaultFileMeta,
  VaultStorageSummary,
  VaultSubView,
  VaultTheme,
} from '../../types/vault';
import { formatBytes, formatRelativeTime } from '../../utils/formatters';
import { VAULT_THEME_STYLES } from './vaultTheme';

interface VaultHomeViewProps {
  vaultTheme: VaultTheme;
  files: VaultFileMeta[];
  storageSummary: VaultStorageSummary;
  thumbUrls: Record<string, string>;
  importing: boolean;
  onNavigateSubView: (view: VaultSubView) => void;
  onImportFiles: (files: File[], categoryOverride?: VaultCategory) => void;
  onOpenFile: (file: VaultFileMeta) => void;
}

export const VaultHomeView: React.FC<VaultHomeViewProps> = ({
  vaultTheme,
  files,
  storageSummary,
  thumbUrls,
  importing,
  onNavigateSubView,
  onImportFiles,
  onOpenFile,
}) => {
  const theme = VAULT_THEME_STYLES[vaultTheme];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [search, setSearch] = useState('');

  const categories: {
    id: VaultCategory;
    label: string;
    subtitle: string;
    count: number;
    bytes: number;
    Icon: React.ComponentType<{ className?: string }>;
    iconBg: string;
  }[] = [
    {
      id: 'photos',
      label: 'Photos',
      subtitle: 'JPG, PNG, WEBP images',
      count: storageSummary.photosCount,
      bytes: storageSummary.photosBytes,
      Icon: ImageIcon,
      iconBg: 'bg-purple-500/20 text-purple-300',
    },
    {
      id: 'videos',
      label: 'Videos',
      subtitle: 'Encrypted private clips',
      count: storageSummary.videosCount,
      bytes: storageSummary.videosBytes,
      Icon: Video,
      iconBg: 'bg-blue-500/20 text-blue-300',
    },
    {
      id: 'documents',
      label: 'Documents',
      subtitle: 'PDF, DOC, TXT, ZIP & folders',
      count: storageSummary.documentsCount,
      bytes: storageSummary.documentsBytes,
      Icon: FileSpreadsheet,
      iconBg: 'bg-indigo-500/20 text-indigo-300',
    },
    {
      id: 'other',
      label: 'Other Files',
      subtitle: 'Archives & binary files',
      count: storageSummary.otherCount,
      bytes: storageSummary.otherBytes,
      Icon: FolderArchive,
      iconBg: 'bg-slate-500/20 text-slate-300',
    },
  ];

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return files.filter(
      (f) => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    );
  }, [files, search]);

  const recentlyAdded = useMemo(
    () => [...files].sort((a, b) => b.addedAt - a.addedAt).slice(0, 5),
    [files]
  );

  const recentlyViewed = useMemo(
    () =>
      files
        .filter((f) => typeof f.lastViewedAt === 'number')
        .sort((a, b) => (b.lastViewedAt || 0) - (a.lastViewedAt || 0))
        .slice(0, 4),
    [files]
  );

  const mediaTotal = storageSummary.photosCount + storageSummary.videosCount;

  return (
    <div className="space-y-5">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          const list = e.target.files ? Array.from(e.target.files) : [];
          e.target.value = '';
          if (list.length > 0) onImportFiles(list);
        }}
      />

      {/* Hero Stats & Quick Import Banner */}
      <section
        className={`rounded-3xl ${theme.heroGradient} border ${theme.borderSubtle} p-5 sm:p-6 shadow-xl space-y-5`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#A78BFA]">
              <ShieldCheck className="h-4 w-4" />
              <span>AES-256-GCM Encrypted Storage</span>
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Your Encrypted Vault
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
              All photos, videos, and files stay encrypted locally on this device.
            </p>
          </div>

          <button
            type="button"
            disabled={importing}
            onClick={() => fileInputRef.current?.click()}
            className={`min-h-[46px] px-5 rounded-2xl ${theme.accentBg} text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-95 active:scale-[0.98] transition shrink-0 disabled:opacity-60`}
          >
            <Upload className="h-4 w-4" />
            <span>{importing ? 'Encrypting...' : 'Import Files'}</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
          <div className="rounded-2xl bg-black/25 border border-white/[0.08] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
              <Lock className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span className="truncate">Hidden Files</span>
            </div>
            <p className="mt-1.5 text-lg sm:text-xl font-extrabold font-mono-tabular text-white">
              {storageSummary.totalFiles}
            </p>
          </div>

          <div className="rounded-2xl bg-black/25 border border-white/[0.08] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
              <ImageIcon className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span className="truncate">Photos &amp; Videos</span>
            </div>
            <p className="mt-1.5 text-lg sm:text-xl font-extrabold font-mono-tabular text-white">
              {mediaTotal}
            </p>
          </div>

          <div className="rounded-2xl bg-black/25 border border-white/[0.08] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
              <HardDrive className="h-3.5 w-3.5 text-emerald-300" />
              <span className="truncate">Vault Used</span>
            </div>
            <p className="mt-1.5 text-lg sm:text-xl font-extrabold font-mono-tabular text-white truncate">
              {formatBytes(storageSummary.totalBytes)}
            </p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <div className="relative">
        <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search hidden files by name or category..."
          className={`w-full min-h-[48px] rounded-2xl ${theme.cardBg} border ${theme.borderSubtle} pl-11 pr-10 text-sm font-medium text-white placeholder:text-slate-400 ${theme.ringAccent} focus:outline-none focus:ring-2 transition`}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Clear vault search"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Live Search Results */}
      {search.trim() ? (
        <section
          className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-4 sm:p-5 space-y-3`}
        >
          <p className="text-xs font-bold text-slate-300">
            {searchResults.length} matching {searchResults.length === 1 ? 'file' : 'files'}
          </p>
          {searchResults.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              No hidden files matched &ldquo;{search}&rdquo;.
            </p>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {searchResults.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => onOpenFile(file)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] px-2 rounded-xl transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {thumbUrls[file.id] ? (
                      <img
                        src={thumbUrls[file.id]}
                        alt=""
                        className="h-10 w-10 rounded-xl object-cover shrink-0"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-xl bg-white/[0.07] flex items-center justify-center shrink-0 text-[#A78BFA]">
                        <FileSpreadsheet className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{file.name}</p>
                      <p className="text-xs text-slate-400 capitalize">
                        {file.category} · {formatBytes(file.size)}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#60A5FA] shrink-0">Open</span>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* 4 Main Category Cards */}
          <section className="grid grid-cols-2 gap-3.5">
            {categories.map((cat, idx) => {
              const Icon = cat.Icon;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigateSubView(cat.id)}
                  className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-4 sm:p-5 text-left hover:border-[#7C3AED]/60 transition shadow-lg`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center ${cat.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-extrabold font-mono-tabular text-white">
                      {cat.count}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm sm:text-base font-extrabold text-white">
                    {cat.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400 truncate">
                    {cat.count > 0 ? formatBytes(cat.bytes) : cat.subtitle}
                  </p>
                </motion.button>
              );
            })}
          </section>

          {/* Empty Vault Status or Recently Added / Viewed */}
          {files.length === 0 ? (
            <section
              className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-7 text-center space-y-3`}
            >
              <div className="mx-auto h-14 w-14 rounded-2xl bg-white/[0.06] flex items-center justify-center text-[#A78BFA]">
                <Lock className="h-7 w-7" />
              </div>
              <h3 className="text-base font-extrabold text-white">Your Private Vault Is Empty</h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                Import photos, videos, PDFs, or sensitive documents. Every file is encrypted with AES-256-GCM and verified before completion.
              </p>
              <button
                type="button"
                disabled={importing}
                onClick={() => fileInputRef.current?.click()}
                className={`mt-2 min-h-[44px] px-5 rounded-2xl ${theme.accentBg} text-white text-xs font-bold inline-flex items-center gap-2`}
              >
                <Plus className="h-4 w-4" />
                <span>Import First Files</span>
              </button>
            </section>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Recently Added */}
              <section
                className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}
              >
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Upload className="h-4 w-4 text-[#A78BFA]" />
                  <span>Recently Added</span>
                </h3>
                <div className="divide-y divide-white/[0.06]">
                  {recentlyAdded.map((file) => (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => onOpenFile(file)}
                      className="w-full py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] px-1.5 rounded-xl transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {thumbUrls[file.id] ? (
                          <img
                            src={thumbUrls[file.id]}
                            alt=""
                            className="h-10 w-10 rounded-xl object-cover shrink-0"
                          />
                        ) : (
                          <div className="h-10 w-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0 text-slate-300">
                            <FileSpreadsheet className="h-4 w-4" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-white truncate">
                            {file.name}
                          </p>
                          <p className="text-[11px] text-slate-400 capitalize">
                            {file.category} · {formatBytes(file.size)}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-400 shrink-0">
                        {formatRelativeTime(file.addedAt)}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Recently Viewed */}
              <section
                className={`rounded-3xl ${theme.cardBg} border ${theme.borderSubtle} p-5 space-y-3`}
              >
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#60A5FA]" />
                  <span>Recently Viewed</span>
                </h3>
                {recentlyViewed.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4">
                    Files you open inside Vault will appear here for quick access.
                  </p>
                ) : (
                  <div className="divide-y divide-white/[0.06]">
                    {recentlyViewed.map((file) => (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => onOpenFile(file)}
                        className="w-full py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] px-1.5 rounded-xl transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {thumbUrls[file.id] ? (
                            <img
                              src={thumbUrls[file.id]}
                              alt=""
                              className="h-10 w-10 rounded-xl object-cover shrink-0"
                            />
                          ) : (
                            <div className="h-10 w-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0 text-slate-300">
                              <FileSpreadsheet className="h-4 w-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-white truncate">
                              {file.name}
                            </p>
                            <p className="text-[11px] text-slate-400 capitalize">
                              {file.category} · {formatBytes(file.size)}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-400 shrink-0">
                          {formatRelativeTime(file.lastViewedAt!)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
};
