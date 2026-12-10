import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, RotateCcw } from 'lucide-react';

type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

interface ColorThemePreset {
  id: string;
  label: string;
  fg: string;
  bg: string;
}

const COLOR_PRESETS: ColorThemePreset[] = [
  { id: 'classic', label: 'Classic', fg: '#111311', bg: '#FFFFFF' },
  { id: 'lime', label: 'Forest Lime', fg: '#1E2D10', bg: '#ECF8D8' },
  { id: 'indigo', label: 'Midnight', fg: '#1E1B4B', bg: '#EEF2FF' },
  { id: 'inverted', label: 'Dark Card', fg: '#9CE23F', bg: '#111311' },
];

const SIZE_OPTIONS = [256, 512, 1024] as const;

const SAMPLE_PRESETS = [
  { label: 'Website URL', value: 'https://example.com' },
  { label: 'Email', value: 'mailto:hello@example.com' },
  { label: 'Phone', value: 'tel:+919876543210' },
  { label: 'Text Note', value: 'Hello from ALL IN ONE APP' },
];

export const QrCodeGeneratorTool: React.FC = () => {
  const [content, setContent] = useState('https://example.com');
  const [size, setSize] = useState<(typeof SIZE_OPTIONS)[number]>(512);
  const [ecLevel, setEcLevel] = useState<ErrorCorrectionLevel>('M');
  const [fgColor, setFgColor] = useState('#111311');
  const [bgColor, setBgColor] = useState('#FFFFFF');

  const [previewDataUrl, setPreviewDataUrl] = useState('');
  const [svgMarkup, setSvgMarkup] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [copiedImg, setCopiedImg] = useState(false);
  const statusTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let active = true;
    const trimmed = content.trim();

    if (!trimmed) {
      setPreviewDataUrl('');
      setSvgMarkup('');
      setErrorMsg('');
      return;
    }

    const generate = async () => {
      try {
        const [dataUrl, svg] = await Promise.all([
          QRCode.toDataURL(trimmed, {
            width: size,
            margin: 2,
            errorCorrectionLevel: ecLevel,
            color: {
              dark: fgColor,
              light: bgColor,
            },
          }),
          QRCode.toString(trimmed, {
            type: 'svg',
            width: size,
            margin: 2,
            errorCorrectionLevel: ecLevel,
            color: {
              dark: fgColor,
              light: bgColor,
            },
          }),
        ]);
        if (!active) return;
        setPreviewDataUrl(dataUrl);
        setSvgMarkup(svg);
        setErrorMsg('');
      } catch (err) {
        if (!active) return;
        setPreviewDataUrl('');
        setSvgMarkup('');
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Unable to encode this text. Try shortening the input.'
        );
      }
    };

    void generate();
    return () => {
      active = false;
    };
  }, [content, size, ecLevel, fgColor, bgColor]);

  const showTempStatus = (msg: string) => {
    setStatusMsg(msg);
    if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => {
      statusTimerRef.current = null;
      setStatusMsg('');
    }, 3000);
  };

  const buildFileName = (ext: 'png' | 'svg') => {
    const cleanSlug = content
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 24)
      .toLowerCase();
    return `qr-${cleanSlug || 'code'}-${size}px.${ext}`;
  };

  const handleDownloadPng = () => {
    if (!previewDataUrl) return;
    const link = document.createElement('a');
    link.href = previewDataUrl;
    link.download = buildFileName('png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showTempStatus(`Saved ${buildFileName('png')}`);
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const fileName = buildFileName('svg');
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    showTempStatus(`Saved ${fileName}`);
  };

  const handleCopyImage = async () => {
    if (!previewDataUrl) return;
    try {
      const res = await fetch(previewDataUrl);
      const blob = await res.blob();
      if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopiedImg(true);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => {
          copyTimerRef.current = null;
          setCopiedImg(false);
        }, 2000);
        return;
      }
    } catch {
      // Fallback below
    }
    handleDownloadPng();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Column: Text / URL Input & Customization */}
      <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="qr-text-input"
              className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
            >
              Text or Website URL
            </label>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                {content.length} / 1000
              </span>
              {content && (
                <button
                  type="button"
                  onClick={() => setContent('')}
                  className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] hover:text-rose-600 dark:hover:text-rose-400 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          <textarea
            id="qr-text-input"
            rows={4}
            maxLength={1000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter a URL (https://...) or any text to convert into a QR code"
            className="w-full p-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.05] dark:border-white/[0.08] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:border-accent-400 focus:outline-none resize-y transition"
          />

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-semibold text-[#646A63] dark:text-[#9BA399] mr-1">
              Examples:
            </span>
            {SAMPLE_PRESETS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => setContent(sample.value)}
                className="min-h-[30px] px-2.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white transition cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Color Style Presets + Pickers */}
        <div className="pt-3 border-t border-black/[0.05] dark:border-white/[0.06] space-y-3">
          <span className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3]">
            QR Color Style
          </span>
          <div className="flex flex-wrap gap-2">
            {COLOR_PRESETS.map((preset) => {
              const active =
                fgColor.toUpperCase() === preset.fg.toUpperCase() &&
                bgColor.toUpperCase() === preset.bg.toUpperCase();
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setFgColor(preset.fg);
                    setBgColor(preset.bg);
                  }}
                  className={`min-h-[38px] px-3 rounded-2xl text-xs font-bold inline-flex items-center gap-2 border transition cursor-pointer ${
                    active
                      ? 'bg-accent-100 dark:bg-accent-900 border-accent-400 text-accent-700 dark:text-accent-300'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: preset.fg }}
                  />
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <label className="flex items-center justify-between rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-2.5 cursor-pointer">
              <span className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3]">
                Foreground
              </span>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="h-7 w-9 rounded-lg border-0 bg-transparent cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-2.5 cursor-pointer">
              <span className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3]">
                Background
              </span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-7 w-9 rounded-lg border-0 bg-transparent cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Image Size & Error Correction */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-black/[0.05] dark:border-white/[0.06]">
          <div>
            <span className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3] mb-2">
              Export Size
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSize(opt)}
                  className={`min-h-[38px] rounded-xl text-xs font-bold font-mono-tabular transition cursor-pointer ${
                    size === opt
                      ? 'bg-accent-300 text-[#111311]'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  {opt}px
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3] mb-2">
              Error Correction
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {(['L', 'M', 'Q', 'H'] as ErrorCorrectionLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setEcLevel(lvl)}
                  className={`min-h-[38px] rounded-xl text-xs font-bold font-mono-tabular transition cursor-pointer ${
                    ecLevel === lvl
                      ? 'bg-accent-300 text-[#111311]'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Live QR Preview & Download Actions */}
      <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Live QR Preview
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Generated offline · Ready to scan & save
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[11px] font-mono-tabular font-bold text-[#646A63] dark:text-[#9BA399]">
            {size} × {size}
          </span>
        </div>

        <div className="rounded-3xl bg-[#F4F5F2] dark:bg-[#1E221D] p-6 flex items-center justify-center min-h-[260px]">
          {errorMsg ? (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 text-center max-w-xs">
              {errorMsg}
            </p>
          ) : !previewDataUrl ? (
            <div className="text-center space-y-2">
              <QrCode className="h-10 w-10 mx-auto text-[#9BA399]" />
              <p className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
                Enter text or a URL on the left to generate your QR code.
              </p>
            </div>
          ) : (
            <div
              className="p-3 rounded-2xl shadow-md border border-black/10 dark:border-white/10"
              style={{ backgroundColor: bgColor }}
            >
              <img
                src={previewDataUrl}
                alt="Generated QR code"
                className="w-52 h-52 sm:w-56 sm:h-56 object-contain rounded-lg"
              />
            </div>
          )}
        </div>

        {statusMsg && (
          <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 px-3.5 py-2.5 text-xs font-bold text-accent-700 dark:text-accent-300 text-center">
            {statusMsg}
          </div>
        )}

        <div className="space-y-2.5">
          <button
            type="button"
            disabled={!previewDataUrl}
            onClick={handleDownloadPng}
            className="w-full min-h-[48px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-40 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download PNG Image</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={!svgMarkup}
              onClick={handleDownloadSvg}
              className="min-h-[44px] px-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] disabled:opacity-40 text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save SVG</span>
            </button>

            <button
              type="button"
              disabled={!previewDataUrl}
              onClick={handleCopyImage}
              className="min-h-[44px] px-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] disabled:opacity-40 text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer"
            >
              {copiedImg ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Image</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
