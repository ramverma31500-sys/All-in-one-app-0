export interface FancyTextStyle {
  id: string;
  name: string;
  description: string;
  transform: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function buildRangeMap(
  upperStartCodePoint: number,
  lowerStartCodePoint: number,
  digitStartCodePoint?: number,
  overrides: Record<string, string> = {}
): Record<string, string> {
  const map: Record<string, string> = {};

  for (let i = 0; i < 26; i += 1) {
    const uChar = UPPER[i];
    const lChar = LOWER[i];
    map[uChar] = overrides[uChar] ?? String.fromCodePoint(upperStartCodePoint + i);
    map[lChar] = overrides[lChar] ?? String.fromCodePoint(lowerStartCodePoint + i);
  }

  if (typeof digitStartCodePoint === 'number') {
    for (let i = 0; i < 10; i += 1) {
      const dChar = DIGITS[i];
      map[dChar] = overrides[dChar] ?? String.fromCodePoint(digitStartCodePoint + i);
    }
  } else {
    for (let i = 0; i < 10; i += 1) {
      const dChar = DIGITS[i];
      if (overrides[dChar]) {
        map[dChar] = overrides[dChar];
      }
    }
  }

  for (const [k, v] of Object.entries(overrides)) {
    map[k] = v;
  }

  return map;
}

function mapText(text: string, map: Record<string, string>): string {
  const chars = Array.from(text);
  return chars.map((ch) => map[ch] ?? ch).join('');
}

// 1. Stylish Text (Mathematical Bold Italic + Bold Digits)
const STYLISH_MAP = buildRangeMap(0x1d468, 0x1d482, 0x1d7ce);

// 2. Fancy Font (Fullwidth Aesthetic + Fullwidth Symbols)
const FANCY_FULLWIDTH_MAP = buildRangeMap(0xff21, 0xff41, 0xff10, {
  '!': '！',
  '?': '？',
  '@': '＠',
  '#': '＃',
  '$': '＄',
  '%': '％',
  '&': '＆',
  '(': '（',
  ')': '）',
  '+': '＋',
  '-': '－',
  '=': '＝',
  '.': '．',
  ',': '，',
  ':': '：',
  ';': '；',
});

// 3. Bold Text (Mathematical Sans-Serif Bold)
const BOLD_MAP = buildRangeMap(0x1d5d4, 0x1d5ee, 0x1d7ec);

// 4. Italic Text (Mathematical Sans-Serif Italic)
const ITALIC_MAP = buildRangeMap(0x1d608, 0x1d622);

// 5. Cursive Text (Mathematical Bold Script)
const CURSIVE_MAP = buildRangeMap(0x1d4d0, 0x1d4ea);

// 6. Bubble Text (Negative Circled Filled Bubbles)
const BUBBLE_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  const filledDigits = ['⓿', '❶', '❷', '❸', '❹', '❺', '❻', '❼', '❽', '❾'];
  for (let i = 0; i < 26; i += 1) {
    const bubbleChar = String.fromCodePoint(0x1f150 + i);
    map[UPPER[i]] = bubbleChar;
    map[LOWER[i]] = bubbleChar;
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = filledDigits[i];
  }
  return map;
})();

// 7. Small Text (Small Caps + Superscript Digits)
const SMALL_CAPS_MAP: Record<string, string> = (() => {
  const smallCaps = Array.from('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ');
  const supDigits = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
  const map: Record<string, string> = {};
  for (let i = 0; i < 26; i += 1) {
    map[UPPER[i]] = smallCaps[i];
    map[LOWER[i]] = smallCaps[i];
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = supDigits[i];
  }
  return map;
})();

// 8. Upside Down Text
const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ',
  b: 'q',
  c: 'ɔ',
  d: 'p',
  e: 'ǝ',
  f: 'ɟ',
  g: 'ƃ',
  h: 'ɥ',
  i: 'ᴉ',
  j: 'ɾ',
  k: 'ʞ',
  l: 'l',
  m: 'ɯ',
  n: 'u',
  o: 'o',
  p: 'd',
  q: 'b',
  r: 'ɹ',
  s: 's',
  t: 'ʇ',
  u: 'n',
  v: 'ʌ',
  w: 'ʍ',
  x: 'x',
  y: 'ʎ',
  z: 'z',
  A: '∀',
  B: 'ᗺ',
  C: 'Ɔ',
  D: 'ᗡ',
  E: 'Ǝ',
  F: 'Ⅎ',
  G: 'פ',
  H: 'H',
  I: 'I',
  J: 'ſ',
  K: 'ʞ',
  L: '˥',
  M: 'W',
  N: 'N',
  O: 'O',
  P: 'Ԁ',
  Q: 'Ό',
  R: 'ᴚ',
  S: 'S',
  T: '⊥',
  U: '∩',
  V: 'Λ',
  W: 'M',
  X: 'X',
  Y: '⅄',
  Z: 'Z',
  '0': '0',
  '1': 'Ɩ',
  '2': 'ᄅ',
  '3': 'Ɛ',
  '4': 'ㄣ',
  '5': 'ϛ',
  '6': '9',
  '7': 'ㄥ',
  '8': '8',
  '9': '6',
  '.': '˙',
  ',': "'",
  "'": ',',
  '"': '„',
  '`': ',',
  '?': '¿',
  '!': '¡',
  '(': ')',
  ')': '(',
  '[': ']',
  ']': '[',
  '{': '}',
  '}': '{',
  '<': '>',
  '>': '<',
  '&': '⅋',
  '_': '‾',
  '^': 'v',
  '/': '\\',
  '\\': '/',
};

// 10. Mirror Text (Horizontally mirrored glyphs + reversed line order)
const MIRROR_MAP: Record<string, string> = {
  a: 'ɒ',
  b: 'd',
  c: 'ɔ',
  d: 'b',
  e: 'ɘ',
  f: 'ꟻ',
  g: 'ǫ',
  h: 'ʜ',
  i: 'i',
  j: 'ꞁ',
  k: 'ʞ',
  l: 'l',
  m: 'm',
  n: 'ᴎ',
  o: 'o',
  p: 'q',
  q: 'p',
  r: 'ɿ',
  s: 'ꙅ',
  t: 'ƚ',
  u: 'u',
  v: 'v',
  w: 'w',
  x: 'x',
  y: 'ʏ',
  z: 'z',
  A: 'A',
  B: 'ᗺ',
  C: 'Ɔ',
  D: 'ᗡ',
  E: 'Ǝ',
  F: 'ꟻ',
  G: 'Ꭾ',
  H: 'H',
  I: 'I',
  J: 'Ⴑ',
  K: 'ꓘ',
  L: '⅃',
  M: 'M',
  N: 'И',
  O: 'O',
  P: 'ꟼ',
  Q: 'Ọ',
  R: 'Я',
  S: 'Ꙅ',
  T: 'T',
  U: 'U',
  V: 'V',
  W: 'W',
  X: 'X',
  Y: 'Y',
  Z: 'Z',
  '(': ')',
  ')': '(',
  '[': ']',
  ']': '[',
  '{': '}',
  '}': '{',
  '<': '>',
  '>': '<',
  '/': '\\',
  '\\': '/',
  '?': '⸮',
};

// 11. Unicode Text Styles (Mathematical Sans-Serif Bold Italic + Bold Digits)
const UNICODE_BOLD_ITALIC_MAP = buildRangeMap(0x1d63c, 0x1d656, 0x1d7ec);

// 12. Glitch Text (Deterministic Zalgo Combining Diacritics)
const GLITCH_ABOVE = ['\u0300', '\u0301', '\u0302', '\u0303', '\u0304', '\u0308', '\u030a', '\u030b', '\u030d'];
const GLITCH_MID = ['\u0334', '\u0335', '\u0336', '\u0337', '\u0338'];
const GLITCH_BELOW = ['\u0316', '\u0317', '\u031c', '\u031e', '\u0323', '\u0324', '\u0325', '\u0326', '\u032d'];

function toGlitchText(text: string): string {
  return Array.from(text)
    .map((ch, idx) => {
      if (/\s/.test(ch)) return ch;
      const seed = (ch.codePointAt(0) ?? 0) + idx * 7;
      const a = GLITCH_ABOVE[seed % GLITCH_ABOVE.length];
      const m = GLITCH_MID[(seed * 3) % GLITCH_MID.length];
      const b = GLITCH_BELOW[(seed * 5) % GLITCH_BELOW.length];
      return `${ch}${a}${m}${b}`;
    })
    .join('');
}

// 13. Strikethrough Text & 14. Underline Text
function addCombiningMark(text: string, mark: string): string {
  return Array.from(text)
    .map((ch) => (ch === '\n' || ch === '\r' ? ch : `${ch}${mark}`))
    .join('');
}

// 15. Double Struck Text (with BMP exceptions)
const DOUBLE_STRUCK_MAP = buildRangeMap(0x1d538, 0x1d552, 0x1d7d8, {
  C: 'ℂ',
  H: 'ℍ',
  N: 'ℕ',
  P: 'ℙ',
  Q: 'ℚ',
  R: 'ℝ',
  Z: 'ℤ',
});

// 16. Gothic Text (Mathematical Bold Fraktur)
const GOTHIC_MAP = buildRangeMap(0x1d56c, 0x1d586);

// 17. Monospace Text (Mathematical Monospace)
const MONOSPACE_MAP = buildRangeMap(0x1d670, 0x1d68a, 0x1d7f6);

// 18. Square Text (Squared Latin Capitals + Keycap Digits)
const SQUARE_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (let i = 0; i < 26; i += 1) {
    const sq = String.fromCodePoint(0x1f130 + i);
    map[UPPER[i]] = sq;
    map[LOWER[i]] = sq;
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = `${DIGITS[i]}\uFE0F\u20E3`;
  }
  return map;
})();

// 19. Circled Text (Enclosed Alphanumerics)
const CIRCLED_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  const circledDigits = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
  for (let i = 0; i < 26; i += 1) {
    map[UPPER[i]] = String.fromCodePoint(0x24b6 + i);
    map[LOWER[i]] = String.fromCodePoint(0x24d0 + i);
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = circledDigits[i];
  }
  return map;
})();

// 20. Emoji Text Decorator
const DECORATOR_EMOJIS = ['✨', '🌟', '💫', '🔥', '💎', '🌸', '⚡', '🌈'];

function decorateWithEmojis(text: string): string {
  const lines = text.split('\n');
  return lines
    .map((line, lineIdx) => {
      const trimmed = line.trim();
      if (!trimmed) return line;
      const words = trimmed.split(/\s+/);
      const startEmoji = DECORATOR_EMOJIS[lineIdx % DECORATOR_EMOJIS.length];
      const endEmoji = DECORATOR_EMOJIS[(lineIdx + 2) % DECORATOR_EMOJIS.length];
      if (words.length === 1) {
        return `${startEmoji} ${words[0]} ${endEmoji}`;
      }
      const decoratedBody = words
        .map((w, idx) => {
          if (idx === words.length - 1) return w;
          const midEmoji = DECORATOR_EMOJIS[(idx + lineIdx + 1) % DECORATOR_EMOJIS.length];
          return `${w} ${midEmoji}`;
        })
        .join(' ');
      return `${startEmoji} ${decoratedBody} ${endEmoji}`;
    })
    .join('\n');
}

// 21. Bold Serif Text (Mathematical Serif Bold)
const BOLD_SERIF_MAP = buildRangeMap(0x1d400, 0x1d41a, 0x1d7ce);

// 22. Dark Square Text (Negative Squared Latin Capitals + Keycap Digits)
const DARK_SQUARE_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (let i = 0; i < 26; i += 1) {
    const sq = String.fromCodePoint(0x1f170 + i);
    map[UPPER[i]] = sq;
    map[LOWER[i]] = sq;
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = `${DIGITS[i]}\uFE0F\u20E3`;
  }
  return map;
})();

// 23. Parenthesized Text (Enclosed Parenthesized Latin + Digits)
const PARENTHESIZED_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  const parenDigits = ['(0)', '⑴', '⑵', '⑶', '⑷', '⑸', '⑹', '⑺', '⑻', '⑼'];
  for (let i = 0; i < 26; i += 1) {
    const ch = String.fromCodePoint(0x249c + i);
    map[UPPER[i]] = ch;
    map[LOWER[i]] = ch;
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = parenDigits[i];
  }
  return map;
})();

// 24. Superscript Text
const SUPERSCRIPT_MAP: Record<string, string> = {
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ',
  J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'Q', R: 'ᴿ',
  S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'q', r: 'ʳ',
  s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
};

// 27. Vaporwave Spaced Text
function toVaporwaveSpaced(text: string): string {
  return text
    .split('\n')
    .map((line) =>
      Array.from(line)
        .map((ch) => (ch === ' ' ? '  ' : FANCY_FULLWIDTH_MAP[ch] ?? ch))
        .join(' ')
        .trim()
    )
    .join('\n');
}

// 28. Alternating Case Text
function toAlternatingCase(text: string): string {
  let letterIdx = 0;
  return Array.from(text)
    .map((ch) => {
      if (!/[a-zA-Z]/.test(ch)) return ch;
      const out = letterIdx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase();
      letterIdx += 1;
      return out;
    })
    .join('');
}

// 29 & 30. Framed Line Helper
function wrapFramedLines(
  text: string,
  prefix: string,
  suffix: string,
  innerTransform: (line: string) => string
): string {
  return text
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;
      return `${prefix}${innerTransform(trimmed)}${suffix}`;
    })
    .join('\n');
}

// 31. Wide Spaced Text
function toWideSpacedText(text: string): string {
  return text
    .split('\n')
    .map((line) =>
      Array.from(line)
        .map((ch) => (ch === ' ' ? '  ' : ch))
        .join(' ')
        .trim()
    )
    .join('\n');
}

// 32. Tiny Subscript Text
const TINY_SUBSCRIPT_MAP: Record<string, string> = {
  A: 'ₐ', B: 'ʙ', C: 'ᴄ', D: 'ᴅ', E: 'ₑ', F: 'ꜰ', G: 'ɢ', H: 'ₕ', I: 'ᵢ',
  J: 'ⱼ', K: 'ₖ', L: 'ₗ', M: 'ₘ', N: 'ₙ', O: 'ₒ', P: 'ₚ', Q: 'ǫ', R: 'ᵣ',
  S: 'ₛ', T: 'ₜ', U: 'ᵤ', V: 'ᵥ', W: 'ᴡ', X: 'ₓ', Y: 'ʏ', Z: 'ᴢ',
  a: 'ₐ', b: 'b', c: 'c', d: 'd', e: 'ₑ', f: 'f', g: 'g', h: 'ₕ', i: 'ᵢ',
  j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', q: 'q', r: 'ᵣ',
  s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', w: 'w', x: 'ₓ', y: 'y', z: 'z',
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
};

// 33. Upper Parenthesized Text (Enclosed Parenthesized Latin Capitals + Digits)
const UPPER_PARENTHESIZED_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  const parenDigits = ['(0)', '⑴', '⑵', '⑶', '⑷', '⑸', '⑹', '⑺', '⑻', '⑼'];
  for (let i = 0; i < 26; i += 1) {
    const ch = String.fromCodePoint(0x1f110 + i);
    map[UPPER[i]] = ch;
    map[LOWER[i]] = ch;
  }
  for (let i = 0; i < 10; i += 1) {
    map[DIGITS[i]] = parenDigits[i];
  }
  return map;
})();

// 34. Slanted Serif Italic (Mathematical Serif Italic with BMP h exception)
const SLANTED_SERIF_ITALIC_MAP = buildRangeMap(0x1d434, 0x1d44e, undefined, {
  h: 'ℎ',
});

// 35. Wavy Text (Alternating above/below tilde marks)
function toWavyText(text: string): string {
  let waveIdx = 0;
  return Array.from(text)
    .map((ch) => {
      if (ch === '\n' || ch === '\r') return ch;
      if (ch === ' ') return ' ';
      const mark = waveIdx % 2 === 0 ? '\u0303' : '\u0330';
      waveIdx += 1;
      return `${ch}${mark}`;
    })
    .join('');
}

// 36. Light Script Text (Mathematical Regular Script with BMP exceptions)
const LIGHT_SCRIPT_MAP = buildRangeMap(0x1d49c, 0x1d4b6, undefined, {
  B: 'ℬ',
  E: 'ℰ',
  F: 'ℱ',
  H: 'ℋ',
  I: 'ℐ',
  L: 'ℒ',
  M: 'ℳ',
  R: 'ℛ',
  e: 'ℯ',
  g: 'ℊ',
  o: 'ℴ',
});

// 37. Heavy Zalgo Text (Multi-layered chaotic diacritics)
function toHeavyZalgoText(text: string): string {
  return Array.from(text)
    .map((ch, idx) => {
      if (/\s/.test(ch)) return ch;
      const seed = (ch.codePointAt(0) ?? 0) + idx * 11;
      const a1 = GLITCH_ABOVE[seed % GLITCH_ABOVE.length];
      const a2 = GLITCH_ABOVE[(seed + 3) % GLITCH_ABOVE.length];
      const m1 = GLITCH_MID[(seed * 2) % GLITCH_MID.length];
      const b1 = GLITCH_BELOW[(seed * 5) % GLITCH_BELOW.length];
      const b2 = GLITCH_BELOW[(seed * 7 + 2) % GLITCH_BELOW.length];
      return `${ch}${a1}${a2}${m1}${b1}${b2}`;
    })
    .join('');
}

// 38. Classic Fraktur Text (Mathematical Regular Fraktur with BMP exceptions)
const CLASSIC_FRAKTUR_MAP = buildRangeMap(0x1d504, 0x1d51e, undefined, {
  C: 'ℭ',
  H: 'ℌ',
  I: 'ℑ',
  R: 'ℜ',
  Z: 'ℨ',
});

// 39. Fullwidth Framed Text
function toFullwidthFramed(text: string): string {
  return wrapFramedLines(text, '【 ', ' 】', (line) =>
    mapText(line, { ...FANCY_FULLWIDTH_MAP, ' ': '\u3000' })
  );
}

export const FANCY_TEXT_STYLES: FancyTextStyle[] = [
  {
    id: 'stylish',
    name: 'Stylish Text Generator',
    description: 'Bold serif italic elegance',
    transform: (text) => mapText(text, STYLISH_MAP),
  },
  {
    id: 'fancy',
    name: 'Fancy Font Generator',
    description: 'Wide aesthetic fullwidth font',
    transform: (text) => mapText(text, FANCY_FULLWIDTH_MAP),
  },
  {
    id: 'bold',
    name: 'Bold Text Generator',
    description: 'Strong sans-serif bold letters',
    transform: (text) => mapText(text, BOLD_MAP),
  },
  {
    id: 'italic',
    name: 'Italic Text Generator',
    description: 'Clean slanted italic characters',
    transform: (text) => mapText(text, ITALIC_MAP),
  },
  {
    id: 'cursive',
    name: 'Cursive Text Generator',
    description: 'Flowing calligraphic script',
    transform: (text) => mapText(text, CURSIVE_MAP),
  },
  {
    id: 'bubble',
    name: 'Bubble Text Generator',
    description: 'Dark filled bubble badges',
    transform: (text) => mapText(text, BUBBLE_MAP),
  },
  {
    id: 'small',
    name: 'Small Text Generator',
    description: 'Compact small caps & numbers',
    transform: (text) => mapText(text, SMALL_CAPS_MAP),
  },
  {
    id: 'upside-down',
    name: 'Upside Down Text',
    description: 'Flipped 180° upside-down text',
    transform: (text) =>
      Array.from(text)
        .map((ch) => UPSIDE_DOWN_MAP[ch] ?? ch)
        .reverse()
        .join(''),
  },
  {
    id: 'reverse',
    name: 'Reverse Text',
    description: 'Backwards character order',
    transform: (text) => Array.from(text).reverse().join(''),
  },
  {
    id: 'mirror',
    name: 'Mirror Text',
    description: 'Horizontally reflected glyphs',
    transform: (text) =>
      text
        .split('\n')
        .map((line) =>
          Array.from(line)
            .map((ch) => MIRROR_MAP[ch] ?? ch)
            .reverse()
            .join('')
        )
        .join('\n'),
  },
  {
    id: 'unicode',
    name: 'Unicode Text Styles',
    description: 'Modern bold-italic Unicode',
    transform: (text) => mapText(text, UNICODE_BOLD_ITALIC_MAP),
  },
  {
    id: 'glitch',
    name: 'Glitch Text',
    description: 'Cyberpunk Zalgo glitch marks',
    transform: toGlitchText,
  },
  {
    id: 'strikethrough',
    name: 'Strikethrough Text',
    description: 'Crossed-out line overlay',
    transform: (text) => addCombiningMark(text, '\u0336'),
  },
  {
    id: 'underline',
    name: 'Underline Text',
    description: 'Continuous underlined characters',
    transform: (text) => addCombiningMark(text, '\u0332'),
  },
  {
    id: 'double-struck',
    name: 'Double Struck Text',
    description: 'Blackboard hollow outline font',
    transform: (text) => mapText(text, DOUBLE_STRUCK_MAP),
  },
  {
    id: 'gothic',
    name: 'Gothic Text',
    description: 'Classic blackletter Fraktur style',
    transform: (text) => mapText(text, GOTHIC_MAP),
  },
  {
    id: 'monospace',
    name: 'Monospace Text',
    description: 'Fixed-width typewriter Unicode',
    transform: (text) => mapText(text, MONOSPACE_MAP),
  },
  {
    id: 'square',
    name: 'Square Text',
    description: 'Boxed block letter tiles',
    transform: (text) => mapText(text, SQUARE_MAP),
  },
  {
    id: 'circled',
    name: 'Circled Text',
    description: 'Outlined circle letters & digits',
    transform: (text) => mapText(text, CIRCLED_MAP),
  },
  {
    id: 'emoji-decorator',
    name: 'Emoji Text Decorator',
    description: 'Sparkling emoji accents & frames',
    transform: decorateWithEmojis,
  },
  {
    id: 'bold-serif',
    name: 'Bold Serif Text',
    description: 'Classic heavy serif bold Unicode',
    transform: (text) => mapText(text, BOLD_SERIF_MAP),
  },
  {
    id: 'dark-square',
    name: 'Dark Square Text',
    description: 'Solid filled dark block tiles',
    transform: (text) => mapText(text, DARK_SQUARE_MAP),
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized Text',
    description: 'Letters & numbers inside brackets',
    transform: (text) => mapText(text, PARENTHESIZED_MAP),
  },
  {
    id: 'superscript',
    name: 'Superscript Text',
    description: 'Tiny raised superscript letters',
    transform: (text) => mapText(text, SUPERSCRIPT_MAP),
  },
  {
    id: 'double-underline',
    name: 'Double Underline Text',
    description: 'Bold double line underneath text',
    transform: (text) => addCombiningMark(text, '\u0333'),
  },
  {
    id: 'slash-through',
    name: 'Slash Through Text',
    description: 'Diagonal slash across characters',
    transform: (text) => addCombiningMark(text, '\u0337'),
  },
  {
    id: 'vaporwave-spaced',
    name: 'Vaporwave Spaced Text',
    description: 'Wide aesthetic spaced lettering',
    transform: toVaporwaveSpaced,
  },
  {
    id: 'alternating-case',
    name: 'Alternating Case Text',
    description: 'Playful mixed upper & lower case',
    transform: toAlternatingCase,
  },
  {
    id: 'starry-frame',
    name: 'Starry Frame Text',
    description: 'Iconic ★彡 gaming & bio border',
    transform: (text) =>
      wrapFramedLines(text, '★彡 ', ' 彡★', (line) => mapText(line, STYLISH_MAP)),
  },
  {
    id: 'fancy-bracket',
    name: 'Fancy Bracket Text',
    description: 'Clean 『✦ 』 decorative banner',
    transform: (text) =>
      wrapFramedLines(text, '『✦ ', ' ✦』', (line) => mapText(line, BOLD_MAP)),
  },
  {
    id: 'wide-spaced',
    name: 'Wide Spaced Text',
    description: 'Airy letter-by-letter spacing',
    transform: toWideSpacedText,
  },
  {
    id: 'tiny-subscript',
    name: 'Tiny Subscript Text',
    description: 'Low-baseline miniature characters',
    transform: (text) => mapText(text, TINY_SUBSCRIPT_MAP),
  },
  {
    id: 'upper-parenthesized',
    name: 'Upper Parenthesized Text',
    description: 'Uppercase letters in parentheses',
    transform: (text) => mapText(text, UPPER_PARENTHESIZED_MAP),
  },
  {
    id: 'slanted-serif',
    name: 'Slanted Serif Italic',
    description: 'Classic editorial slanted serif',
    transform: (text) => mapText(text, SLANTED_SERIF_ITALIC_MAP),
  },
  {
    id: 'wavy-text',
    name: 'Wavy Text',
    description: 'Rippling tilde wave accents',
    transform: toWavyText,
  },
  {
    id: 'light-script',
    name: 'Light Script Text',
    description: 'Delicate handwritten calligraphy',
    transform: (text) => mapText(text, LIGHT_SCRIPT_MAP),
  },
  {
    id: 'zalgo-heavy',
    name: 'Heavy Zalgo Text',
    description: 'Dense multi-stack corrupted glyphs',
    transform: toHeavyZalgoText,
  },
  {
    id: 'classic-fraktur',
    name: 'Classic Fraktur Text',
    description: 'Light medieval blackletter script',
    transform: (text) => mapText(text, CLASSIC_FRAKTUR_MAP),
  },
  {
    id: 'fullwidth-framed',
    name: 'Fullwidth Framed Text',
    description: 'Aesthetic 【 】 framed wide text',
    transform: toFullwidthFramed,
  },
  {
    id: 'overline',
    name: 'Overline Text',
    description: 'Continuous top bar over letters',
    transform: (text) => addCombiningMark(text, '\u0305'),
  },
];

export async function copyTextToClipboard(value: string): Promise<boolean> {
  if (!value) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
