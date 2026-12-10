import React, { useCallback, useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import {
  Camera,
  CameraOff,
  Check,
  Copy,
  ExternalLink,
  ImageUp,
  RotateCcw,
  ScanLine,
  SwitchCamera,
  Trash2,
} from 'lucide-react';

const HISTORY_KEY = 'aio_qr_scan_history_v1';

interface ScanRecord {
  id: string;
  text: string;
  scannedAt: number;
}

function getSafeHttpUrl(raw: string): string | null {
  const trimmed = raw.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

function loadHistory(): ScanRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ScanRecord[]) : [];
  } catch {
    return [];
  }
}

export const QrCodeScannerTool: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanLoopRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraRequestIdRef = useRef(0);
  const copiedTimerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  const [cameraActive, setCameraActive] = useState(false);
  const [startingCamera, setStartingCamera] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState('');
  const [decodedText, setDecodedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<ScanRecord[]>(() => loadHistory());

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  const stopCamera = useCallback(() => {
    cameraRequestIdRef.current += 1;
    if (scanLoopRef.current !== null) {
      window.clearInterval(scanLoopRef.current);
      scanLoopRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setStartingCamera(false);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      stopCamera();
    };
  }, [stopCamera]);

  const recordDecodedValue = useCallback((value: string) => {
    const clean = value.trim();
    if (!clean) return;
    setDecodedText(clean);
    setCameraError('');
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.text !== clean);
      return [{ id: `${Date.now()}`, text: clean, scannedAt: Date.now() }, ...filtered].slice(
        0,
        10
      );
    });
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(120);
      }
    } catch {
      // Ignore unsupported vibrate
    }
  }, []);

  const startCamera = useCallback(
    async (mode: 'environment' | 'user' = facingMode) => {
      stopCamera();
      const reqId = ++cameraRequestIdRef.current;
      setCameraError('');

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== 'function'
      ) {
        setCameraError(
          'Camera access is not supported in this browser. You can still scan using a QR image file below.'
        );
        return;
      }

      setStartingCamera(true);
      try {
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: mode },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false,
          });
        } catch {
          // Fallback to any available video camera
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
        }

        if (!isMountedRef.current || reqId !== cameraRequestIdRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        if (!videoRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
          setStartingCamera(false);
          return;
        }

        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        await videoRef.current.play();

        if (!isMountedRef.current || reqId !== cameraRequestIdRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          if (streamRef.current === stream) streamRef.current = null;
          return;
        }

        setCameraActive(true);
        setStartingCamera(false);

        scanLoopRef.current = window.setInterval(() => {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (!video || !canvas) return;
          if (video.readyState < video.HAVE_ENOUGH_DATA) return;

          const width = video.videoWidth;
          const height = video.videoHeight;
          if (!width || !height) return;

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          if (!ctx) return;

          ctx.drawImage(video, 0, 0, width, height);
          const imageData = ctx.getImageData(0, 0, width, height);
          const code = jsQR(imageData.data, width, height, {
            inversionAttempts: 'attemptBoth',
          });

          if (code && code.data) {
            recordDecodedValue(code.data);
            stopCamera();
          }
        }, 160);
      } catch (err) {
        if (!isMountedRef.current || reqId !== cameraRequestIdRef.current) return;
        stopCamera();
        const message =
          err instanceof Error && err.name === 'NotAllowedError'
            ? 'Camera permission was denied. Allow camera access in browser/phone settings or upload a QR image below.'
            : err instanceof Error && err.name === 'NotFoundError'
              ? 'No camera device found. Upload a QR code image file to decode it offline.'
              : 'Unable to start device camera. Check camera permissions or upload a QR image below.';
        setCameraError(message);
      }
    },
    [facingMode, recordDecodedValue, stopCamera]
  );

  const handleSwitchCamera = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
    if (cameraActive) {
      void startCamera(nextMode);
    }
  };

  const handleScanImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const canvas = canvasRef.current || document.createElement('canvas');
        const maxDim = 1600;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setCameraError('Could not read the selected image.');
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, canvas.width, canvas.height, {
          inversionAttempts: 'attemptBoth',
        });
        if (code && code.data) {
          recordDecodedValue(code.data);
          stopCamera();
        } else {
          setCameraError('No QR code found in the selected image. Try a clearer image.');
        }
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setCameraError('Could not load the selected image file.');
    };
    img.src = url;
  };

  const handleCopyText = async (textToCopy: string) => {
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = window.setTimeout(() => {
        copiedTimerRef.current = null;
        setCopied(false);
      }, 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const safeUrl = getSafeHttpUrl(decodedText);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Column: Camera Viewfinder & Controls */}
      <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Camera QR Scanner
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Point your camera at a QR code to decode it offline
            </p>
          </div>

          <button
            type="button"
            onClick={handleSwitchCamera}
            aria-label="Switch front or rear camera"
            className="min-h-[38px] px-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:border-accent-400 transition cursor-pointer"
          >
            <SwitchCamera className="h-4 w-4 text-accent-600 dark:text-accent-300" />
            <span>{facingMode === 'environment' ? 'Rear Cam' : 'Front Cam'}</span>
          </button>
        </div>

        {/* Camera Frame */}
        <div className="relative overflow-hidden rounded-3xl bg-[#111311] aspect-[4/3] flex items-center justify-center border border-black/10 dark:border-white/10">
          <video
            ref={videoRef}
            muted
            playsInline
            className={`h-full w-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
          />
          <canvas ref={canvasRef} className="hidden" />

          {cameraActive && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-48 w-48 sm:h-56 sm:w-56 rounded-3xl border-2 border-accent-300 shadow-[0_0_0_9999px_rgba(0,0,0,0.38)]" />
            </div>
          )}

          {!cameraActive && (
            <div className="p-6 text-center space-y-3 max-w-xs">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-white/10 text-accent-300 flex items-center justify-center">
                <ScanLine className="h-7 w-7" />
              </div>
              <p className="text-sm font-bold text-white">
                {startingCamera ? 'Starting Camera...' : 'Camera Standby'}
              </p>
              <p className="text-xs text-white/70">
                Tap Start Camera to scan with your device camera, or choose an image containing a QR code.
              </p>
            </div>
          )}
        </div>

        {cameraError && (
          <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 p-3.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
            {cameraError}
          </div>
        )}

        {/* Camera Action Buttons */}
        <div className="flex flex-wrap gap-2.5">
          {!cameraActive ? (
            <button
              type="button"
              disabled={startingCamera}
              onClick={() => void startCamera(facingMode)}
              className="flex-1 min-h-[48px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-60 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer"
            >
              <Camera className="h-4 w-4" />
              <span>{startingCamera ? 'Opening Camera...' : decodedText ? 'Scan Again' : 'Start Camera'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#111311] dark:bg-[#F4F6F3] text-white dark:text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer"
            >
              <CameraOff className="h-4 w-4" />
              <span>Stop Camera</span>
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleScanImageFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[48px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
          >
            <ImageUp className="h-4 w-4 text-accent-600 dark:text-accent-300" />
            <span>Scan Image</span>
          </button>
        </div>
      </div>

      {/* Right Column: Extracted Result & Recent Scans */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Decoded Output
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                {safeUrl ? 'Website URL detected' : decodedText ? 'Plain text detected' : 'Waiting for scan'}
              </p>
            </div>
            {decodedText && (
              <button
                type="button"
                onClick={() => setDecodedText('')}
                className="text-xs font-bold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {!decodedText ? (
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-6 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
              Once a QR code is detected, its extracted text or URL will appear here.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 border border-accent-400/60 p-4">
                <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] break-all whitespace-pre-wrap select-all">
                  {decodedText}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleCopyText(decodedText)}
                  className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Result</span>
                    </>
                  )}
                </button>

                {safeUrl && (
                  <a
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open URL</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Recent Scans (saved locally) */}
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Recent Scans ({history.length})
            </h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs font-bold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-xs text-[#646A63] dark:text-[#9BA399]">
              Your scanned QR results are stored locally on this device.
            </p>
          ) : (
            <div className="max-h-56 overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06]">
              {history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDecodedText(item.text)}
                  className="w-full py-2.5 text-left flex items-center justify-between gap-2 hover:opacity-80 transition cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#111311] dark:text-[#F4F6F3] truncate flex-1">
                    {item.text}
                  </span>
                  <span className="text-[11px] font-bold text-accent-600 dark:text-accent-300 shrink-0">
                    View
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
