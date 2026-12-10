import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  ShieldCheck,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { VaultFileMeta } from '../../types/vault';
import { formatBytes } from '../../utils/formatters';

interface FullScreenImageViewerProps {
  open: boolean;
  photoMeta: VaultFileMeta | null;
  blobUrl: string | null;
  loading: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onRestore: (meta: VaultFileMeta) => void;
  onDelete: (meta: VaultFileMeta) => void;
  onClose: () => void;
}

interface Point {
  x: number;
  y: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 5;

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

const getTouchDistance = (t1: React.Touch, t2: React.Touch) =>
  Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

const getTouchMidpoint = (t1: React.Touch, t2: React.Touch): Point => ({
  x: (t1.clientX + t2.clientX) / 2,
  y: (t1.clientY + t2.clientY) / 2,
});

export const FullScreenImageViewer: React.FC<FullScreenImageViewerProps> = ({
  open,
  photoMeta,
  blobUrl,
  loading,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onRestore,
  onDelete,
  onClose,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  // Refs for smooth pinch-to-zoom & pan gesture math without stale closures
  const scaleRef = useRef(1);
  const offsetRef = useRef<Point>({ x: 0, y: 0 });
  const pinchStateRef = useRef<{
    startDist: number;
    startScale: number;
    startMid: Point;
    startOffset: Point;
  } | null>(null);
  const panStateRef = useRef<{
    startPoint: Point;
    startOffset: Point;
    pointerId?: number;
  } | null>(null);
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  const clampOffset = useCallback((nextOffset: Point, nextScale: number): Point => {
    if (nextScale <= 1) return { x: 0, y: 0 };
    const rect = stageRef.current?.getBoundingClientRect();
    const maxX = rect ? ((nextScale - 1) * rect.width) / 2 : 300;
    const maxY = rect ? ((nextScale - 1) * rect.height) / 2 : 300;
    return {
      x: clamp(nextOffset.x, -maxX, maxX),
      y: clamp(nextOffset.y, -maxY, maxY),
    };
  }, []);

  const applyTransform = useCallback(
    (nextScale: number, nextOffset: Point) => {
      const clampedScale = clamp(Number(nextScale.toFixed(3)), MIN_SCALE, MAX_SCALE);
      const clampedOffset = clampOffset(nextOffset, clampedScale);
      scaleRef.current = clampedScale;
      offsetRef.current = clampedOffset;
      setScale(clampedScale);
      setOffset(clampedOffset);
    },
    [clampOffset]
  );

  const resetZoom = useCallback(() => {
    applyTransform(1, { x: 0, y: 0 });
  }, [applyTransform]);

  // Reset zoom/pan when changing image or closing
  useEffect(() => {
    resetZoom();
    pinchStateRef.current = null;
    panStateRef.current = null;
    setIsInteracting(false);
  }, [photoMeta?.id, open, resetZoom]);

  // Lock background page scroll while viewer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Keyboard shortcuts (Escape to close, arrows to switch, +/- to zoom)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext) {
        e.preventDefault();
        onNext();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        applyTransform(scaleRef.current + 0.5, offsetRef.current);
      } else if (e.key === '-') {
        e.preventDefault();
        applyTransform(scaleRef.current - 0.5, offsetRef.current);
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoom();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, hasPrev, hasNext, onClose, onPrev, onNext, applyTransform, resetZoom]);

  // Touch handlers: two-finger pinch-to-zoom + single-finger pan + double-tap zoom
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (loading || !blobUrl) return;

    if (e.touches.length === 2) {
      setIsInteracting(true);
      panStateRef.current = null;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      pinchStateRef.current = {
        startDist: Math.max(1, getTouchDistance(t1, t2)),
        startScale: scaleRef.current,
        startMid: getTouchMidpoint(t1, t2),
        startOffset: offsetRef.current,
      };
      return;
    }

    if (e.touches.length === 1) {
      const t = e.touches[0];
      const now = Date.now();
      const prevTap = lastTapRef.current;

      // Double-tap to toggle zoom between 1x and 2.5x
      if (
        prevTap &&
        now - prevTap.time < 280 &&
        Math.hypot(t.clientX - prevTap.x, t.clientY - prevTap.y) < 28
      ) {
        lastTapRef.current = null;
        if (scaleRef.current > 1.05) {
          resetZoom();
        } else {
          const rect = stageRef.current?.getBoundingClientRect();
          if (rect) {
            const tapRelX = t.clientX - (rect.left + rect.width / 2);
            const tapRelY = t.clientY - (rect.top + rect.height / 2);
            applyTransform(2.5, { x: -tapRelX * 0.75, y: -tapRelY * 0.75 });
          } else {
            applyTransform(2.5, { x: 0, y: 0 });
          }
        }
        return;
      }

      lastTapRef.current = { time: now, x: t.clientX, y: t.clientY };

      if (scaleRef.current > 1.02) {
        setIsInteracting(true);
        panStateRef.current = {
          startPoint: { x: t.clientX, y: t.clientY },
          startOffset: offsetRef.current,
        };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (loading || !blobUrl) return;

    if (e.touches.length === 2 && pinchStateRef.current) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = getTouchDistance(t1, t2);
      const mid = getTouchMidpoint(t1, t2);
      const { startDist, startScale, startMid, startOffset } = pinchStateRef.current;
      const ratio = dist / startDist;
      const nextScale = clamp(startScale * ratio, MIN_SCALE, MAX_SCALE);

      const rect = stageRef.current?.getBoundingClientRect();
      let nextOffset = {
        x: startOffset.x + (mid.x - startMid.x),
        y: startOffset.y + (mid.y - startMid.y),
      };

      if (rect && startScale > 0) {
        const focalX = startMid.x - (rect.left + rect.width / 2);
        const focalY = startMid.y - (rect.top + rect.height / 2);
        const scaleRatio = nextScale / startScale;
        nextOffset = {
          x: focalX - (focalX - startOffset.x) * scaleRatio + (mid.x - startMid.x),
          y: focalY - (focalY - startOffset.y) * scaleRatio + (mid.y - startMid.y),
        };
      }

      applyTransform(nextScale, nextOffset);
      return;
    }

    if (e.touches.length === 1 && panStateRef.current && scaleRef.current > 1.02) {
      const t = e.touches[0];
      const dx = t.clientX - panStateRef.current.startPoint.x;
      const dy = t.clientY - panStateRef.current.startPoint.y;
      applyTransform(scaleRef.current, {
        x: panStateRef.current.startOffset.x + dx,
        y: panStateRef.current.startOffset.y + dy,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchStateRef.current = null;
    }
    if (e.touches.length === 1 && scaleRef.current > 1.02) {
      const t = e.touches[0];
      panStateRef.current = {
        startPoint: { x: t.clientX, y: t.clientY },
        startOffset: offsetRef.current,
      };
    } else if (e.touches.length === 0) {
      panStateRef.current = null;
      setIsInteracting(false);
      if (scaleRef.current < 1.04) {
        resetZoom();
      }
    }
  };

  // Mouse drag pan & wheel zoom for desktop
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || scaleRef.current <= 1.02) return;
    setIsInteracting(true);
    panStateRef.current = {
      startPoint: { x: e.clientX, y: e.clientY },
      startOffset: offsetRef.current,
      pointerId: e.pointerId,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== 'mouse' ||
      !panStateRef.current ||
      panStateRef.current.pointerId !== e.pointerId
    ) {
      return;
    }
    const dx = e.clientX - panStateRef.current.startPoint.x;
    const dy = e.clientY - panStateRef.current.startPoint.y;
    applyTransform(scaleRef.current, {
      x: panStateRef.current.startOffset.x + dx,
      y: panStateRef.current.startOffset.y + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType !== 'mouse' ||
      !panStateRef.current ||
      panStateRef.current.pointerId !== e.pointerId
    ) {
      return;
    }
    panStateRef.current = null;
    setIsInteracting(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (loading || !blobUrl) return;
    const delta = -e.deltaY * 0.0025;
    const nextScale = clamp(scaleRef.current + delta, MIN_SCALE, MAX_SCALE);
    applyTransform(nextScale, nextScale <= 1.02 ? { x: 0, y: 0 } : offsetRef.current);
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (loading || !blobUrl) return;
    if (scaleRef.current > 1.05) {
      resetZoom();
      return;
    }
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      applyTransform(2.5, { x: -relX * 0.75, y: -relY * 0.75 });
    } else {
      applyTransform(2.5, { x: 0, y: 0 });
    }
  };

  return (
    <AnimatePresence>
      {open && photoMeta && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen viewer for ${photoMeta.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#05050A] text-white flex flex-col select-none"
          onContextMenu={(e) => e.preventDefault()}
        >
          {/* Top Bar with Explicit Close Button */}
          <header className="px-4 py-3 pt-safe flex items-center justify-between gap-3 border-b border-white/[0.08] bg-black/60 backdrop-blur-md z-20">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-3.5 rounded-xl bg-white/[0.1] hover:bg-white/[0.18] text-xs font-bold inline-flex items-center gap-1.5 text-white transition shrink-0"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>

            <div className="min-w-0 text-center">
              <p className="text-xs sm:text-sm font-bold truncate max-w-[165px] sm:max-w-sm">
                {photoMeta.name}
              </p>
              <p className="text-[11px] text-slate-400 font-mono-tabular inline-flex items-center justify-center gap-1">
                <ShieldCheck className="h-3 w-3 text-[#A78BFA]" />
                <span>{formatBytes(photoMeta.size)} · Private View</span>
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onRestore(photoMeta)}
                aria-label="Restore photo to device"
                title="Restore to device"
                className="h-10 w-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center transition"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(photoMeta)}
                aria-label="Delete photo permanently"
                title="Delete permanently"
                className="h-10 w-10 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 flex items-center justify-center text-rose-400 transition"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Interactive Pinch-to-Zoom Image Stage */}
          <div
            ref={stageRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
            onDoubleClick={handleDoubleClick}
            className={`relative flex-1 overflow-hidden flex items-center justify-center touch-none ${
              scale > 1.02 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
            }`}
          >
            {loading || !blobUrl ? (
              <div className="text-xs font-semibold text-slate-400">
                Decrypting image in memory...
              </div>
            ) : (
              <img
                src={blobUrl}
                alt={photoMeta.name}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                  transition: isInteracting ? 'none' : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="max-h-full max-w-full object-contain select-none will-change-transform pointer-events-none"
              />
            )}

            {hasPrev && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-black/65 border border-white/15 flex items-center justify-center hover:bg-black/85 transition"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {hasNext && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-black/65 border border-white/15 flex items-center justify-center hover:bg-black/85 transition"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Zoom & Gesture Hint Bar */}
          <footer className="px-4 py-3 pb-safe border-t border-white/[0.08] bg-black/60 backdrop-blur-md z-20 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[11px] text-slate-400">
              Pinch, scroll, or double-tap to zoom{scale > 1.02 ? ' · Drag to pan' : ''}
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={scale <= MIN_SCALE}
                onClick={() => applyTransform(scale - 0.5, offset)}
                className="min-h-[40px] px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 transition"
              >
                <ZoomOut className="h-4 w-4" />
                <span className="hidden sm:inline">Zoom Out</span>
              </button>
              <button
                type="button"
                onClick={resetZoom}
                className="min-h-[40px] px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-mono-tabular font-bold inline-flex items-center gap-1.5 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{Math.round(scale * 100)}%</span>
              </button>
              <button
                type="button"
                disabled={scale >= MAX_SCALE}
                onClick={() => applyTransform(scale + 0.5, offset)}
                className="min-h-[40px] px-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 transition"
              >
                <ZoomIn className="h-4 w-4" />
                <span className="hidden sm:inline">Zoom In</span>
              </button>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
