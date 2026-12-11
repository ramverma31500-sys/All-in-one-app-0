export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export interface HsvColor {
  h: number;
  s: number;
  v: number;
}

export interface FavoriteColorRecord {
  id: string;
  hex: string;
  createdAt: number;
}

export type PaletteHarmonyType =
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'split-complementary'
  | 'tetradic'
  | 'monochromatic';

export const COLOR_STUDIO_FAVORITES_KEY = 'aio_color_studio_favorites_v1';

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function normalizeHex(input: string): string | null {
  let clean = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return null;
  }
  return `#${clean.toUpperCase()}`;
}

export function hexToRgb(hexInput: string): RgbColor {
  const hex = normalizeHex(hexInput) || '#9CE23F';
  const num = parseInt(hex.slice(1), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const rr = clamp(Math.round(r), 0, 255).toString(16).padStart(2, '0');
  const gg = clamp(Math.round(g), 0, 255).toString(16).padStart(2, '0');
  const bb = clamp(Math.round(b), 0, 255).toString(16).padStart(2, '0');
  return `#${rr}${gg}${bb}`.toUpperCase();
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / delta + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360) % 360,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hue = ((h % 360) + 360) % 360 / 360;
  const sat = clamp(s, 0, 100) / 100;
  const light = clamp(l, 0, 100) / 100;

  if (sat === 0) {
    const val = Math.round(light * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, tInput: number) => {
    let t = tInput;
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  const q = light < 0.5 ? light * (1 + sat) : light + sat - light * sat;
  const p = 2 * light - q;

  return {
    r: Math.round(hue2rgb(p, q, hue + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hue) * 255),
    b: Math.round(hue2rgb(p, q, hue - 1 / 3) * 255),
  };
}

export function hslToHex(hsl: HslColor): string {
  return rgbToHex(hslToRgb(hsl));
}

export function hexToHsl(hex: string): HslColor {
  return rgbToHsl(hexToRgb(hex));
}

export function rgbToHsv({ r, g, b }: RgbColor): HsvColor {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;

  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (d !== 0) {
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360) % 360,
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  };
}

export function hsvToRgb({ h, s, v }: HsvColor): RgbColor {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s, 0, 100) / 100;
  const val = clamp(v, 0, 100) / 100;

  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hue < 60) {
    r1 = c;
    g1 = x;
  } else if (hue < 120) {
    r1 = x;
    g1 = c;
  } else if (hue < 180) {
    g1 = c;
    b1 = x;
  } else if (hue < 240) {
    g1 = x;
    b1 = c;
  } else if (hue < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function hsvToHex(hsv: HsvColor): string {
  return rgbToHex(hsvToRgb(hsv));
}

export function formatRgbString(rgb: RgbColor): string {
  return `rgb(${clamp(Math.round(rgb.r), 0, 255)}, ${clamp(Math.round(rgb.g), 0, 255)}, ${clamp(Math.round(rgb.b), 0, 255)})`;
}

export function formatHslString(hsl: HslColor): string {
  return `hsl(${Math.round(((hsl.h % 360) + 360) % 360)}, ${clamp(Math.round(hsl.s), 0, 100)}%, ${clamp(Math.round(hsl.l), 0, 100)}%)`;
}

export function isLightColor(hexInput: string): boolean {
  const { r, g, b } = hexToRgb(hexInput);
  // Relative luminance YIQ formula for crisp contrast on swatches
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 145;
}

export function generateRandomHex(mood: 'all' | 'vibrant' | 'pastel' | 'deep' = 'all'): string {
  if (mood === 'vibrant') {
    const h = Math.floor(Math.random() * 360);
    const s = 72 + Math.floor(Math.random() * 25);
    const l = 45 + Math.floor(Math.random() * 18);
    return hslToHex({ h, s, l });
  }
  if (mood === 'pastel') {
    const h = Math.floor(Math.random() * 360);
    const s = 55 + Math.floor(Math.random() * 30);
    const l = 74 + Math.floor(Math.random() * 16);
    return hslToHex({ h, s, l });
  }
  if (mood === 'deep') {
    const h = Math.floor(Math.random() * 360);
    const s = 45 + Math.floor(Math.random() * 40);
    const l = 16 + Math.floor(Math.random() * 22);
    return hslToHex({ h, s, l });
  }
  const num = Math.floor(Math.random() * 0xffffff);
  return `#${num.toString(16).padStart(6, '0').toUpperCase()}`;
}

export function generatePalette(baseHex: string, harmony: PaletteHarmonyType): string[] {
  const base = hexToHsl(baseHex);
  const make = (dh: number, ds = 0, dl = 0) =>
    hslToHex({
      h: (base.h + dh + 360) % 360,
      s: clamp(base.s + ds, 8, 98),
      l: clamp(base.l + dl, 10, 92),
    });

  switch (harmony) {
    case 'complementary':
      return [
        make(0, 0, -16),
        make(0, 0, 0),
        make(0, -10, 18),
        make(180, 0, 0),
        make(180, -8, -16),
      ];
    case 'analogous':
      return [make(-40, 0, 4), make(-20, 0, 0), make(0, 0, 0), make(20, 0, 0), make(40, 0, -4)];
    case 'triadic':
      return [make(0, 0, 0), make(0, -8, 16), make(120, 0, 0), make(240, 0, 0), make(240, -8, -14)];
    case 'split-complementary':
      return [make(0, 0, 0), make(0, -6, 16), make(150, 0, 0), make(210, 0, 0), make(210, -8, -14)];
    case 'tetradic':
      return [make(0, 0, 0), make(90, 0, 0), make(180, 0, 0), make(270, 0, 0), make(0, -10, 18)];
    case 'monochromatic':
    default:
      return [
        hslToHex({ h: base.h, s: clamp(base.s - 10, 10, 100), l: 88 }),
        hslToHex({ h: base.h, s: base.s, l: 70 }),
        hslToHex({ h: base.h, s: base.s, l: clamp(base.l, 22, 78) }),
        hslToHex({ h: base.h, s: clamp(base.s + 6, 10, 100), l: 36 }),
        hslToHex({ h: base.h, s: clamp(base.s + 8, 10, 100), l: 18 }),
      ];
  }
}

export function mixColors(hexA: string, hexB: string, ratioPercent: number): string {
  const t = clamp(ratioPercent, 0, 100) / 100;
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex({
    r: a.r * (1 - t) + b.r * t,
    g: a.g * (1 - t) + b.g * t,
    b: a.b * (1 - t) + b.b * t,
  });
}

export interface ShadeStep {
  label: string;
  hex: string;
  kind: 'tint' | 'base' | 'shade';
}

export function generateLightAndDarkShades(baseHex: string): ShadeStep[] {
  const normalized = normalizeHex(baseHex) || '#9CE23F';
  const tints = [
    { label: '90% Light', factor: 0.88 },
    { label: '75% Light', factor: 0.72 },
    { label: '60% Light', factor: 0.56 },
    { label: '45% Light', factor: 0.4 },
    { label: '30% Light', factor: 0.26 },
    { label: '15% Light', factor: 0.13 },
  ].map((step) => ({
    label: step.label,
    hex: mixColors(normalized, '#FFFFFF', step.factor * 100),
    kind: 'tint' as const,
  }));

  const shades = [
    { label: '15% Dark', factor: 0.15 },
    { label: '30% Dark', factor: 0.3 },
    { label: '45% Dark', factor: 0.45 },
    { label: '60% Dark', factor: 0.6 },
    { label: '75% Dark', factor: 0.75 },
    { label: '88% Dark', factor: 0.88 },
  ].map((step) => ({
    label: step.label,
    hex: mixColors(normalized, '#000000', step.factor * 100),
    kind: 'shade' as const,
  }));

  return [
    ...tints,
    { label: 'Base Color', hex: normalized, kind: 'base' },
    ...shades,
  ];
}

export interface ParseResult<T> {
  value: T | null;
  error?: string;
}

export function parseHexStrict(input: string): ParseResult<string> {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: null, error: 'Enter a HEX color (e.g. #9CE23F or 9CE23F)' };
  }
  const clean = trimmed.replace(/^#/, '');
  if (!/^[0-9a-fA-F]+$/.test(clean)) {
    return { value: null, error: 'HEX can only contain characters 0–9 and A–F' };
  }
  if (clean.length !== 3 && clean.length !== 6) {
    return { value: null, error: 'Use 3 or 6 hex characters (e.g. #9CE or #9CE23F)' };
  }
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  return { value: `#${expanded.toUpperCase()}` };
}

export function parseRgbStrict(input: string): ParseResult<RgbColor> {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: null, error: 'Enter R, G, B values between 0 and 255' };
  }

  let body = trimmed;
  const fnMatch = /^rgba?\(\s*(.+)\s*\)$/i.exec(trimmed);
  if (fnMatch) {
    body = fnMatch[1];
  } else if (/^rgb/i.test(trimmed)) {
    return { value: null, error: 'Finish rgb(r, g, b) with closing parenthesis' };
  }

  // Split by comma, slash, or whitespace
  const parts = body
    .split(/[\s,/]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length !== 3) {
    return { value: null, error: 'Provide exactly 3 values: R, G, B (0–255)' };
  }

  const nums = parts.map((p) => (/^-?\d+(?:\.\d+)?$/.test(p) ? Number(p) : NaN));
  if (nums.some((n) => !Number.isFinite(n))) {
    return { value: null, error: 'RGB channels must be numeric values (0–255)' };
  }

  const [r, g, b] = nums;
  if (r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) {
    return { value: null, error: 'Each R, G, B channel must stay within 0–255' };
  }

  return {
    value: {
      r: Math.round(r),
      g: Math.round(g),
      b: Math.round(b),
    },
  };
}

export function parseHslStrict(input: string): ParseResult<HslColor> {
  const trimmed = input.trim();
  if (!trimmed) {
    return { value: null, error: 'Enter H (0–360), S (0–100%), L (0–100%)' };
  }

  let body = trimmed;
  const fnMatch = /^hsla?\(\s*(.+)\s*\)$/i.exec(trimmed);
  if (fnMatch) {
    body = fnMatch[1];
  } else if (/^hsl/i.test(trimmed)) {
    return { value: null, error: 'Finish hsl(h, s%, l%) with closing parenthesis' };
  }

  const parts = body
    .split(/[\s,/]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length !== 3) {
    return { value: null, error: 'Provide exactly 3 values: H (0–360), S%, L%' };
  }

  const hMatch = /^(-?\d+(?:\.\d+)?)(?:deg)?$/i.exec(parts[0]);
  const sMatch = /^(-?\d+(?:\.\d+)?)%?$/.exec(parts[1]);
  const lMatch = /^(-?\d+(?:\.\d+)?)%?$/.exec(parts[2]);

  if (!hMatch || !sMatch || !lMatch) {
    return { value: null, error: 'Use numeric H, S%, L% (e.g. 86, 74%, 57%)' };
  }

  const h = Number(hMatch[1]);
  const s = Number(sMatch[1]);
  const l = Number(lMatch[1]);

  if (h < 0 || h > 360) {
    return { value: null, error: 'Hue (H) must be between 0° and 360°' };
  }
  if (s < 0 || s > 100 || l < 0 || l > 100) {
    return { value: null, error: 'Saturation (S) and Lightness (L) must be 0–100%' };
  }

  return {
    value: {
      h: ((Math.round(h) % 360) + 360) % 360,
      s: Math.round(s),
      l: Math.round(l),
    },
  };
}

export interface DetectedColorConversion {
  hex: string;
  rgb: RgbColor;
  hsl: HslColor;
  detectedFormat: 'HEX' | 'RGB' | 'HSL';
}

export function detectAndParseColor(input: string): DetectedColorConversion | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Explicit rgb(...) or hsl(...)
  if (/^rgba?\(/i.test(trimmed)) {
    const res = parseRgbStrict(trimmed);
    if (res.value) {
      const hex = rgbToHex(res.value);
      return {
        hex,
        rgb: res.value,
        hsl: rgbToHsl(res.value),
        detectedFormat: 'RGB',
      };
    }
    return null;
  }

  if (/^hsla?\(/i.test(trimmed)) {
    const res = parseHslStrict(trimmed);
    if (res.value) {
      const hex = hslToHex(res.value);
      return {
        hex,
        rgb: hexToRgb(hex),
        hsl: res.value,
        detectedFormat: 'HSL',
      };
    }
    return null;
  }

  // Starts with # or pure 3/6 hex digits (without spaces/commas)
  if (trimmed.startsWith('#') || /^[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/.test(trimmed)) {
    const res = parseHexStrict(trimmed);
    if (res.value) {
      const rgb = hexToRgb(res.value);
      return {
        hex: res.value,
        rgb,
        hsl: rgbToHsl(rgb),
        detectedFormat: 'HEX',
      };
    }
  }

  // If '%' or 'deg' present, prefer HSL
  if (trimmed.includes('%') || /deg/i.test(trimmed)) {
    const res = parseHslStrict(trimmed);
    if (res.value) {
      const hex = hslToHex(res.value);
      return {
        hex,
        rgb: hexToRgb(hex),
        hsl: res.value,
        detectedFormat: 'HSL',
      };
    }
  }

  // Otherwise try comma/space separated RGB
  const rgbRes = parseRgbStrict(trimmed);
  if (rgbRes.value) {
    const hex = rgbToHex(rgbRes.value);
    return {
      hex,
      rgb: rgbRes.value,
      hsl: rgbToHsl(rgbRes.value),
      detectedFormat: 'RGB',
    };
  }

  return null;
}

export function getRelativeLuminance(hexInput: string): number {
  const { r, g, b } = hexToRgb(hexInput);
  const toLinear = (c: number) => {
    const srgb = clamp(c, 0, 255) / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = getRelativeLuminance(hexA);
  const l2 = getRelativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function parseRgbInput(input: string): RgbColor | null {
  return parseRgbStrict(input).value;
}

export function parseHslInput(input: string): HslColor | null {
  return parseHslStrict(input).value;
}

export function loadFavoriteColors(): FavoriteColorRecord[] {
  try {
    const raw = localStorage.getItem(COLOR_STUDIO_FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FavoriteColorRecord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.hex === 'string' &&
        typeof item.createdAt === 'number'
    );
  } catch {
    return [];
  }
}

export function saveFavoriteColors(items: FavoriteColorRecord[]): void {
  try {
    localStorage.setItem(COLOR_STUDIO_FAVORITES_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export async function copyColorCode(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
