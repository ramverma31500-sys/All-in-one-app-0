import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  ShieldCheck,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VaultFileMeta, VaultImportOutcome } from '../../types/vault';
import { formatBytes, formatDuration } from '../../utils/formatters';

/* -------------------------------------------------------------------------- */
/* 1. BUILT-IN PRIVATE VIDEO PLAYER MODAL                                     */
/* -------------------------------------------------------------------------- */
interface VideoPlayerModalProps {
  open: boolean;
  videoMeta: VaultFileMeta | null;
  blobUrl: string | null;
  loading: boolean;
  onRestore: (meta: VaultFileMeta) => void;
  onDelete: (meta: VaultFileMeta) => void;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  open,
  videoMeta,
  blobUrl,
  loading,
  onRestore,
  onDelete,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(videoMeta?.duration || 0);
  }, [videoMeta?.id, videoMeta?.duration]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      await vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      } else if (videoRef.current?.requestFullscreen) {
        await videoRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen restricted
    }
  };

  return (
    <AnimatePresence>
      {open && videoMeta && (
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#05050A]/98 text-white flex flex-col"
          onContextMenu={(e) => e.preventDefault()}
        >
          {/* Header */}
          <div className="px-4 py-3 pt-safe flex items-center justify-between gap-3 border-b border-white/[0.08] bg-black/50">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>

            <div className="min-w-0 text-center">
              <p className="text-xs sm:text-sm font-bold truncate max-w-[180px] sm:max-w-sm">
                {videoMeta.name}
              </p>
              <p className="text-[11px] text-slate-400 font-mono-tabular">
                {formatBytes(videoMeta.size)} · Private Video Player
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onRestore(videoMeta)}
                aria-label="Restore video"
                className="h-10 w-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] flex items-center justify-center"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(videoMeta)}
                aria-label="Delete video permanently"
                className="h-10 w-10 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 flex items-center justify-center text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Video Surface */}
          <div className="flex-1 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
            {loading || !blobUrl ? (
              <div className="text-xs font-semibold text-slate-400">
                Decrypting video in memory...
              </div>
            ) : (
              <video
                ref={videoRef}
                src={blobUrl}
                playsInline
                autoPlay
                controlsList="nodownload"
                onClick={togglePlay}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  if (Number.isFinite(vid.duration)) setDuration(vid.duration);
                  vid.volume = volume;
                  vid.muted = muted;
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                className="max-h-full max-w-full rounded-2xl bg-black shadow-2xl"
              />
            )}
          </div>

          {/* Custom Player Controls */}
          <div className="px-4 sm:px-6 py-4 pb-safe border-t border-white/[0.08] bg-black/60 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-tabular text-slate-300 w-11">
                {formatDuration(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={Math.min(currentTime, duration || 1)}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCurrentTime(val);
                  if (videoRef.current) videoRef.current.currentTime = val;
                }}
                aria-label="Video seek timeline"
                className="flex-1 accent-[#7C3AED] cursor-pointer"
              />
              <span className="text-xs font-mono-tabular text-slate-400 w-11 text-right">
                {formatDuration(duration)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="h-11 px-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white text-xs font-bold inline-flex items-center gap-2"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{playing ? 'Pause' : 'Play'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const nextMuted = !muted;
                    setMuted(nextMuted);
                    if (videoRef.current) videoRef.current.muted = nextMuted;
                  }}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                  className="h-10 w-10 rounded-xl bg-white/[0.08] flex items-center justify-center"
                >
                  {muted || volume === 0 ? (
                    <VolumeX className="h-4 w-4 text-slate-300" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-slate-300" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setVolume(v);
                    setMuted(v === 0);
                    if (videoRef.current) {
                      videoRef.current.volume = v;
                      videoRef.current.muted = v === 0;
                    }
                  }}
                  aria-label="Video volume"
                  className="w-20 sm:w-28 accent-[#3B82F6] cursor-pointer"
                />

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen playback'}
                  className="h-10 px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">
                    {isFullscreen ? 'Exit' : 'Fullscreen'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. DOCUMENT & FILE PREVIEW MODAL                                           */
/* -------------------------------------------------------------------------- */
interface DocumentPreviewModalProps {
  open: boolean;
  fileMeta: VaultFileMeta | null;
  blob: Blob | null;
  blobUrl: string | null;
  loading: boolean;
  onRestore: (meta: VaultFileMeta) => void;
  onDelete: (meta: VaultFileMeta) => void;
  onClose: () => void;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  open,
  fileMeta,
  blob,
  blobUrl,
  loading,
  onRestore,
  onDelete,
  onClose,
}) => {
  const [textContent, setTextContent] = useState<string | null>(null);

  const ext = fileMeta?.name.split('.').pop()?.toLowerCase() || '';
  const isTextLike =
    Boolean(fileMeta?.mimeType.startsWith('text/')) ||
    ['txt', 'md', 'csv', 'json', 'log', 'xml'].includes(ext);
  const isPdf = fileMeta?.mimeType === 'application/pdf' || ext === 'pdf';
  const isImage = Boolean(fileMeta?.mimeType.startsWith('image/'));

  useEffect(() => {
    let active = true;
    setTextContent(null);
    if (blob && isTextLike) {
      blob
        .text()
        .then((txt) => {
          if (active) setTextContent(txt);
        })
        .catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [blob, isTextLike]);

  return (
    <AnimatePresence>
      {open && fileMeta && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#05050A]/96 text-white flex flex-col"
        >
          <div className="px-4 py-3 pt-safe flex items-center justify-between gap-3 border-b border-white/[0.08] bg-black/50">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>

            <div className="min-w-0 text-center">
              <p className="text-xs sm:text-sm font-bold truncate max-w-[180px] sm:max-w-sm">
                {fileMeta.name}
              </p>
              <p className="text-[11px] text-slate-400 font-mono-tabular">
                {formatBytes(fileMeta.size)} · {ext.toUpperCase() || 'FILE'}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onRestore(fileMeta)}
                className="min-h-[40px] px-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Restore</span>
              </button>
              <button
                type="button"
                onClick={() => onDelete(fileMeta)}
                aria-label="Delete file permanently"
                className="h-10 w-10 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 flex items-center justify-center text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center">
            {loading || !blobUrl ? (
              <p className="text-xs text-slate-400">Decrypting document safely...</p>
            ) : isTextLike ? (
              <div className="w-full max-w-3xl h-full overflow-auto rounded-2xl bg-[#111120] border border-white/10 p-5">
                <pre className="whitespace-pre-wrap break-words font-mono-tabular text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {textContent ?? 'Reading text content...'}
                </pre>
              </div>
            ) : isPdf ? (
              <iframe
                src={blobUrl}
                title={fileMeta.name}
                className="w-full max-w-4xl h-full rounded-2xl bg-white border border-white/10"
              />
            ) : isImage ? (
              <img
                src={blobUrl}
                alt={fileMeta.name}
                className="max-h-full max-w-full object-contain rounded-xl"
              />
            ) : (
              <div className="max-w-md w-full rounded-3xl bg-[#121122] border border-white/10 p-6 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-[#7C3AED]/20 text-[#A78BFA] flex items-center justify-center">
                  <FileText className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold break-all">{fileMeta.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Direct inline preview is unavailable for .{ext || 'binary'} files in the browser. Restore the decrypted file to open it in a native app.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.04] p-3 text-left text-xs space-y-1 text-slate-300">
                  <p>Size: {formatBytes(fileMeta.size)}</p>
                  <p>Type: {fileMeta.mimeType || 'Unknown'}</p>
                  <p className="truncate font-mono-tabular">
                    SHA-256: {fileMeta.originalSha256.slice(0, 20)}...
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRestore(fileMeta)}
                  className="w-full min-h-[44px] rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Decrypt &amp; Restore File</span>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. SAFE IMPORT VERIFICATION & ORIGINAL-DELETE REMINDER MODAL               */
/* -------------------------------------------------------------------------- */
interface ImportVerificationModalProps {
  outcome: VaultImportOutcome | null;
  thumbUrls?: Record<string, string>;
  onClose: () => void;
}

export const ImportVerificationModal: React.FC<ImportVerificationModalProps> = ({
  outcome,
  thumbUrls = {},
  onClose,
}) => {
  return (
    <AnimatePresence>
      {outcome && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#121122] border border-white/10 p-6 text-white space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold">Saved Offline in Private Vault</h2>
                  <p className="text-xs text-slate-300">
                    AES-256-GCM encrypted &amp; SHA-256 verified
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close import summary"
                className="h-9 w-9 rounded-full bg-white/[0.08] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {outcome.imported.length > 0 && (
              <>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {outcome.imported.slice(0, 6).map((item) =>
                    thumbUrls[item.id] ? (
                      <img
                        key={item.id}
                        src={thumbUrls[item.id]}
                        alt={item.name}
                        className="h-14 w-14 rounded-xl object-cover border border-white/15 shrink-0"
                      />
                    ) : null
                  )}
                </div>

                <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 space-y-1.5">
                  <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {outcome.imported.length}{' '}
                      {outcome.imported.length === 1 ? 'item' : 'items'} saved securely offline on your device
                    </span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong>Phone Gallery Removal Notice:</strong> Your imported files are safely stored offline inside Private Vault. Because web browsers do not have OS permission to automatically delete photos from your phone&apos;s System Gallery app, please delete the original copy from your Phone Gallery / Photos app (and Trash) to hide it there.
                  </p>
                </div>
              </>
            )}

            {outcome.failed.length > 0 && (
              <div className="rounded-2xl bg-rose-500/10 border border-rose-400/25 p-3.5 space-y-1.5">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{outcome.failed.length} failed (originals kept untouched)</span>
                </p>
                <ul className="text-xs text-slate-300 space-y-1 max-h-28 overflow-auto">
                  {outcome.failed.map((f, i) => (
                    <li key={i} className="truncate">
                      • {f.fileName}: {f.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white text-sm font-bold"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
