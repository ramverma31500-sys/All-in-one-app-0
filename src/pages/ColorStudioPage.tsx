import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Blend,
  Check,
  Copy,
  Heart,
  Layers,
  Palette,
  Pipette,
  Plus,
  RefreshCw,
  Shuffle,
  Sparkles,
  SunMoon,
  Trash2,
  X,
} from 'lucide-react';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import {
  clamp,
  copyColorCode,
  detectAndParseColor,
  FavoriteColorRecord,
  formatHslString,
  formatRgbString,
  generateLightAndDarkShades,
  generatePalette,
  generateRandomHex,
  getContrastRatio,
  hexToHsl,
  hexToRgb,
  HslColor,
  hslToHex,
  hsvToHex,
  isLightColor,
  loadFavoriteColors,
  mixColors,
  normalizeHex,
  PaletteHarmonyType,
  parseHexStrict,
  parseHslStrict,
  parseRgbStrict,
  RgbColor,
  rgbToHex,
  rgbToHsl,
  rgbToHsv,
  saveFavoriteColors,
} from '../utils/colorStudio';

type StudioToolId =
  | 'hub'
  | 'picker'
  | 'palette'
  | 'gradient'
  | 'mixer'
  | 'shades'
  | 'converter'
  | 'random'
  | 'favorites';

interface ToolCardMeta {
  id: Exclude<StudioToolId, 'hub'>;
  name: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconClass: string;
}

const STUDIO_CARDS: ToolCardMeta[] = [
  {
    id: 'picker',
    name: 'Color Picker',
    subtitle: 'Visual canvas, HEX, RGB & HSL',
    Icon: Pipette,
    iconClass: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  },
  {
    id: 'palette',
    name: 'Palette Generator',
    subtitle: 'Complementary, triadic & mono',
    Icon: Palette,
    iconClass: 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300',
  },
  {
    id: 'gradient',
    name: 'Gradient Maker',
    subtitle: 'Multi-stop linear & radial CSS',
    Icon: Layers,
    iconClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  {
    id: 'mixer',
    name: 'Color Mixer',
    subtitle: 'Blend two colors by ratio',
    Icon: Blend,
    iconClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  {
    id: 'shades',
    name: 'Color Shades',
    subtitle: 'Light tints & dark shade steps',
    Icon: SunMoon,
    iconClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  {
    id: 'converter',
    name: 'Color Converter',
    subtitle: 'Convert HEX, RGB & HSL live',
    Icon: ArrowLeftRight,
    iconClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    id: 'random',
    name: 'Random Colors',
    subtitle: 'Vibrant, pastel & deep generator',
    Icon: Shuffle,
    iconClass: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  {
    id: 'favorites',
    name: 'Favorite Colors',
    subtitle: 'Saved offline color library',
    Icon: Heart,
    iconClass: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300',
  },
];

const HARMONY_OPTIONS: { id: PaletteHarmonyType; label: string }[] = [
  { id: 'complementary', label: 'Complementary' },
  { id: 'analogous', label: 'Analogous' },
  { id: 'triadic', label: 'Triadic' },
  { id: 'split-complementary', label: 'Split' },
  { id: 'tetradic', label: 'Tetradic' },
  { id: 'monochromatic', label: 'Shades' },
];

const PRESET_SWATCHES = [
  '#9CE23F',
  '#111311',
  '#2563EB',
  '#7C3AED',
  '#EC4899',
  '#EF4444',
  '#F59E0B',
  '#10B981',
  '#06B6D4',
  '#FFFFFF',
];

type RandomMood = 'all' | 'vibrant' | 'pastel' | 'deep';

interface EyeDropperResult {
  sRGBHex: string;
}

interface EyeDropperApi {
  open: () => Promise<EyeDropperResult>;
}

export const ColorStudioPage: React.FC = () => {
  const [activeTool, setActiveTool] = useState<StudioToolId>('hub');
  useRegisterBackHandler(activeTool !== 'hub', () => setActiveTool('hub'));

  // Primary active studio color
  const [activeHex, setActiveHex] = useState<string>('#9CE23F');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Favorites saved offline in localStorage
  const [favorites, setFavorites] = useState<FavoriteColorRecord[]>(() => loadFavoriteColors());

  // Palette tool state
  const [harmony, setHarmony] = useState<PaletteHarmonyType>('analogous');

  // Gradient maker state
  const [gradientType, setGradientType] = useState<'linear' | 'radial'>('linear');
  const [gradientAngle, setGradientAngle] = useState<number>(135);
  const [gradientStops, setGradientStops] = useState<string[]>(['#9CE23F', '#10B981', '#2563EB']);

  // Color mixer state
  const [mixColorA, setMixColorA] = useState<string>('#9CE23F');
  const [mixColorB, setMixColorB] = useState<string>('#7C3AED');
  const [mixRatio, setMixRatio] = useState<number>(50);

  // Converter input state
  const [convQuickInput, setConvQuickInput] = useState<string>('');
  const [convDetectedLabel, setConvDetectedLabel] = useState<string>('');
  const [convQuickError, setConvQuickError] = useState<string>('');
  const [convHexInput, setConvHexInput] = useState<string>('#9CE23F');
  const [convRgbInput, setConvRgbInput] = useState<string>('156, 226, 63');
  const [convHslInput, setConvHslInput] = useState<string>('86, 74%, 57%');
  const [convHexError, setConvHexError] = useState<string>('');
  const [convRgbError, setConvRgbError] = useState<string>('');
  const [convHslError, setConvHslError] = useState<string>('');

  // Random generator state
  const [randomMood, setRandomMood] = useState<RandomMood>('all');
  const [randomHeroHex, setRandomHeroHex] = useState<string>(() => generateRandomHex('vibrant'));
  const [randomBatch, setRandomBatch] = useState<string[]>(() =>
    Array.from({ length: 6 }, () => generateRandomHex('all'))
  );

  // Picker 2D SV Canvas interaction refs
  const svCanvasRef = useRef<HTMLDivElement | null>(null);
  const isDraggingSvRef = useRef(false);

  const eyeDropperSupported =
    typeof window !== 'undefined' &&
    'EyeDropper' in (window as unknown as Record<string, unknown>);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const syncConverterInputsFromHex = useCallback((hex: string) => {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb);
    setConvHexInput(hex);
    setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
    setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
    setConvHexError('');
    setConvRgbError('');
    setConvHslError('');
  }, []);

  const applyStudioColor = useCallback(
    (hex: string) => {
      const normalized = normalizeHex(hex);
      if (!normalized) return;
      setActiveHex(normalized);
      syncConverterInputsFromHex(normalized);
    },
    [syncConverterInputsFromHex]
  );

  const handleCopy = useCallback(async (text: string, keyId: string) => {
    const ok = await copyColorCode(text);
    if (!ok) return;
    setCopiedKey(keyId);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopiedKey((curr) => (curr === keyId ? null : curr));
    }, 1800);
  }, []);

  const isFavoriteHex = useCallback(
    (hex: string) => {
      const normalized = normalizeHex(hex) || hex.toUpperCase();
      return favorites.some((f) => f.hex.toUpperCase() === normalized);
    },
    [favorites]
  );

  const toggleFavoriteHex = useCallback((hex: string) => {
    const normalized = normalizeHex(hex);
    if (!normalized) return;
    setFavorites((prev) => {
      const exists = prev.some((item) => item.hex.toUpperCase() === normalized);
      const next = exists
        ? prev.filter((item) => item.hex.toUpperCase() !== normalized)
        : [
            {
              id: `fav_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              hex: normalized,
              createdAt: Date.now(),
            },
            ...prev,
          ];
      saveFavoriteColors(next);
      return next;
    });
  }, []);

  const clearAllFavorites = useCallback(() => {
    setFavorites([]);
    saveFavoriteColors([]);
  }, []);

  // Derived color formats for active studio color
  const activeRgb: RgbColor = useMemo(() => hexToRgb(activeHex), [activeHex]);
  const activeHsl: HslColor = useMemo(() => rgbToHsl(activeRgb), [activeRgb]);
  const activeHsv = useMemo(() => rgbToHsv(activeRgb), [activeRgb]);
  const activeRgbStr = useMemo(() => formatRgbString(activeRgb), [activeRgb]);
  const activeHslStr = useMemo(() => formatHslString(activeHsl), [activeHsl]);
  const activeIsLight = useMemo(() => isLightColor(activeHex), [activeHex]);

  // 2D SV Board pointer handler
  const updateFromSvPointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = svCanvasRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const s = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
      const v = clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
      applyStudioColor(hsvToHex({ h: activeHsv.h, s, v }));
    },
    [activeHsv.h, applyStudioColor]
  );

  const handleEyeDropper = async () => {
    if (!eyeDropperSupported) return;
    try {
      const EyeDropperCtor = (
        window as unknown as { EyeDropper: new () => EyeDropperApi }
      ).EyeDropper;
      const dropper = new EyeDropperCtor();
      const result = await dropper.open();
      if (result?.sRGBHex) {
        applyStudioColor(result.sRGBHex);
      }
    } catch {
      // User cancelled EyeDropper
    }
  };

  // Palette list
  const paletteColors = useMemo(
    () => generatePalette(activeHex, harmony),
    [activeHex, harmony]
  );

  // Gradient CSS
  const gradientCssValue = useMemo(() => {
    const stops = gradientStops.join(', ');
    if (gradientType === 'radial') {
      return `radial-gradient(circle, ${stops})`;
    }
    return `linear-gradient(${gradientAngle}deg, ${stops})`;
  }, [gradientType, gradientAngle, gradientStops]);

  // Mixed Color
  const mixedHex = useMemo(
    () => mixColors(mixColorA, mixColorB, mixRatio),
    [mixColorA, mixColorB, mixRatio]
  );
  const mixedRgb = useMemo(() => hexToRgb(mixedHex), [mixedHex]);
  const mixedHsl = useMemo(() => rgbToHsl(mixedRgb), [mixedRgb]);

  // Light & Dark Shades
  const shadeSteps = useMemo(() => generateLightAndDarkShades(activeHex), [activeHex]);

  // Converter Handlers
  const handleConverterQuickChange = (val: string) => {
    setConvQuickInput(val);
    if (!val.trim()) {
      setConvDetectedLabel('');
      setConvQuickError('');
      return;
    }
    const detected = detectAndParseColor(val);
    if (detected) {
      setActiveHex(detected.hex);
      setConvHexInput(detected.hex);
      setConvRgbInput(`${detected.rgb.r}, ${detected.rgb.g}, ${detected.rgb.b}`);
      setConvHslInput(`${detected.hsl.h}, ${detected.hsl.s}%, ${detected.hsl.l}%`);
      setConvHexError('');
      setConvRgbError('');
      setConvHslError('');
      setConvQuickError('');
      setConvDetectedLabel(`Detected ${detected.detectedFormat}`);
    } else {
      setConvDetectedLabel('');
      setConvQuickError('Paste a valid HEX (#9CE23F), RGB (156, 226, 63), or HSL (86, 74%, 57%)');
    }
  };

  const handleConverterHexChange = (val: string) => {
    setConvHexInput(val);
    const parsed = parseHexStrict(val);
    if (parsed.value) {
      const rgb = hexToRgb(parsed.value);
      const hsl = rgbToHsl(rgb);
      setActiveHex(parsed.value);
      setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
      setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
      setConvHexError('');
      setConvRgbError('');
      setConvHslError('');
    } else {
      setConvHexError(parsed.error || 'Enter a valid HEX code');
    }
  };

  const handleConverterRgbChange = (val: string) => {
    setConvRgbInput(val);
    const parsed = parseRgbStrict(val);
    if (parsed.value) {
      const hex = rgbToHex(parsed.value);
      const hsl = rgbToHsl(parsed.value);
      setActiveHex(hex);
      setConvHexInput(hex);
      setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
      setConvHexError('');
      setConvRgbError('');
      setConvHslError('');
    } else {
      setConvRgbError(parsed.error || 'Enter R, G, B values between 0 and 255');
    }
  };

  const handleConverterRgbChannelChange = (channel: keyof RgbColor, rawValue: number) => {
    const safeVal = Number.isFinite(rawValue) ? clamp(Math.round(rawValue), 0, 255) : 0;
    const nextRgb: RgbColor = {
      ...activeRgb,
      [channel]: safeVal,
    };
    const hex = rgbToHex(nextRgb);
    const hsl = rgbToHsl(nextRgb);
    setActiveHex(hex);
    setConvHexInput(hex);
    setConvRgbInput(`${nextRgb.r}, ${nextRgb.g}, ${nextRgb.b}`);
    setConvHslInput(`${hsl.h}, ${hsl.s}%, ${hsl.l}%`);
    setConvHexError('');
    setConvRgbError('');
    setConvHslError('');
  };

  const handleConverterHslChange = (val: string) => {
    setConvHslInput(val);
    const parsed = parseHslStrict(val);
    if (parsed.value) {
      const hex = hslToHex(parsed.value);
      const rgb = hexToRgb(hex);
      setActiveHex(hex);
      setConvHexInput(hex);
      setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
      setConvHexError('');
      setConvRgbError('');
      setConvHslError('');
    } else {
      setConvHslError(parsed.error || 'Enter H (0–360), S (0–100%), L (0–100%)');
    }
  };

  const handleConverterHslChannelChange = (channel: keyof HslColor, rawValue: number) => {
    const maxVal = channel === 'h' ? 360 : 100;
    const safeVal = Number.isFinite(rawValue) ? clamp(Math.round(rawValue), 0, maxVal) : 0;
    const nextHsl: HslColor = {
      ...activeHsl,
      [channel]: channel === 'h' ? safeVal % 360 : safeVal,
    };
    const hex = hslToHex(nextHsl);
    const rgb = hexToRgb(hex);
    setActiveHex(hex);
    setConvHexInput(hex);
    setConvRgbInput(`${rgb.r}, ${rgb.g}, ${rgb.b}`);
    setConvHslInput(`${nextHsl.h}, ${nextHsl.s}%, ${nextHsl.l}%`);
    setConvHexError('');
    setConvRgbError('');
    setConvHslError('');
  };

  const handleRegenerateRandom = (mood: RandomMood = randomMood) => {
    setRandomHeroHex(generateRandomHex(mood));
    setRandomBatch(Array.from({ length: 6 }, () => generateRandomHex(mood)));
  };

  // Reusable code copy row
  const renderCopyRow = (label: string, value: string, copyId: string) => {
    const copied = copiedKey === copyId;
    return (
      <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-2.5 flex items-center justify-between gap-2.5">
        <div className="min-w-0">
          <p className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]">{label}</p>
          <p className="text-xs sm:text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] truncate">
            {value}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleCopy(value, copyId)}
          aria-label={`Copy ${label}`}
          className={`shrink-0 min-h-[36px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${
            copied
              ? 'bg-accent-300 text-[#111311]'
              : 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] border border-black/[0.06] dark:border-white/10'
          }`}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    );
  };

  // Hub View
  if (activeTool === 'hub') {
    return (
      <div className="space-y-5">
        {/* Hero Live Color Preview Card */}
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div
                className="h-16 w-16 shrink-0 rounded-2xl shadow-md border border-black/10 dark:border-white/15 flex items-center justify-center"
                style={{ backgroundColor: activeHex }}
              >
                <Palette
                  className={`h-7 w-7 ${activeIsLight ? 'text-[#111311]' : 'text-white'}`}
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
                  100% Offline Color Tools · {favorites.length} Saved
                </p>
                <h1 className="mt-0.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                  Color Studio
                </h1>
                <p className="mt-0.5 text-xs sm:text-sm font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate">
                  Active: {activeHex} · {activeRgbStr}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => applyStudioColor(generateRandomHex('vibrant'))}
                className="min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:bg-[#EAECE6] dark:hover:bg-[#262C24] active:scale-95 transition cursor-pointer"
              >
                <Shuffle className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                <span>Random</span>
              </button>
              <button
                type="button"
                onClick={() => toggleFavoriteHex(activeHex)}
                aria-label="Favorite active color"
                className={`h-[42px] w-[42px] rounded-2xl flex items-center justify-center transition active:scale-95 cursor-pointer ${
                  isFavoriteHex(activeHex)
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isFavoriteHex(activeHex) ? 'fill-current' : ''}`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Studio Tool Options Grid */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {STUDIO_CARDS.map((card, idx) => {
            const Icon = card.Icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.025, duration: 0.2 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTool(card.id)}
                className="group rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/70 transition cursor-pointer flex flex-col justify-between min-h-[144px]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`h-11 w-11 rounded-2xl flex items-center justify-center ${card.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {card.id === 'favorites' && favorites.length > 0 && (
                    <span className="rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 px-2 py-0.5 text-[11px] font-extrabold font-mono-tabular">
                      {favorites.length}
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <h2 className="text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                    {card.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] line-clamp-2">
                    {card.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Option Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => setActiveTool('hub')}
          className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Color Studio</span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-0.5">
          {STUDIO_CARDS.map((item) => {
            const active = activeTool === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTool(item.id)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? 'bg-accent-300 text-[#111311] shadow-xs'
                    : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.05] dark:border-white/[0.08]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. COLOR PICKER (HEX, RGB, HSL, RANDOM, FAVORITE, COPY) */}
      {activeTool === 'picker' && (
        <div className="space-y-5">
          <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
            {/* Live Preview Banner */}
            <div
              className="rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 border border-black/10 dark:border-white/10 transition-colors"
              style={{ backgroundColor: activeHex }}
            >
              <div className={activeIsLight ? 'text-[#111311]' : 'text-white'}>
                <p className="text-xs font-bold opacity-80">Live Color Preview</p>
                <p className="mt-0.5 text-2xl sm:text-3xl font-extrabold font-mono-tabular">
                  {activeHex}
                </p>
                <p className="mt-1 text-xs font-semibold opacity-85 font-mono-tabular">
                  {activeRgbStr} · {activeHslStr}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyStudioColor(generateRandomHex('all'))}
                  className="min-h-[40px] px-3.5 rounded-xl bg-black/20 hover:bg-black/30 backdrop-blur-xs text-white text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Random</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavoriteHex(activeHex)}
                  aria-label="Toggle favorite color"
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer ${
                    isFavoriteHex(activeHex)
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'bg-black/20 hover:bg-black/30 backdrop-blur-xs text-white'
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${isFavoriteHex(activeHex) ? 'fill-current' : ''}`}
                  />
                  <span>{isFavoriteHex(activeHex) ? 'Saved' : 'Favorite'}</span>
                </button>
              </div>
            </div>

            {/* Interactive 2D Saturation / Brightness Board */}
            <div
              ref={svCanvasRef}
              onPointerDown={(e) => {
                isDraggingSvRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                updateFromSvPointer(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!isDraggingSvRef.current) return;
                updateFromSvPointer(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDraggingSvRef.current = false;
              }}
              onPointerCancel={() => {
                isDraggingSvRef.current = false;
              }}
              style={{ backgroundColor: `hsl(${activeHsv.h}, 100%, 50%)` }}
              className="relative h-52 sm:h-60 w-full rounded-2xl overflow-hidden cursor-crosshair touch-none select-none border border-black/10 dark:border-white/10"
              role="slider"
              aria-label="Pick saturation and brightness"
              aria-valuetext={activeHex}
            >
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to right, #FFFFFF, rgba(255,255,255,0))' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, #000000, rgba(0,0,0,0))' }}
              />
              {/* Thumb */}
              <div
                className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(0,0,0,0.45)]"
                style={{
                  left: `${activeHsv.s}%`,
                  top: `${100 - activeHsv.v}%`,
                  backgroundColor: activeHex,
                }}
              />
            </div>

            {/* Hue Slider & Native/EyeDropper Controls */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
                <span>Hue ({activeHsv.h}°)</span>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-1.5 text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer">
                    <input
                      type="color"
                      value={activeHex}
                      onChange={(e) => applyStudioColor(e.target.value)}
                      className="h-4 w-4 rounded border-0 bg-transparent p-0 cursor-pointer"
                      aria-label="System color picker"
                    />
                    <span>System Picker</span>
                  </label>
                  {eyeDropperSupported && (
                    <button
                      type="button"
                      onClick={() => void handleEyeDropper()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-1.5 text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                    >
                      <Pipette className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                      <span>Screen Pick</span>
                    </button>
                  )}
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={359}
                value={activeHsv.h}
                onChange={(e) =>
                  applyStudioColor(
                    hsvToHex({
                      h: Number(e.target.value),
                      s: activeHsv.s,
                      v: activeHsv.v,
                    })
                  )
                }
                aria-label="Hue angle"
                style={{
                  background:
                    'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)',
                }}
                className="w-full h-3.5 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Quick Swatches */}
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => applyStudioColor(swatch)}
                  aria-label={`Select color ${swatch}`}
                  className={`h-8 w-8 rounded-xl border transition active:scale-90 cursor-pointer ${
                    activeHex === swatch
                      ? 'ring-2 ring-accent-400 ring-offset-2 dark:ring-offset-[#151815] border-black/20'
                      : 'border-black/15 dark:border-white/20'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          </section>

          {/* Copy HEX, RGB & HSL + Fine Tune Sliders */}
          <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Color Codes &amp; Fine Sliders
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {renderCopyRow('HEX Color', activeHex, 'picker-hex')}
              {renderCopyRow('RGB Color', activeRgbStr, 'picker-rgb')}
              {renderCopyRow('HSL Color', activeHslStr, 'picker-hsl')}
            </div>

            {/* RGB & HSL Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-3">
                <p className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  RGB Channels
                </p>
                {(['r', 'g', 'b'] as const).map((channel) => (
                  <div key={channel} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold font-mono-tabular">
                      <span className="uppercase text-[#646A63] dark:text-[#9BA399]">{channel}</span>
                      <span>{activeRgb[channel]}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={255}
                      value={activeRgb[channel]}
                      onChange={(e) =>
                        applyStudioColor(
                          rgbToHex({ ...activeRgb, [channel]: Number(e.target.value) })
                        )
                      }
                      className="lime-range w-full h-1.5 rounded-full"
                      aria-label={`RGB ${channel.toUpperCase()}`}
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-3">
                <p className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  HSL Channels
                </p>
                {[
                  { key: 'h' as const, label: 'Hue', max: 360, unit: '°' },
                  { key: 's' as const, label: 'Saturation', max: 100, unit: '%' },
                  { key: 'l' as const, label: 'Lightness', max: 100, unit: '%' },
                ].map((item) => (
                  <div key={item.key} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold font-mono-tabular">
                      <span className="text-[#646A63] dark:text-[#9BA399]">{item.label}</span>
                      <span>
                        {activeHsl[item.key]}
                        {item.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={item.max}
                      value={activeHsl[item.key]}
                      onChange={(e) =>
                        applyStudioColor(
                          hslToHex({ ...activeHsl, [item.key]: Number(e.target.value) })
                        )
                      }
                      className="lime-range w-full h-1.5 rounded-full"
                      aria-label={`HSL ${item.label}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. COLOR PALETTE GENERATOR */}
      {activeTool === 'palette' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Color Palette Generator
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Generate harmonious palettes offline from any base color
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-2 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-2 text-xs font-bold cursor-pointer">
                <input
                  type="color"
                  value={activeHex}
                  onChange={(e) => applyStudioColor(e.target.value)}
                  className="h-5 w-5 rounded border-0 bg-transparent cursor-pointer"
                  aria-label="Palette base color"
                />
                <span className="font-mono-tabular">{activeHex}</span>
              </label>

              <button
                type="button"
                onClick={() => applyStudioColor(generateRandomHex('vibrant'))}
                className="min-h-[40px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Generate</span>
              </button>
            </div>
          </div>

          {/* Harmony Mode Selector */}
          <div className="flex flex-wrap gap-2">
            {HARMONY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHarmony(opt.id)}
                className={`min-h-[38px] px-3.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
                  harmony === opt.id
                    ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Connected Preview Strip */}
          <div className="h-24 w-full rounded-2xl overflow-hidden flex border border-black/10 dark:border-white/10 shadow-sm">
            {paletteColors.map((hex, idx) => (
              <div
                key={`${hex}-${idx}`}
                className="flex-1 h-full flex items-end justify-center p-2 transition-colors"
                style={{ backgroundColor: hex }}
              >
                <span
                  className={`text-[10px] sm:text-xs font-extrabold font-mono-tabular ${
                    isLightColor(hex) ? 'text-[#111311]' : 'text-white'
                  }`}
                >
                  {hex}
                </span>
              </div>
            ))}
          </div>

          {/* Palette Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {paletteColors.map((hex, idx) => {
              const rgbStr = formatRgbString(hexToRgb(hex));
              const hslStr = formatHslString(hexToHsl(hex));
              const fav = isFavoriteHex(hex);
              const copyId = `pal-${idx}-${hex}`;
              return (
                <div
                  key={`${hex}-${idx}`}
                  className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => applyStudioColor(hex)}
                      className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
                    >
                      <span
                        className="h-11 w-11 rounded-xl shrink-0 border border-black/10 dark:border-white/15 shadow-xs"
                        style={{ backgroundColor: hex }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                          {hex}
                        </p>
                        <p className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate">
                          {rgbStr}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFavoriteHex(hex)}
                      aria-label={`Favorite ${hex}`}
                      className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition cursor-pointer ${
                        fav
                          ? 'bg-rose-500 text-white'
                          : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399]'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopy(hex, `${copyId}-h`)}
                      className="flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                    >
                      {copiedKey === `${copyId}-h` ? 'Copied!' : 'Copy HEX'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopy(rgbStr, `${copyId}-r`)}
                      className="flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                    >
                      {copiedKey === `${copyId}-r` ? 'Copied!' : 'Copy RGB'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopy(hslStr, `${copyId}-l`)}
                      className="flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                    >
                      {copiedKey === `${copyId}-l` ? 'Copied!' : 'Copy HSL'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. GRADIENT MAKER */}
      {activeTool === 'gradient' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Gradient Maker
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Combine 2 or more colors into custom CSS gradients
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setGradientStops([
                  generateRandomHex('vibrant'),
                  generateRandomHex('vibrant'),
                  ...(gradientStops.length > 2 ? [generateRandomHex('vibrant')] : []),
                ])
              }
              className="min-h-[40px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Random Gradient</span>
            </button>
          </div>

          {/* Live Gradient Preview */}
          <div
            className="h-44 sm:h-52 w-full rounded-2xl border border-black/10 dark:border-white/10 shadow-inner"
            style={{ background: gradientCssValue }}
          />

          {/* Type & Angle Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]">
              {(['linear', 'radial'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setGradientType(t)}
                  className={`min-h-[36px] px-4 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                    gradientType === t
                      ? 'bg-accent-300 text-[#111311]'
                      : 'text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {gradientType === 'linear' && (
              <div className="flex-1 min-w-[200px] flex items-center gap-3">
                <span className="text-xs font-bold font-mono-tabular text-[#646A63] dark:text-[#9BA399] whitespace-nowrap">
                  Angle {gradientAngle}°
                </span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={gradientAngle}
                  onChange={(e) => setGradientAngle(Number(e.target.value))}
                  className="lime-range flex-1 h-1.5 rounded-full"
                  aria-label="Gradient angle"
                />
              </div>
            )}
          </div>

          {/* Color Stops */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Color Stops ({gradientStops.length})
              </p>
              {gradientStops.length < 6 && (
                <button
                  type="button"
                  onClick={() =>
                    setGradientStops((prev) => [...prev, generateRandomHex('vibrant')])
                  }
                  className="min-h-[34px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Color</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {gradientStops.map((stopHex, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <label className="flex items-center gap-2.5 cursor-pointer min-w-0">
                    <input
                      type="color"
                      value={stopHex}
                      onChange={(e) => {
                        const next = [...gradientStops];
                        next[index] = e.target.value.toUpperCase();
                        setGradientStops(next);
                      }}
                      className="h-8 w-8 rounded-lg border-0 bg-transparent cursor-pointer shrink-0"
                      aria-label={`Gradient stop ${index + 1}`}
                    />
                    <span className="text-xs font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                      {stopHex}
                    </span>
                  </label>

                  {gradientStops.length > 2 && (
                    <button
                      type="button"
                      onClick={() =>
                        setGradientStops((prev) => prev.filter((_, i) => i !== index))
                      }
                      aria-label={`Remove stop ${index + 1}`}
                      className="h-8 w-8 rounded-xl text-[#646A63] hover:text-red-500 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {renderCopyRow('CSS Gradient Code', `background: ${gradientCssValue};`, 'grad-css')}
        </section>
      )}

      {/* 4. COLOR MIXER */}
      {activeTool === 'mixer' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Color Mixer
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Blend two colors together at any ratio to create a new shade
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 flex items-center justify-between gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="color"
                  value={mixColorA}
                  onChange={(e) => setMixColorA(e.target.value.toUpperCase())}
                  className="h-11 w-11 rounded-xl border-0 bg-transparent cursor-pointer"
                  aria-label="First mix color"
                />
                <div>
                  <p className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]">
                    Color 1 ({100 - mixRatio}%)
                  </p>
                  <p className="text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {mixColorA}
                  </p>
                </div>
              </label>
              <button
                type="button"
                onClick={() => setMixColorA(generateRandomHex('vibrant'))}
                aria-label="Random Color 1"
                className="h-9 w-9 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#646A63] dark:text-[#9BA399] cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 flex items-center justify-between gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="color"
                  value={mixColorB}
                  onChange={(e) => setMixColorB(e.target.value.toUpperCase())}
                  className="h-11 w-11 rounded-xl border-0 bg-transparent cursor-pointer"
                  aria-label="Second mix color"
                />
                <div>
                  <p className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]">
                    Color 2 ({mixRatio}%)
                  </p>
                  <p className="text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {mixColorB}
                  </p>
                </div>
              </label>
              <button
                type="button"
                onClick={() => setMixColorB(generateRandomHex('vibrant'))}
                aria-label="Random Color 2"
                className="h-9 w-9 rounded-xl bg-white dark:bg-[#151815] flex items-center justify-center text-[#646A63] dark:text-[#9BA399] cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
              <span>Mix Balance</span>
              <span className="font-mono-tabular">
                {100 - mixRatio}% / {mixRatio}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={mixRatio}
              onChange={(e) => setMixRatio(Number(e.target.value))}
              className="lime-range w-full h-2 rounded-full"
              aria-label="Color mix ratio"
            />
          </div>

          {/* Mixed Result Preview */}
          <div
            className="rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 border border-black/10 dark:border-white/10"
            style={{ backgroundColor: mixedHex }}
          >
            <div className={isLightColor(mixedHex) ? 'text-[#111311]' : 'text-white'}>
              <p className="text-xs font-bold opacity-80">Mixed Color Result</p>
              <p className="mt-0.5 text-2xl font-extrabold font-mono-tabular">{mixedHex}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyStudioColor(mixedHex)}
                className="min-h-[38px] px-3 rounded-xl bg-black/20 text-white text-xs font-bold cursor-pointer"
              >
                Use in Picker
              </button>
              <button
                type="button"
                onClick={() => toggleFavoriteHex(mixedHex)}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                  isFavoriteHex(mixedHex)
                    ? 'bg-rose-500 text-white'
                    : 'bg-black/20 text-white'
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${isFavoriteHex(mixedHex) ? 'fill-current' : ''}`}
                />
                <span>{isFavoriteHex(mixedHex) ? 'Saved' : 'Favorite'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {renderCopyRow('Mixed HEX', mixedHex, 'mix-hex')}
            {renderCopyRow('Mixed RGB', formatRgbString(mixedRgb), 'mix-rgb')}
            {renderCopyRow('Mixed HSL', formatHslString(mixedHsl), 'mix-hsl')}
          </div>
        </section>
      )}

      {/* 5. LIGHT & DARK SHADES */}
      {activeTool === 'shades' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Light &amp; Dark Shades
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Tints and darker shades generated locally from your color
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-2 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-2 text-xs font-bold cursor-pointer">
                <input
                  type="color"
                  value={activeHex}
                  onChange={(e) => applyStudioColor(e.target.value)}
                  className="h-5 w-5 rounded border-0 bg-transparent cursor-pointer"
                  aria-label="Shades base color"
                />
                <span className="font-mono-tabular">{activeHex}</span>
              </label>

              <button
                type="button"
                onClick={() => applyStudioColor(generateRandomHex('vibrant'))}
                className="min-h-[40px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                <span>Random</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {shadeSteps.map((step, idx) => {
              const rgbStr = formatRgbString(hexToRgb(step.hex));
              const fav = isFavoriteHex(step.hex);
              const copyId = `shade-${idx}-${step.hex}`;
              return (
                <div
                  key={`${step.label}-${step.hex}`}
                  className={`rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 border ${
                    step.kind === 'base'
                      ? 'bg-accent-50 dark:bg-accent-950/40 border-accent-400'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => applyStudioColor(step.hex)}
                    className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
                  >
                    <span
                      className="h-10 w-14 rounded-xl shrink-0 border border-black/10 dark:border-white/15"
                      style={{ backgroundColor: step.hex }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                        {step.hex}
                        <span className="ml-2 text-[11px] font-sans font-semibold text-[#646A63] dark:text-[#9BA399]">
                          {step.label}
                        </span>
                      </p>
                      <p className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                        {rgbStr}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopy(step.hex, copyId)}
                      className="min-h-[34px] px-3 rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === copyId ? (
                        <Check className="h-3.5 w-3.5 text-accent-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === copyId ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteHex(step.hex)}
                      aria-label={`Favorite shade ${step.hex}`}
                      className={`h-[34px] w-[34px] rounded-xl flex items-center justify-center cursor-pointer ${
                        fav
                          ? 'bg-rose-500 text-white'
                          : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399]'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. COLOR CONVERTER (HEX <-> RGB <-> HSL) */}
      {activeTool === 'converter' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Color Converter
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Live HEX, RGB &amp; HSL conversion with instant copy buttons
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyStudioColor(generateRandomHex('vibrant'))}
                className="min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:bg-[#EAECE6] dark:hover:bg-[#262C24] active:scale-95 transition cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                <span>Random</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  void handleCopy(
                    `HEX: ${activeHex}\nRGB: ${activeRgbStr}\nHSL: ${activeHslStr}`,
                    'conv-all'
                  )
                }
                className="min-h-[42px] px-3.5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
              >
                {copiedKey === 'conv-all' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedKey === 'conv-all' ? 'Copied All' : 'Copy All'}</span>
              </button>
            </div>
          </div>

          {/* Live Color Preview Banner */}
          <div
            className="rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-black/10 dark:border-white/10"
            style={{ backgroundColor: activeHex }}
          >
            <div className={activeIsLight ? 'text-[#111311]' : 'text-white'}>
              <p className="text-xs font-bold opacity-80">Live Converted Color</p>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono-tabular tracking-tight">
                {activeHex}
              </p>
              <p className="mt-1 text-xs font-mono-tabular opacity-90">
                {activeRgbStr} · {activeHslStr}
              </p>
              <p className="mt-1 text-[11px] font-semibold font-mono-tabular opacity-80">
                Contrast vs White {getContrastRatio(activeHex, '#FFFFFF')}:1 · vs Dark{' '}
                {getContrastRatio(activeHex, '#111311')}:1
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label
                className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  activeIsLight ? 'bg-black/10 text-[#111311]' : 'bg-white/20 text-white'
                }`}
              >
                <Pipette className="h-3.5 w-3.5" />
                <span>Pick</span>
                <input
                  type="color"
                  value={activeHex}
                  onChange={(e) => {
                    setConvQuickInput('');
                    setConvDetectedLabel('');
                    setConvQuickError('');
                    applyStudioColor(e.target.value);
                  }}
                  className="sr-only"
                />
              </label>

              <button
                type="button"
                onClick={() => void handleCopy(activeHex, 'conv-banner-hex')}
                className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  activeIsLight ? 'bg-black/10 text-[#111311]' : 'bg-white/20 text-white'
                }`}
              >
                {copiedKey === 'conv-banner-hex' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedKey === 'conv-banner-hex' ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleFavoriteHex(activeHex)}
                className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                  isFavoriteHex(activeHex)
                    ? 'bg-rose-500 text-white'
                    : activeIsLight
                      ? 'bg-black/10 text-[#111311]'
                      : 'bg-white/20 text-white'
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${isFavoriteHex(activeHex) ? 'fill-current' : ''}`}
                />
                <span>{isFavoriteHex(activeHex) ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          {/* Quick Universal Paste / Auto-Detect */}
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 sm:p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="conv-quick-input"
                className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
              >
                Quick Paste (Auto-Detect HEX, RGB or HSL)
              </label>
              {convDetectedLabel && (
                <span className="text-[11px] font-bold text-accent-700 dark:text-accent-300">
                  {convDetectedLabel}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <input
                id="conv-quick-input"
                type="text"
                value={convQuickInput}
                onChange={(e) => handleConverterQuickChange(e.target.value)}
                placeholder="Paste #FF5733, rgb(255, 87, 51), or hsl(11, 100%, 60%)"
                className="flex-1 min-w-0 min-h-[44px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 px-3.5 text-sm font-semibold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
              />
              {convQuickInput && (
                <button
                  type="button"
                  onClick={() => {
                    setConvQuickInput('');
                    setConvDetectedLabel('');
                    setConvQuickError('');
                  }}
                  aria-label="Clear quick paste"
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-[#646A63] dark:text-[#9BA399] flex items-center justify-center cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {convQuickError && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                {convQuickError}
              </p>
            )}
          </div>

          {/* Dedicated HEX, RGB, HSL Conversion Cards */}
          <div className="space-y-3.5">
            {/* HEX Card */}
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="conv-hex-input"
                  className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]"
                >
                  HEX Color Code
                </label>
                <span className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                  3 or 6 digit hex
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="conv-hex-input"
                  type="text"
                  value={convHexInput}
                  onChange={(e) => handleConverterHexChange(e.target.value)}
                  placeholder="#9CE23F"
                  className={`flex-1 min-w-0 min-h-[46px] rounded-xl bg-white dark:bg-[#151815] border px-3.5 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 ${
                    convHexError
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-black/[0.06] dark:border-white/10 focus:ring-accent-400'
                  }`}
                />
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleCopy(activeHex, 'conv-hex')}
                    className="flex-1 sm:flex-none min-h-[46px] px-4 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                  >
                    {copiedKey === 'conv-hex' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'conv-hex' ? 'Copied' : 'Copy #HEX'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy(activeHex.slice(1), 'conv-hex-raw')}
                    className="min-h-[46px] px-3.5 rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                  >
                    {copiedKey === 'conv-hex-raw' ? (
                      <Check className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'conv-hex-raw' ? 'Copied' : 'No #'}</span>
                  </button>
                </div>
              </div>
              {convHexError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {convHexError}
                </p>
              )}
            </div>

            {/* RGB Card */}
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="conv-rgb-input"
                  className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]"
                >
                  RGB Color Values
                </label>
                <span className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                  0 – 255 per channel
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="conv-rgb-input"
                  type="text"
                  value={convRgbInput}
                  onChange={(e) => handleConverterRgbChange(e.target.value)}
                  placeholder="156, 226, 63"
                  className={`flex-1 min-w-0 min-h-[46px] rounded-xl bg-white dark:bg-[#151815] border px-3.5 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 ${
                    convRgbError
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-black/[0.06] dark:border-white/10 focus:ring-accent-400'
                  }`}
                />
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleCopy(activeRgbStr, 'conv-rgb')}
                    className="flex-1 sm:flex-none min-h-[46px] px-4 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                  >
                    {copiedKey === 'conv-rgb' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'conv-rgb' ? 'Copied' : 'Copy rgb()'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        `${activeRgb.r}, ${activeRgb.g}, ${activeRgb.b}`,
                        'conv-rgb-raw'
                      )
                    }
                    className="min-h-[46px] px-3.5 rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                  >
                    {copiedKey === 'conv-rgb-raw' ? (
                      <Check className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'conv-rgb-raw' ? 'Copied' : 'Values'}</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { key: 'r', label: 'Red (R)' },
                    { key: 'g', label: 'Green (G)' },
                    { key: 'b', label: 'Blue (B)' },
                  ] as const
                ).map((ch) => (
                  <div key={ch.key}>
                    <label
                      htmlFor={`conv-ch-${ch.key}`}
                      className="block text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] mb-1"
                    >
                      {ch.label}
                    </label>
                    <input
                      id={`conv-ch-${ch.key}`}
                      type="number"
                      min={0}
                      max={255}
                      value={activeRgb[ch.key]}
                      onChange={(e) =>
                        handleConverterRgbChannelChange(ch.key, Number(e.target.value))
                      }
                      className="w-full min-h-[42px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 px-3 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
                    />
                  </div>
                ))}
              </div>
              {convRgbError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {convRgbError}
                </p>
              )}
            </div>

            {/* HSL Card */}
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="conv-hsl-input"
                  className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]"
                >
                  HSL Color Values
                </label>
                <span className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                  H 0–360° · S &amp; L 0–100%
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="conv-hsl-input"
                  type="text"
                  value={convHslInput}
                  onChange={(e) => handleConverterHslChange(e.target.value)}
                  placeholder="86, 74%, 57%"
                  className={`flex-1 min-w-0 min-h-[46px] rounded-xl bg-white dark:bg-[#151815] border px-3.5 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 ${
                    convHslError
                      ? 'border-rose-400 focus:ring-rose-400'
                      : 'border-black/[0.06] dark:border-white/10 focus:ring-accent-400'
                  }`}
                />
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleCopy(activeHslStr, 'conv-hsl')}
                    className="flex-1 sm:flex-none min-h-[46px] px-4 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                  >
                    {copiedKey === 'conv-hsl' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'conv-hsl' ? 'Copied' : 'Copy hsl()'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy(
                        `${activeHsl.h}, ${activeHsl.s}%, ${activeHsl.l}%`,
                        'conv-hsl-raw'
                      )
                    }
                    className="min-h-[46px] px-3.5 rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 text-xs font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                  >
                    {copiedKey === 'conv-hsl-raw' ? (
                      <Check className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'conv-hsl-raw' ? 'Copied' : 'Values'}</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { key: 'h', label: 'Hue (°)', max: 360 },
                    { key: 's', label: 'Sat (%)', max: 100 },
                    { key: 'l', label: 'Light (%)', max: 100 },
                  ] as const
                ).map((ch) => (
                  <div key={ch.key}>
                    <label
                      htmlFor={`conv-hsl-${ch.key}`}
                      className="block text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] mb-1"
                    >
                      {ch.label}
                    </label>
                    <input
                      id={`conv-hsl-${ch.key}`}
                      type="number"
                      min={0}
                      max={ch.max}
                      value={activeHsl[ch.key]}
                      onChange={(e) =>
                        handleConverterHslChannelChange(ch.key, Number(e.target.value))
                      }
                      className="w-full min-h-[42px] rounded-xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/10 px-3 text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
                    />
                  </div>
                ))}
              </div>
              {convHslError && (
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {convHslError}
                </p>
              )}
            </div>
          </div>

          {/* Preset Swatches for Quick Conversion Testing */}
          <div>
            <p className="text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-2">
              Quick Preset Swatches
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESET_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => {
                    setConvQuickInput('');
                    setConvDetectedLabel('');
                    setConvQuickError('');
                    applyStudioColor(swatch);
                  }}
                  aria-label={`Convert preset ${swatch}`}
                  className={`h-10 w-10 rounded-xl border transition active:scale-95 cursor-pointer ${
                    activeHex === swatch
                      ? 'ring-2 ring-accent-500 ring-offset-2 dark:ring-offset-[#151815] border-black/20'
                      : 'border-black/15 dark:border-white/20'
                  }`}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. RANDOM COLOR GENERATOR */}
      {activeTool === 'random' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Random Color Generator
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Discover fresh random colors offline by mood
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleRegenerateRandom()}
              className="min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Generate New</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'Any Color' },
                { id: 'vibrant', label: 'Vibrant' },
                { id: 'pastel', label: 'Pastel' },
                { id: 'deep', label: 'Deep & Dark' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setRandomMood(m.id);
                  handleRegenerateRandom(m.id);
                }}
                className={`min-h-[36px] px-3.5 rounded-2xl text-xs font-bold capitalize transition cursor-pointer ${
                  randomMood === m.id
                    ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Spotlight Random Card */}
          <div
            className="rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 border border-black/10 dark:border-white/10"
            style={{ backgroundColor: randomHeroHex }}
          >
            <div className={isLightColor(randomHeroHex) ? 'text-[#111311]' : 'text-white'}>
              <p className="text-xs font-bold opacity-80">Spotlight Color</p>
              <p className="text-2xl sm:text-3xl font-extrabold font-mono-tabular">
                {randomHeroHex}
              </p>
              <p className="mt-1 text-xs font-mono-tabular opacity-85">
                {formatRgbString(hexToRgb(randomHeroHex))} ·{' '}
                {formatHslString(hexToHsl(randomHeroHex))}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  applyStudioColor(randomHeroHex);
                  setActiveTool('picker');
                }}
                className="min-h-[38px] px-3 rounded-xl bg-black/20 text-white text-xs font-bold cursor-pointer"
              >
                Open Picker
              </button>
              <button
                type="button"
                onClick={() => toggleFavoriteHex(randomHeroHex)}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                  isFavoriteHex(randomHeroHex)
                    ? 'bg-rose-500 text-white'
                    : 'bg-black/20 text-white'
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${isFavoriteHex(randomHeroHex) ? 'fill-current' : ''}`}
                />
                <span>{isFavoriteHex(randomHeroHex) ? 'Saved' : 'Favorite'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {renderCopyRow('HEX', randomHeroHex, 'rand-hero-hex')}
            {renderCopyRow('RGB', formatRgbString(hexToRgb(randomHeroHex)), 'rand-hero-rgb')}
            {renderCopyRow('HSL', formatHslString(hexToHsl(randomHeroHex)), 'rand-hero-hsl')}
          </div>

          {/* 6 Random Swatches */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {randomBatch.map((hex, i) => {
              const fav = isFavoriteHex(hex);
              return (
                <div
                  key={`${hex}-${i}`}
                  className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 space-y-2.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      applyStudioColor(hex);
                      setRandomHeroHex(hex);
                    }}
                    className="w-full h-20 rounded-xl border border-black/10 dark:border-white/15 flex items-end justify-between p-2.5 cursor-pointer"
                    style={{ backgroundColor: hex }}
                  >
                    <span
                      className={`text-xs font-extrabold font-mono-tabular ${
                        isLightColor(hex) ? 'text-[#111311]' : 'text-white'
                      }`}
                    >
                      {hex}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleCopy(hex, `rand-b-${i}`)}
                      className="flex-1 min-h-[32px] rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                    >
                      {copiedKey === `rand-b-${i}` ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavoriteHex(hex)}
                      aria-label={`Favorite ${hex}`}
                      className={`h-[32px] w-[32px] rounded-xl flex items-center justify-center cursor-pointer ${
                        fav
                          ? 'bg-rose-500 text-white'
                          : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399]'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${fav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. FAVORITE COLORS */}
      {activeTool === 'favorites' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Favorite Colors ({favorites.length})
              </h2>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Your saved colors stay stored offline on this device
              </p>
            </div>

            {favorites.length > 0 && (
              <button
                type="button"
                onClick={clearAllFavorites}
                className="min-h-[38px] px-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {favorites.length === 0 ? (
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-8 text-center space-y-3">
              <Heart className="h-8 w-8 mx-auto text-[#8E948C]" />
              <div>
                <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                  No favorite colors saved yet
                </p>
                <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                  Tap the Heart button on any color in Picker, Palette, Mixer, or Shades to save it here.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTool('picker')}
                className="min-h-[40px] px-4 rounded-2xl bg-accent-300 text-[#111311] text-xs font-extrabold cursor-pointer"
              >
                Open Color Picker
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favorites.map((item) => {
                const rgbStr = formatRgbString(hexToRgb(item.hex));
                const hslStr = formatHslString(hexToHsl(item.hex));
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          applyStudioColor(item.hex);
                          setActiveTool('picker');
                        }}
                        className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
                      >
                        <span
                          className="h-12 w-12 rounded-xl shrink-0 border border-black/10 dark:border-white/15"
                          style={{ backgroundColor: item.hex }}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                            {item.hex}
                          </p>
                          <p className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate">
                            {rgbStr}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavoriteHex(item.hex)}
                        aria-label={`Remove ${item.hex} from favorites`}
                        className="h-9 w-9 rounded-xl bg-white dark:bg-[#151815] text-rose-500 flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => void handleCopy(item.hex, `fav-h-${item.id}`)}
                        className="flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                      >
                        {copiedKey === `fav-h-${item.id}` ? 'Copied!' : 'Copy HEX'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopy(rgbStr, `fav-r-${item.id}`)}
                        className="flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                      >
                        {copiedKey === `fav-r-${item.id}` ? 'Copied!' : 'Copy RGB'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopy(hslStr, `fav-l-${item.id}`)}
                        className="flex-1 min-h-[34px] rounded-xl bg-white dark:bg-[#151815] text-[11px] font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                      >
                        {copiedKey === `fav-l-${item.id}` ? 'Copied!' : 'Copy HSL'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
