import type { jsPDF as JsPdfType } from 'jspdf';
import { SavedPdfRecord } from '../types/app';

export interface PdfImageInput {
  id: string;
  name: string;
  dataUrl: string;
}

export interface GeneratedPdfResult {
  blob: Blob;
  filename: string;
  pageCount: number;
  previewDataUrls: string[];
}

export type PdfFontPreset = 'sans' | 'hindi' | 'serif' | 'mono';

const SAVED_PDFS_KEY = 'all_in_one_saved_pdfs_v1';

const FONT_STACKS: Record<PdfFontPreset, string> = {
  sans: '"Plus Jakarta Sans", "Noto Sans Devanagari", system-ui, sans-serif',
  hindi: '"Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif',
  serif: '"Lora", "Noto Sans Devanagari", Georgia, serif',
  mono: '"JetBrains Mono", "Noto Sans Devanagari", monospace',
};

export function getSavedPdfRecords(): SavedPdfRecord[] {
  try {
    const raw = localStorage.getItem(SAVED_PDFS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePdfRecordToStorage(record: SavedPdfRecord): SavedPdfRecord[] {
  const existing = getSavedPdfRecords().filter((item) => item.id !== record.id);
  const updated = [record, ...existing].slice(0, 12);
  try {
    localStorage.setItem(SAVED_PDFS_KEY, JSON.stringify(updated));
  } catch {
    // Fallback if storage quota is tight: save without large previews
    const compact = updated.map((item, idx) =>
      idx === 0 ? item : { ...item, previewDataUrls: item.previewDataUrls.slice(0, 1) }
    );
    try {
      localStorage.setItem(SAVED_PDFS_KEY, JSON.stringify(compact));
    } catch {
      // Ignore if localStorage is full
    }
  }
  return updated;
}

export function deletePdfRecordFromStorage(id: string): SavedPdfRecord[] {
  const updated = getSavedPdfRecords().filter((item) => item.id !== id);
  try {
    localStorage.setItem(SAVED_PDFS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage error
  }
  return updated;
}

export function triggerPdfDownload(blob: Blob, filename: string): void {
  const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = safeName;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image for PDF conversion'));
    img.src = src;
  });
}

function sanitizeFilename(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9\u0900-\u097F _-]/g, '')
    .replace(/\s+/g, '_');
  return cleaned.length > 0 ? `${cleaned}.pdf` : fallback;
}

export async function imagesToPdf(
  images: PdfImageInput[],
  options: {
    pageFormat: 'a4' | 'letter';
    orientation: 'auto' | 'portrait' | 'landscape';
    marginMm: number;
    title: string;
  }
): Promise<GeneratedPdfResult> {
  if (images.length === 0) {
    throw new Error('Add at least one image before creating a PDF.');
  }

  const { jsPDF } = await import('jspdf');
  let doc: JsPdfType | null = null;
  const previewDataUrls: string[] = [];

  for (let idx = 0; idx < images.length; idx++) {
    const item = images[idx];
    const img = await loadImageElement(item.dataUrl);
    const isLandscapeImg = img.naturalWidth > img.naturalHeight;
    const pageOrientation =
      options.orientation === 'auto'
        ? isLandscapeImg
          ? 'landscape'
          : 'portrait'
        : options.orientation;

    if (!doc) {
      doc = new jsPDF({
        orientation: pageOrientation,
        unit: 'mm',
        format: options.pageFormat,
      });
    } else {
      doc.addPage(options.pageFormat, pageOrientation);
    }

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = options.marginMm;
    const availW = Math.max(20, pageWidth - margin * 2);
    const availH = Math.max(20, pageHeight - margin * 2);

    const ratio = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
    const drawW = img.naturalWidth * ratio;
    const drawH = img.naturalHeight * ratio;
    const x = (pageWidth - drawW) / 2;
    const y = (pageHeight - drawH) / 2;

    // Normalize image via canvas to ensure clean JPEG stream regardless of PNG/WEBP/HEIC-decoded source
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(2200, img.naturalWidth || 1200);
    canvas.height = Math.max(
      1,
      Math.round((canvas.width / Math.max(1, img.naturalWidth)) * img.naturalHeight)
    );
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const normalizedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      doc.addImage(normalizedDataUrl, 'JPEG', x, y, drawW, drawH, undefined, 'FAST');
      if (idx < 6) {
        previewDataUrls.push(normalizedDataUrl);
      }
    }
  }

  if (!doc) {
    throw new Error('PDF initialization failed.');
  }

  const blob = doc.output('blob');
  return {
    blob,
    filename: sanitizeFilename(options.title, 'images_to_pdf.pdf'),
    pageCount: images.length,
    previewDataUrls,
  };
}

interface TextRunStyle {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  color: string;
  fontPreset: PdfFontPreset;
  fontSizePx: number;
}

interface StyledToken {
  text: string;
  style: TextRunStyle;
  width?: number;
}

interface RenderBlock {
  type: 'paragraph' | 'page-break';
  runs: StyledToken[];
  isHeading?: boolean;
}

function mapFontFamilyToPreset(fontFamily: string, fallback: PdfFontPreset): PdfFontPreset {
  const lower = fontFamily.toLowerCase();
  if (lower.includes('devanagari') || lower.includes('noto')) return 'hindi';
  if (lower.includes('lora') || lower.includes('serif') || lower.includes('georgia')) return 'serif';
  if (lower.includes('mono') || lower.includes('jetbrains') || lower.includes('courier')) return 'mono';
  if (lower.includes('jakarta') || lower.includes('sans')) return 'sans';
  return fallback;
}

function parseFontSize(rawSize: string, fallback: number): number {
  if (!rawSize) return fallback;
  const px = parseFloat(rawSize);
  if (!Number.isFinite(px)) return fallback;
  // Scale browser editor sizes (~16px body) cleanly onto 1240px A4 canvas (~24px body)
  return Math.max(18, Math.min(48, Math.round(px * 1.45)));
}

function extractBlocksFromHtml(htmlContent: string, basePreset: PdfFontPreset): RenderBlock[] {
  const container = document.createElement('div');
  container.innerHTML = htmlContent;

  const baseStyle: TextRunStyle = {
    bold: false,
    italic: false,
    underline: false,
    color: '#111311',
    fontPreset: basePreset,
    fontSizePx: 24,
  };

  const blocks: RenderBlock[] = [];
  let currentRuns: StyledToken[] = [];

  const flushParagraph = (isHeading = false) => {
    blocks.push({
      type: 'paragraph',
      runs: currentRuns,
      isHeading,
    });
    currentRuns = [];
  };

  const walkNode = (node: Node, inherited: TextRunStyle) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      if (text.length > 0) {
        currentRuns.push({ text, style: inherited });
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const tag = el.tagName.toUpperCase();

    if (el.dataset.pageBreak === 'true' || tag === 'HR') {
      if (currentRuns.length > 0) {
        flushParagraph(false);
      }
      blocks.push({ type: 'page-break', runs: [] });
      return;
    }

    if (tag === 'BR') {
      flushParagraph(false);
      return;
    }

    const nextStyle: TextRunStyle = { ...inherited };

    if (tag === 'B' || tag === 'STRONG') nextStyle.bold = true;
    if (tag === 'I' || tag === 'EM') nextStyle.italic = true;
    if (tag === 'U') nextStyle.underline = true;
    if (tag === 'H1') {
      nextStyle.bold = true;
      nextStyle.fontSizePx = 38;
    } else if (tag === 'H2') {
      nextStyle.bold = true;
      nextStyle.fontSizePx = 30;
    } else if (tag === 'H3') {
      nextStyle.bold = true;
      nextStyle.fontSizePx = 26;
    }

    if (el.style.fontWeight) {
      const w = parseInt(el.style.fontWeight, 10);
      if (el.style.fontWeight === 'bold' || (Number.isFinite(w) && w >= 600)) {
        nextStyle.bold = true;
      }
    }
    if (el.style.fontStyle === 'italic') nextStyle.italic = true;
    if (el.style.textDecoration.includes('underline')) nextStyle.underline = true;
    if (el.style.color) nextStyle.color = el.style.color;
    const fontAttrColor = el.getAttribute('color');
    if (fontAttrColor) nextStyle.color = fontAttrColor;

    if (el.style.fontFamily) {
      nextStyle.fontPreset = mapFontFamilyToPreset(el.style.fontFamily, nextStyle.fontPreset);
    }
    const fontAttrFace = el.getAttribute('face');
    if (fontAttrFace) {
      nextStyle.fontPreset = mapFontFamilyToPreset(fontAttrFace, nextStyle.fontPreset);
    }

    if (el.style.fontSize) {
      nextStyle.fontSizePx = parseFontSize(el.style.fontSize, nextStyle.fontSizePx);
    }
    const fontAttrSize = el.getAttribute('size');
    if (fontAttrSize) {
      const sizeMap: Record<string, number> = {
        '1': 18,
        '2': 20,
        '3': 24,
        '4': 28,
        '5': 34,
        '6': 40,
        '7': 46,
      };
      if (sizeMap[fontAttrSize]) nextStyle.fontSizePx = sizeMap[fontAttrSize];
    }

    const isBlockElement = ['DIV', 'P', 'H1', 'H2', 'H3', 'LI', 'BLOCKQUOTE'].includes(tag);

    if (isBlockElement && currentRuns.length > 0) {
      flushParagraph(false);
    }

    if (tag === 'LI') {
      currentRuns.push({ text: '• ', style: nextStyle });
    }

    el.childNodes.forEach((child) => walkNode(child, nextStyle));

    if (isBlockElement) {
      flushParagraph(tag === 'H1' || tag === 'H2');
    }
  };

  container.childNodes.forEach((child) => walkNode(child, baseStyle));
  if (currentRuns.length > 0) {
    flushParagraph(false);
  }

  return blocks;
}

function buildCanvasFont(style: TextRunStyle): string {
  const weight = style.bold ? '700' : '400';
  const slant = style.italic ? 'italic' : 'normal';
  return `${slant} ${weight} ${style.fontSizePx}px ${FONT_STACKS[style.fontPreset]}`;
}

export async function richHtmlToPdf(options: {
  title: string;
  headerText: string;
  htmlContent: string;
  pagesHtml?: string[];
  baseFontPreset: PdfFontPreset;
}): Promise<GeneratedPdfResult> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with available fonts
    }
  }

  const PAGE_W = 1240;
  const PAGE_H = 1754;
  const MARGIN_X = 96;
  const MAX_LINE_W = PAGE_W - MARGIN_X * 2;
  const hasHeader = options.headerText.trim().length > 0;
  const TOP_START_Y = hasHeader ? 168 : 112;
  const BOTTOM_LIMIT_Y = PAGE_H - 110;

  const pageSources =
    options.pagesHtml && options.pagesHtml.length > 0
      ? options.pagesHtml
      : [options.htmlContent];

  const canvases: HTMLCanvasElement[] = [];

  const createNewPageCanvas = (): {
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    y: number;
  } => {
    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W;
    canvas.height = PAGE_H;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);

    if (hasHeader) {
      ctx.save();
      ctx.font = `700 26px ${FONT_STACKS[options.baseFontPreset]}`;
      ctx.fillStyle = '#111311';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(options.headerText.trim(), MARGIN_X, 82, MAX_LINE_W);
      ctx.strokeStyle = '#D1D5DB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X, 106);
      ctx.lineTo(PAGE_W - MARGIN_X, 106);
      ctx.stroke();
      ctx.restore();
    }

    canvases.push(canvas);
    return { canvas, ctx, y: TOP_START_Y };
  };

  for (const sourceHtml of pageSources) {
    let active = createNewPageCanvas();

    const ensureVerticalSpace = (neededHeight: number) => {
      if (active.y + neededHeight > BOTTOM_LIMIT_Y) {
        active = createNewPageCanvas();
      }
    };

    const blocks = extractBlocksFromHtml(sourceHtml, options.baseFontPreset);

    for (const block of blocks) {
      if (block.type === 'page-break') {
        active = createNewPageCanvas();
        continue;
      }

      if (block.runs.length === 0) {
        active.y += 22;
        ensureVerticalSpace(22);
        continue;
      }

      const wordTokens: StyledToken[] = [];
      for (const run of block.runs) {
        const parts = run.text.split(/(\s+)/);
        for (const part of parts) {
          if (!part) continue;
          wordTokens.push({ text: part, style: run.style });
        }
      }

      const lines: { tokens: StyledToken[]; maxFontSize: number }[] = [];
      let currentLine: StyledToken[] = [];
      let currentLineWidth = 0;
      let currentMaxFont = 24;

      for (const tok of wordTokens) {
        active.ctx.font = buildCanvasFont(tok.style);
        const tokWidth = active.ctx.measureText(tok.text).width;
        const isWhitespace = /^\s+$/.test(tok.text);

        if (currentLine.length === 0 && isWhitespace) {
          continue;
        }

        if (currentLine.length > 0 && currentLineWidth + tokWidth > MAX_LINE_W && !isWhitespace) {
          lines.push({ tokens: currentLine, maxFontSize: currentMaxFont });
          currentLine = [{ ...tok, width: tokWidth }];
          currentLineWidth = tokWidth;
          currentMaxFont = tok.style.fontSizePx;
        } else {
          currentLine.push({ ...tok, width: tokWidth });
          currentLineWidth += tokWidth;
          currentMaxFont = Math.max(currentMaxFont, tok.style.fontSizePx);
        }
      }

      if (currentLine.length > 0) {
        lines.push({ tokens: currentLine, maxFontSize: currentMaxFont });
      }

      for (const line of lines) {
        const lineHeight = Math.round(line.maxFontSize * 1.52);
        ensureVerticalSpace(lineHeight);

        let cursorX = MARGIN_X;
        for (const tok of line.tokens) {
          const ctx = active.ctx;
          ctx.font = buildCanvasFont(tok.style);
          ctx.fillStyle = tok.style.color || '#111311';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText(tok.text, cursorX, active.y + line.maxFontSize);

          const drawW = tok.width ?? ctx.measureText(tok.text).width;
          if (tok.style.underline && tok.text.trim().length > 0) {
            ctx.strokeStyle = tok.style.color || '#111311';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(cursorX, active.y + line.maxFontSize + 4);
            ctx.lineTo(cursorX + drawW, active.y + line.maxFontSize + 4);
            ctx.stroke();
          }
          cursorX += drawW;
        }

        active.y += lineHeight;
      }

      active.y += block.isHeading ? 16 : 12;
    }
  }

  // Stamp clean page numbers at bottom of every page
  const { jsPDF } = await import('jspdf');
  const totalPages = canvases.length;
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pdfW = doc.internal.pageSize.getWidth();
  const pdfH = doc.internal.pageSize.getHeight();
  const previewDataUrls: string[] = [];

  canvases.forEach((canvas, idx) => {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.save();
      ctx.font = `500 18px ${FONT_STACKS.sans}`;
      ctx.fillStyle = '#6B7280';
      ctx.textAlign = 'right';
      ctx.fillText(`Page ${idx + 1} of ${totalPages}`, PAGE_W - MARGIN_X, PAGE_H - 52);
      if (options.title.trim()) {
        ctx.textAlign = 'left';
        ctx.fillText(options.title.trim(), MARGIN_X, PAGE_H - 52, PAGE_W / 2);
      }
      ctx.restore();
    }

    const pageDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    if (idx > 0) {
      doc.addPage('a4', 'portrait');
    }
    doc.addImage(pageDataUrl, 'JPEG', 0, 0, pdfW, pdfH, undefined, 'FAST');
    if (idx < 6) {
      previewDataUrls.push(pageDataUrl);
    }
  });

  const blob = doc.output('blob');
  return {
    blob,
    filename: sanitizeFilename(options.title, 'text_to_pdf.pdf'),
    pageCount: totalPages,
    previewDataUrls,
  };
}
