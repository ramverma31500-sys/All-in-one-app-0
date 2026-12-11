import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bold,
  Check,
  Download,
  Eye,
  FilePlus2,
  FileText,
  Heading,
  ImagePlus,
  Italic,
  Languages,
  Loader2,
  Palette,
  Plus,
  Save,
  Trash2,
  Type,
  X,
} from 'lucide-react';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { dbService } from '../services/db';
import {
  deletePdfRecordFromStorage,
  GeneratedPdfResult,
  getSavedPdfRecords,
  imagesToPdf,
  PdfFontPreset,
  PdfImageInput,
  richHtmlToPdf,
  savePdfRecordToStorage,
  triggerPdfDownload,
} from '../services/pdfGenerator';
import { SavedPdfRecord } from '../types/app';

type PdfWorkspaceMode = 'hub' | 'img-to-pdf' | 'text-to-pdf';

interface TextPageItem {
  id: string;
  html: string;
}

const PAGE_BODY_MAX_HEIGHT = 440;

const COLOR_SWATCHES = [
  { label: 'Ink Black', hex: '#111311' },
  { label: 'Crimson Red', hex: '#DC2626' },
  { label: 'Cobalt Blue', hex: '#1D4ED8' },
  { label: 'Forest Green', hex: '#15803D' },
  { label: 'Royal Violet', hex: '#7C3AED' },
  { label: 'Amber Gold', hex: '#B45309' },
];

const FONT_OPTIONS: { id: PdfFontPreset; label: string; cssFamily: string }[] = [
  {
    id: 'sans',
    label: 'Plus Jakarta Sans',
    cssFamily: '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif',
  },
  {
    id: 'hindi',
    label: 'Hindi (Noto Devanagari)',
    cssFamily: '"Noto Sans Devanagari", "Plus Jakarta Sans", sans-serif',
  },
  {
    id: 'serif',
    label: 'Editorial Serif (Lora)',
    cssFamily: '"Lora", "Noto Sans Devanagari", serif',
  },
  {
    id: 'mono',
    label: 'Monospace',
    cssFamily: '"JetBrains Mono", "Noto Sans Devanagari", monospace',
  },
];

function createPage(html = ''): TextPageItem {
  return {
    id: `pg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    html,
  };
}

function placeCaretAtEnd(el: HTMLElement) {
  el.focus();
  const sel = window.getSelection();
  if (!sel) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}

export const ILovePdfPage: React.FC = () => {
  const [mode, setMode] = useState<PdfWorkspaceMode>('hub');
  const [savedPdfs, setSavedPdfs] = useState<SavedPdfRecord[]>(() => getSavedPdfRecords());
  const [previewModalRecord, setPreviewModalRecord] = useState<SavedPdfRecord | null>(null);

  useRegisterBackHandler(mode !== 'hub', () => setMode('hub'));
  useRegisterBackHandler(Boolean(previewModalRecord), () => setPreviewModalRecord(null));

  // ---- IMG TO PDF STATE ----
  const [images, setImages] = useState<PdfImageInput[]>([]);
  const [imgDocTitle, setImgDocTitle] = useState('My_Images_Document');
  const [pageFormat, setPageFormat] = useState<'a4' | 'letter'>('a4');
  const [orientation, setOrientation] = useState<'auto' | 'portrait' | 'landscape'>('auto');
  const [imgPreparing, setImgPreparing] = useState(false);
  const [imgProgress, setImgProgress] = useState(0);
  const [imgPdfResult, setImgPdfResult] = useState<GeneratedPdfResult | null>(null);
  const [imgError, setImgError] = useState('');
  const [imgDownloaded, setImgDownloaded] = useState(false);
  const imgFileInputRef = useRef<HTMLInputElement | null>(null);
  const imgTimerRef = useRef<number | null>(null);
  const imgPrepReqIdRef = useRef(0);
  const imgDocTitleRef = useRef(imgDocTitle);
  imgDocTitleRef.current = imgDocTitle;

  // ---- TEXT TO PDF STATE (Multi-Page) ----
  const [textDocId, setTextDocId] = useState<string>(() => `pdf_${Date.now()}`);
  const [textDocTitle, setTextDocTitle] = useState('My Document');
  const [headerText, setHeaderText] = useState('');
  const [baseFontPreset, setBaseFontPreset] = useState<PdfFontPreset>('sans');
  const [activeColor, setActiveColor] = useState('#111311');
  const [textPages, setTextPages] = useState<TextPageItem[]>(() => [createPage()]);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [editorTextStats, setEditorTextStats] = useState({ words: 0, chars: 0 });
  const [headerToast, setHeaderToast] = useState('');
  const [saveMenuOpen, setSaveMenuOpen] = useState(false);
  const [textExportLoading, setTextExportLoading] = useState(false);
  const [textExportProgress, setTextExportProgress] = useState(0);
  const [textPdfResult, setTextPdfResult] = useState<GeneratedPdfResult | null>(null);
  const [textError, setTextError] = useState('');
  const [textDownloaded, setTextDownloaded] = useState(false);

  const pageEditorRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pageCardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const initializedPagesRef = useRef<Set<string>>(new Set());
  const savedRangeRef = useRef<Range | null>(null);
  const isComposingRef = useRef(false);
  const textExportTimerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      imgPrepReqIdRef.current += 1;
      if (imgTimerRef.current) {
        window.clearInterval(imgTimerRef.current);
      }
      if (textExportTimerRef.current) {
        window.clearInterval(textExportTimerRef.current);
      }
    };
  }, []);

  // Hydrate newly mounted contentEditable page nodes once without overwriting live typing
  useEffect(() => {
    if (mode !== 'text-to-pdf') return;
    textPages.forEach((page) => {
      const el = pageEditorRefs.current[page.id];
      if (el && !initializedPagesRef.current.has(page.id)) {
        el.innerHTML = page.html;
        initializedPagesRef.current.add(page.id);
      }
    });
    recomputeStats(textPages);
  }, [mode, textPages]);

  const recomputeStats = (pagesSnapshot: TextPageItem[]) => {
    let combinedText = '';
    for (const p of pagesSnapshot) {
      const el = pageEditorRefs.current[p.id];
      const text = el ? el.innerText : p.html.replace(/<[^>]+>/g, ' ');
      combinedText += ` ${text}`;
    }
    const trimmed = combinedText.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = trimmed.length;
    setEditorTextStats({ words, chars });
  };

  const sanitizePdfFilename = (rawTitle: string, fallback = 'images_document'): string => {
    const clean = (rawTitle.trim() || fallback).replace(/[^a-zA-Z0-9_\- ]/g, '').trim() || fallback;
    return clean.toLowerCase().endsWith('.pdf') ? clean : `${clean}.pdf`;
  };

  // ---- IMG TO PDF HANDLERS ----
  const startImgPreparation = (
    nextImages: PdfImageInput[],
    nextFormat: 'a4' | 'letter' = pageFormat,
    nextOrientation: 'auto' | 'portrait' | 'landscape' = orientation,
    nextTitle: string = imgDocTitleRef.current
  ) => {
    const reqId = ++imgPrepReqIdRef.current;
    if (imgTimerRef.current) {
      window.clearInterval(imgTimerRef.current);
      imgTimerRef.current = null;
    }

    setImgPdfResult(null);
    setImgDownloaded(false);
    setImgError('');

    if (nextImages.length === 0) {
      setImgPreparing(false);
      setImgProgress(0);
      return;
    }

    setImgPreparing(true);
    setImgProgress(8);

    const startTime = Date.now();
    const durationMs = 3500;

    const pdfPromise = imagesToPdf(nextImages, {
      pageFormat: nextFormat,
      orientation: nextOrientation,
      marginMm: 10,
      title: nextTitle,
    });

    imgTimerRef.current = window.setInterval(() => {
      if (!isMountedRef.current || reqId !== imgPrepReqIdRef.current) {
        if (imgTimerRef.current) {
          window.clearInterval(imgTimerRef.current);
          imgTimerRef.current = null;
        }
        return;
      }
      const elapsed = Date.now() - startTime;
      const pct = Math.min(96, Math.round((elapsed / durationMs) * 100));
      setImgProgress(pct);

      if (elapsed >= durationMs) {
        if (imgTimerRef.current) {
          window.clearInterval(imgTimerRef.current);
          imgTimerRef.current = null;
        }
        pdfPromise
          .then((result) => {
            if (!isMountedRef.current || reqId !== imgPrepReqIdRef.current) return;
            setImgProgress(100);
            setImgPreparing(false);
            setImgPdfResult({
              ...result,
              filename: sanitizePdfFilename(imgDocTitleRef.current),
            });
          })
          .catch((err) => {
            if (!isMountedRef.current || reqId !== imgPrepReqIdRef.current) return;
            setImgPreparing(false);
            setImgError(err instanceof Error ? err.message : 'Failed to build PDF from images.');
          });
      }
    }, 100);
  };

  const handleImageFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const loaded: PdfImageInput[] = [];
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('image/')) continue;
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image'));
        reader.readAsDataURL(file);
      });
      if (dataUrl) {
        loaded.push({
          id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          dataUrl,
        });
      }
    }

    e.target.value = '';
    if (loaded.length === 0) return;

    const nextImages = [...images, ...loaded];
    setImages(nextImages);
    startImgPreparation(nextImages);
  };

  const handleMoveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    setImages(next);
    startImgPreparation(next);
  };

  const handleRemoveImage = (id: string) => {
    const next = images.filter((img) => img.id !== id);
    setImages(next);
    startImgPreparation(next);
  };

  const handleDownloadImagePdf = async () => {
    if (!imgPdfResult) return;
    const activeFilename = sanitizePdfFilename(imgDocTitle);
    triggerPdfDownload(imgPdfResult.blob, activeFilename);
    setImgDownloaded(true);

    const record: SavedPdfRecord = {
      id: `imgpdf_${Date.now()}`,
      title: activeFilename.replace(/\.pdf$/i, ''),
      kind: 'img-to-pdf',
      pageCount: imgPdfResult.pageCount,
      previewDataUrls: imgPdfResult.previewDataUrls,
      createdAt: Date.now(),
    };
    const updated = savePdfRecordToStorage(record);
    setSavedPdfs(updated);

    await dbService.logActivity({
      type: 'pdf',
      title: `Downloaded Image PDF (${imgPdfResult.pageCount} ${imgPdfResult.pageCount === 1 ? 'page' : 'pages'})`,
      detail: activeFilename,
    });
  };

  // ---- TEXT TO PDF MULTI-PAGE SELECTION & OVERFLOW HELPERS ----
  const getActiveEditorEl = (): HTMLDivElement | null => {
    const targetPage = textPages[activePageIndex] ?? textPages[0];
    return targetPage ? pageEditorRefs.current[targetPage.id] ?? null : null;
  };

  const captureSelection = (pageIdx?: number) => {
    if (typeof pageIdx === 'number') {
      setActivePageIndex(pageIdx);
    }
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const activePage = textPages[typeof pageIdx === 'number' ? pageIdx : activePageIndex];
    const editorEl = activePage ? pageEditorRefs.current[activePage.id] : null;
    if (editorEl && editorEl.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = (): HTMLDivElement | null => {
    const editorEl = getActiveEditorEl();
    if (!editorEl) return null;
    editorEl.focus();
    const sel = window.getSelection();
    if (sel && savedRangeRef.current && editorEl.contains(savedRangeRef.current.commonAncestorContainer)) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
    return editorEl;
  };

  const syncPageHtmlState = (pageId: string, html: string) => {
    setTextPages((prev) => prev.map((p) => (p.id === pageId ? { ...p, html } : p)));
  };

  const jumpToPage = (index: number) => {
    const target = textPages[index];
    if (!target) return;
    setActivePageIndex(index);
    const card = pageCardRefs.current[target.id];
    const editor = pageEditorRefs.current[target.id];
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      if (editor) {
        placeCaretAtEnd(editor);
      }
    }, 180);
  };

  const handleAddPage = () => {
    // Snapshot latest HTML from all mounted editors first
    const snapshot = textPages.map((p) => ({
      ...p,
      html: pageEditorRefs.current[p.id]?.innerHTML ?? p.html,
    }));
    const newPage = createPage('');
    const insertAt = Math.min(snapshot.length, activePageIndex + 1);
    const nextPages = [
      ...snapshot.slice(0, insertAt),
      newPage,
      ...snapshot.slice(insertAt),
    ];

    setTextPages(nextPages);
    setActivePageIndex(insertAt);
    setHeaderToast(`Page ${insertAt + 1} added below`);
    window.setTimeout(() => setHeaderToast(''), 2000);

    window.setTimeout(() => {
      const card = pageCardRefs.current[newPage.id];
      const editor = pageEditorRefs.current[newPage.id];
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (editor) {
        placeCaretAtEnd(editor);
      }
    }, 80);
  };

  const handleDeletePage = (index: number) => {
    if (textPages.length <= 1) return;
    const pageToRemove = textPages[index];
    initializedPagesRef.current.delete(pageToRemove.id);
    const nextPages = textPages.filter((_, idx) => idx !== index);
    const nextActive = Math.max(0, Math.min(activePageIndex, nextPages.length - 1));
    setTextPages(nextPages);
    setActivePageIndex(nextActive);
    recomputeStats(nextPages);
  };

  // Automatic overflow to next page when typing fills a page past PAGE_BODY_MAX_HEIGHT
  const handlePageInput = (pageIdx: number, pageId: string) => {
    const el = pageEditorRefs.current[pageId];
    if (!el) return;

    if (isComposingRef.current) {
      syncPageHtmlState(pageId, el.innerHTML);
      recomputeStats(textPages);
      return;
    }

    if (el.scrollHeight <= PAGE_BODY_MAX_HEIGHT) {
      syncPageHtmlState(pageId, el.innerHTML);
      recomputeStats(textPages);
      return;
    }

    // Extract overflowing tail content cleanly so current page fits within PAGE_BODY_MAX_HEIGHT
    const overflowFragments: string[] = [];

    // 1. Pop trailing child nodes while there are multiple children and page is still too tall
    while (el.scrollHeight > PAGE_BODY_MAX_HEIGHT && el.childNodes.length > 1) {
      const last = el.lastChild;
      if (!last) break;
      const wrapper = document.createElement('div');
      wrapper.appendChild(last.cloneNode(true));
      overflowFragments.unshift(wrapper.innerHTML);
      el.removeChild(last);
    }

    // 2. If a single block/text node itself overflows PAGE_BODY_MAX_HEIGHT, peel trailing words off
    if (el.scrollHeight > PAGE_BODY_MAX_HEIGHT && el.lastChild) {
      const targetNode = el.lastChild;
      const fullText = targetNode.textContent || '';
      const tokens = fullText.split(/(\s+)/);
      const movedTokens: string[] = [];

      while (el.scrollHeight > PAGE_BODY_MAX_HEIGHT && tokens.length > 2) {
        const popped = tokens.pop();
        if (popped !== undefined) {
          movedTokens.unshift(popped);
          targetNode.textContent = tokens.join('');
        }
      }

      if (movedTokens.length > 0) {
        const movedText = movedTokens.join('').trimStart();
        if (movedText) {
          overflowFragments.unshift(`<div>${movedText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`);
        }
      }
    }

    const overflowHtml = overflowFragments.join('');
    const currentCleanHtml = el.innerHTML;

    if (!overflowHtml.trim()) {
      syncPageHtmlState(pageId, currentCleanHtml);
      recomputeStats(textPages);
      return;
    }

    // Move overflow content onto next page (or create a new page automatically)
    const nextIdx = pageIdx + 1;
    const existingNextPage = textPages[nextIdx];
    const createdNextPage = existingNextPage ? null : createPage(overflowHtml);
    const targetPageId = existingNextPage ? existingNextPage.id : createdNextPage!.id;

    setTextPages((prev) => {
      const updated = prev.map((p, idx) =>
        idx === pageIdx
          ? { ...p, html: currentCleanHtml }
          : { ...p, html: pageEditorRefs.current[p.id]?.innerHTML ?? p.html }
      );

      if (nextIdx < updated.length) {
        const nextPage = updated[nextIdx];
        const combinedNextHtml = `${overflowHtml}${nextPage.html}`;
        updated[nextIdx] = { ...nextPage, html: combinedNextHtml };
        const nextEl = pageEditorRefs.current[nextPage.id];
        if (nextEl) {
          nextEl.innerHTML = combinedNextHtml;
        }
      } else if (createdNextPage) {
        updated.push(createdNextPage);
      }

      return updated;
    });

    setActivePageIndex(nextIdx);

    window.setTimeout(() => {
      if (!isMountedRef.current) return;
      const nextEl = pageEditorRefs.current[targetPageId];
      const nextCard = pageCardRefs.current[targetPageId];
      nextCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (nextEl) {
        placeCaretAtEnd(nextEl);
      }
    }, 40);
  };

  const applyInlineStyleSpan = (cssProps: Partial<CSSStyleDeclaration>) => {
    const editorEl = restoreSelection();
    const sel = window.getSelection();
    if (!editorEl || !sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);

    if (!range.collapsed) {
      const span = document.createElement('span');
      Object.assign(span.style, cssProps);
      try {
        span.appendChild(range.extractContents());
        range.insertNode(span);
        const newRange = document.createRange();
        newRange.selectNodeContents(span);
        sel.removeAllRanges();
        sel.addRange(newRange);
        savedRangeRef.current = newRange.cloneRange();
      } catch {
        if (cssProps.color) {
          document.execCommand('foreColor', false, cssProps.color);
        }
      }
    }
    const activePage = textPages[activePageIndex];
    if (activePage) {
      syncPageHtmlState(activePage.id, editorEl.innerHTML);
    }
  };

  const handleToggleBold = () => {
    const editorEl = restoreSelection();
    document.execCommand('bold', false);
    captureSelection(activePageIndex);
    const activePage = textPages[activePageIndex];
    if (activePage && editorEl) {
      syncPageHtmlState(activePage.id, editorEl.innerHTML);
    }
  };

  const handleToggleItalic = () => {
    const editorEl = restoreSelection();
    document.execCommand('italic', false);
    captureSelection(activePageIndex);
    const activePage = textPages[activePageIndex];
    if (activePage && editorEl) {
      syncPageHtmlState(activePage.id, editorEl.innerHTML);
    }
  };

  const handleApplyColor = (hex: string) => {
    setActiveColor(hex);
    const editorEl = restoreSelection();
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed) {
      document.execCommand('styleWithCSS', false, 'true');
      document.execCommand('foreColor', false, hex);
      captureSelection(activePageIndex);
      const activePage = textPages[activePageIndex];
      if (activePage && editorEl) {
        syncPageHtmlState(activePage.id, editorEl.innerHTML);
      }
    }
  };

  const handleApplyFont = (preset: PdfFontPreset) => {
    setBaseFontPreset(preset);
    const option = FONT_OPTIONS.find((f) => f.id === preset);
    if (!option) return;
    const editorEl = getActiveEditorEl();
    const sel = window.getSelection();
    if (
      sel &&
      sel.rangeCount > 0 &&
      !sel.getRangeAt(0).collapsed &&
      editorEl?.contains(sel.anchorNode)
    ) {
      applyInlineStyleSpan({ fontFamily: option.cssFamily });
    }
  };

  const handleApplyHeadingSize = (sizeType: 'normal' | 'large' | 'h1') => {
    if (sizeType === 'h1') {
      applyInlineStyleSpan({ fontSize: '24px', fontWeight: '700' });
    } else if (sizeType === 'large') {
      applyInlineStyleSpan({ fontSize: '19px' });
    } else {
      applyInlineStyleSpan({ fontSize: '16px', fontWeight: '400' });
    }
  };

  const handleSetHeaderFromSelection = () => {
    const sel = window.getSelection();
    let selectedText = sel?.toString().trim() || '';
    if (!selectedText && savedRangeRef.current) {
      selectedText = savedRangeRef.current.toString().trim();
    }

    if (selectedText) {
      setHeaderText(selectedText);
      setHeaderToast(
        `Header set to "${selectedText.slice(0, 32)}${selectedText.length > 32 ? '…' : ''}"`
      );
      window.setTimeout(() => setHeaderToast(''), 2500);
    } else {
      setHeaderToast('Select text inside any page first, then tap Header.');
      window.setTimeout(() => setHeaderToast(''), 2800);
    }
  };

  const handleInsertHindiSample = () => {
    const activePage = textPages[activePageIndex] ?? textPages[0];
    if (!activePage) return;
    const editorEl = pageEditorRefs.current[activePage.id];
    if (!editorEl) return;

    const sampleHtml =
      '<div><b>वार्षिक प्रगति रिपोर्ट 2026</b></div><div>यह दस्तावेज़ हिंदी और अंग्रेजी दोनों भाषाओं में पीडीएफ (PDF) बनाने के लिए तैयार है। आप किसी भी शब्द को सिलेक्ट करके <b>बोल्ड</b>, <span style="color: rgb(29, 78, 216);">रंगीन</span> या हेडर में जोड़ सकते हैं।</div>';

    if (editorEl.innerText.trim().length === 0) {
      editorEl.innerHTML = sampleHtml;
    } else {
      editorEl.innerHTML += sampleHtml;
    }
    setBaseFontPreset('hindi');
    syncPageHtmlState(activePage.id, editorEl.innerHTML);
    recomputeStats(textPages);
  };

  const collectLatestPagesHtml = (): string[] => {
    return textPages.map((p) => pageEditorRefs.current[p.id]?.innerHTML ?? p.html);
  };

  const handleSaveButtonTop = () => {
    const latestPages = collectLatestPagesHtml();
    const hasAnyText = latestPages.some((html) => {
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      return tmp.innerText.trim().length > 0;
    });

    if (!hasAnyText && !headerText.trim()) {
      setTextError('Please write some text before saving and downloading your PDF.');
      return;
    }
    setTextError('');

    const record: SavedPdfRecord = {
      id: textDocId,
      title: textDocTitle.trim() || 'Untitled Document',
      kind: 'text-to-pdf',
      pageCount: latestPages.length,
      headerText: headerText.trim(),
      htmlContent: latestPages.join('<hr data-page-break="true" />'),
      pagesHtml: latestPages,
      previewDataUrls: textPdfResult?.previewDataUrls ?? [],
      createdAt: Date.now(),
    };
    const updated = savePdfRecordToStorage(record);
    setSavedPdfs(updated);
    setTextDownloaded(false);
    setSaveMenuOpen(true);
  };

  const handleDownloadTextToPdf = async () => {
    const latestPages = collectLatestPagesHtml();
    setTextExportLoading(true);
    setTextExportProgress(10);
    setTextError('');

    const startTime = Date.now();
    const durationMs = 3500;

    try {
      const generationPromise = richHtmlToPdf({
        title: textDocTitle.trim() || 'My Document',
        headerText: headerText.trim(),
        htmlContent: latestPages.join('<hr data-page-break="true" />'),
        pagesHtml: latestPages,
        baseFontPreset,
      });

      await new Promise<void>((resolve) => {
        if (textExportTimerRef.current) {
          window.clearInterval(textExportTimerRef.current);
        }
        textExportTimerRef.current = window.setInterval(() => {
          if (!isMountedRef.current) {
            if (textExportTimerRef.current) {
              window.clearInterval(textExportTimerRef.current);
              textExportTimerRef.current = null;
            }
            resolve();
            return;
          }
          const elapsed = Date.now() - startTime;
          const pct = Math.min(96, Math.round((elapsed / durationMs) * 100));
          setTextExportProgress(pct);
          if (elapsed >= durationMs) {
            if (textExportTimerRef.current) {
              window.clearInterval(textExportTimerRef.current);
              textExportTimerRef.current = null;
            }
            resolve();
          }
        }, 100);
      });

      if (!isMountedRef.current) return;
      const result = await generationPromise;
      if (!isMountedRef.current) return;
      setTextExportProgress(100);
      setTextPdfResult(result);
      triggerPdfDownload(result.blob, result.filename);
      setTextDownloaded(true);

      const record: SavedPdfRecord = {
        id: textDocId,
        title: textDocTitle.trim() || 'My Document',
        kind: 'text-to-pdf',
        pageCount: result.pageCount,
        headerText: headerText.trim(),
        htmlContent: latestPages.join('<hr data-page-break="true" />'),
        pagesHtml: latestPages,
        previewDataUrls: result.previewDataUrls,
        createdAt: Date.now(),
      };
      const updated = savePdfRecordToStorage(record);
      setSavedPdfs(updated);

      await dbService.logActivity({
        type: 'pdf',
        title: `Downloaded TEXT TO PDF: "${record.title}"`,
        detail: `${result.pageCount} ${result.pageCount === 1 ? 'page' : 'pages'} saved to device`,
      });
    } catch (err) {
      if (isMountedRef.current) {
        setTextError(err instanceof Error ? err.message : 'Unable to generate PDF.');
      }
    } finally {
      if (textExportTimerRef.current) {
        window.clearInterval(textExportTimerRef.current);
        textExportTimerRef.current = null;
      }
      if (isMountedRef.current) {
        setTextExportLoading(false);
      }
    }
  };

  const handleOpenSavedDoc = (record: SavedPdfRecord) => {
    if (record.kind === 'text-to-pdf') {
      initializedPagesRef.current.clear();
      const restoredPages: TextPageItem[] =
        record.pagesHtml && record.pagesHtml.length > 0
          ? record.pagesHtml.map((html) => createPage(html))
          : [createPage(record.htmlContent || '')];

      setTextDocId(record.id);
      setTextDocTitle(record.title);
      setHeaderText(record.headerText || '');
      setTextPages(restoredPages);
      setActivePageIndex(0);
      setTextPdfResult(null);
      setTextDownloaded(false);
      setMode('text-to-pdf');
    } else {
      setPreviewModalRecord(record);
    }
  };

  const activeFontCss =
    FONT_OPTIONS.find((f) => f.id === baseFontPreset)?.cssFamily || FONT_OPTIONS[0].cssFamily;

  return (
    <div className="space-y-6">
      {/* ==================== HUB VIEW ==================== */}
      {mode === 'hub' && (
        <>
          <div className="rounded-3xl bg-gradient-to-br from-[#FFE4E6] via-[#FECDD3] to-[#FDA4AF] dark:from-[#3B1219] dark:via-[#4C1722] dark:to-[#2B0E14] p-6 sm:p-7 text-[#111311] dark:text-[#F4F6F3] shadow-sm border border-rose-200/70 dark:border-rose-900/40">
            <p className="text-xs font-bold text-rose-800 dark:text-rose-200">
              Offline PDF Toolkit · English &amp; Hindi Ready
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
              I LOVE PDF
            </h1>
            <p className="mt-1.5 text-sm text-[#111311]/80 dark:text-white/80 max-w-xl">
              Convert gallery photos into multi-page PDFs or write formatted multi-page documents
              with custom headers, colors, bold styling, and Hindi font support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('img-to-pdf')}
              className="rounded-3xl bg-white dark:bg-[#151815] p-6 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex flex-col justify-between gap-5 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="h-12 w-12 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
                  <ImagePlus className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-accent-600 dark:text-accent-300">
                  Open Tool →
                </span>
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  IMG TO PDF
                </h2>
                <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399]">
                  Add one or multiple photos, arrange page order, and download a crisp A4 or Letter
                  PDF in seconds.
                </p>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                initializedPagesRef.current.clear();
                setTextDocId(`pdf_${Date.now()}`);
                setTextDocTitle('My Document');
                setHeaderText('');
                setTextPages([createPage('')]);
                setActivePageIndex(0);
                setTextPdfResult(null);
                setTextDownloaded(false);
                setMode('text-to-pdf');
              }}
              className="rounded-3xl bg-white dark:bg-[#151815] p-6 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex flex-col justify-between gap-5 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-accent-600 dark:text-accent-300">
                  Open Editor →
                </span>
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  TEXT TO PDF
                </h2>
                <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399]">
                  Type across multi-page sheets in English or Hindi, highlight text for
                  bold/colors/headers, save, and export PDF.
                </p>
              </div>
            </motion.button>
          </div>

          <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Saved PDFs &amp; Documents
                </h2>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  Re-open saved documents or inspect exported PDF pages on your phone
                </p>
              </div>
              <span className="text-xs font-mono-tabular font-bold text-[#646A63] dark:text-[#9BA399]">
                {savedPdfs.length} saved
              </span>
            </div>

            {savedPdfs.length === 0 ? (
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-6 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
                PDFs you save or download from IMG TO PDF and TEXT TO PDF will appear here for quick
                viewing.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {savedPdfs.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 flex flex-col justify-between gap-3 border border-black/[0.04] dark:border-white/[0.06]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-accent-600 dark:text-accent-300">
                          {rec.kind === 'img-to-pdf' ? 'IMG TO PDF' : 'TEXT TO PDF'} ·{' '}
                          {rec.pageCount} {rec.pageCount === 1 ? 'page' : 'pages'}
                        </p>
                        <h3 className="mt-0.5 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                          {rec.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSavedPdfs(deletePdfRecordFromStorage(rec.id))}
                        aria-label={`Delete ${rec.title}`}
                        className="h-8 w-8 rounded-xl flex items-center justify-center text-[#646A63] hover:text-rose-600 hover:bg-white dark:hover:bg-[#151815] transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {rec.previewDataUrls.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setPreviewModalRecord(rec)}
                        className="aspect-[3/2] w-full overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-white cursor-pointer"
                      >
                        <img
                          src={rec.previewDataUrls[0]}
                          alt={`${rec.title} preview`}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenSavedDoc(rec)}
                        className="flex-1 min-h-[38px] px-3 rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] hover:bg-accent-300 hover:text-[#111311] transition cursor-pointer"
                      >
                        {rec.kind === 'text-to-pdf' ? 'Edit / Export' : 'View Pages'}
                      </button>
                      {rec.previewDataUrls.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setPreviewModalRecord(rec)}
                          aria-label={`Preview ${rec.title}`}
                          className="min-h-[38px] px-3 rounded-xl bg-white dark:bg-[#151815] text-xs font-bold text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white transition cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* ==================== IMG TO PDF VIEW ==================== */}
      {mode === 'img-to-pdf' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMode('hub')}
              className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to I LOVE PDF</span>
            </button>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              IMG TO PDF
            </h1>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
            <input
              ref={imgFileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageFilesSelected}
              className="hidden"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Select Images to Convert
                </h2>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399] mt-0.5">
                  Add JPG, PNG, or WebP photos. Your Download PDF button appears automatically after
                  preparation.
                </p>
              </div>

              <button
                type="button"
                onClick={() => imgFileInputRef.current?.click()}
                className="min-h-[46px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition cursor-pointer shrink-0"
              >
                <ImagePlus className="h-5 w-5" />
                <span>{images.length === 0 ? 'Add Images' : 'Add More Images'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
              <div>
                <label
                  htmlFor="img-pdf-title"
                  className="block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1"
                >
                  PDF Filename
                </label>
                <input
                  id="img-pdf-title"
                  type="text"
                  value={imgDocTitle}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setImgDocTitle(nextVal);
                    setImgDownloaded(false);
                    setImgPdfResult((prev) =>
                      prev ? { ...prev, filename: sanitizePdfFilename(nextVal) } : null
                    );
                  }}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.05] dark:border-white/[0.08] focus:border-accent-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="img-pdf-size"
                  className="block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1"
                >
                  Page Size
                </label>
                <select
                  id="img-pdf-size"
                  value={pageFormat}
                  onChange={(e) => {
                    const nextFmt = e.target.value as 'a4' | 'letter';
                    setPageFormat(nextFmt);
                    if (images.length > 0) {
                      startImgPreparation(images, nextFmt, orientation, imgDocTitle);
                    }
                  }}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.05] dark:border-white/[0.08] focus:border-accent-400 focus:outline-none"
                >
                  <option value="a4">A4 (Standard)</option>
                  <option value="letter">US Letter</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="img-pdf-orientation"
                  className="block text-xs font-bold text-[#646A63] dark:text-[#9BA399] mb-1"
                >
                  Orientation
                </label>
                <select
                  id="img-pdf-orientation"
                  value={orientation}
                  onChange={(e) => {
                    const nextOri = e.target.value as 'auto' | 'portrait' | 'landscape';
                    setOrientation(nextOri);
                    if (images.length > 0) {
                      startImgPreparation(images, pageFormat, nextOri, imgDocTitle);
                    }
                  }}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] border border-black/[0.05] dark:border-white/[0.08] focus:border-accent-400 focus:outline-none"
                >
                  <option value="auto">Auto (Match Photo)</option>
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Landscape</option>
                </select>
              </div>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
                {images.map((img, idx) => (
                  <div
                    key={img.id}
                    className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-2.5 border border-black/[0.05] dark:border-white/[0.08] flex flex-col gap-2"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-white">
                      <img
                        src={img.dataUrl}
                        alt={img.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-[#111311]/80 text-white text-[11px] font-mono-tabular font-bold">
                        Page {idx + 1}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#111311] dark:text-[#F4F6F3] truncate">
                      {img.name}
                    </p>

                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move image up"
                          className="h-8 w-8 rounded-lg bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-[#F4F6F3] disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, 1)}
                          disabled={idx === images.length - 1}
                          aria-label="Move image down"
                          className="h-8 w-8 rounded-lg bg-white dark:bg-[#151815] flex items-center justify-center text-[#111311] dark:text-[#F4F6F3] disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(img.id)}
                        aria-label={`Remove ${img.name}`}
                        className="h-8 w-8 rounded-lg bg-white dark:bg-[#151815] flex items-center justify-center text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {imgPreparing && (
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 space-y-3 border border-black/[0.05] dark:border-white/[0.08]">
                <div className="flex items-center justify-between text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-accent-600 dark:text-accent-300" />
                    <span>
                      Preparing PDF from {images.length}{' '}
                      {images.length === 1 ? 'image' : 'images'}...
                    </span>
                  </span>
                  <span className="font-mono-tabular text-xs">{imgProgress}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent-400 transition-all duration-100"
                    style={{ width: `${imgProgress}%` }}
                  />
                </div>
              </div>
            )}

            {imgError && (
              <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 p-4 text-sm font-semibold text-rose-700 dark:text-rose-300">
                {imgError}
              </div>
            )}

            {imgPdfResult && !imgPreparing && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-accent-100 dark:bg-accent-900 border border-accent-400 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-bold text-accent-700 dark:text-accent-300">
                    PDF Ready · {imgPdfResult.pageCount}{' '}
                    {imgPdfResult.pageCount === 1 ? 'Page' : 'Pages'}
                  </p>
                  <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] mt-0.5">
                    {imgPdfResult.filename}
                  </h3>
                  {imgDownloaded && (
                    <p className="text-xs font-semibold text-accent-700 dark:text-accent-300 mt-1 inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" />
                      <span>Downloaded and saved to device</span>
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleDownloadImagePdf}
                  className="min-h-[48px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition cursor-pointer shrink-0"
                >
                  <Download className="h-5 w-5" />
                  <span>Download PDF</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TEXT TO PDF VIEW (MULTI-PAGE) ==================== */}
      {mode === 'text-to-pdf' && (
        <div className="space-y-4">
          {/* Top Save Bar */}
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <button
                type="button"
                onClick={() => setMode('hub')}
                aria-label="Back to I LOVE PDF"
                className="h-10 w-10 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shrink-0 hover:bg-accent-300 hover:text-[#111311] transition cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <div className="min-w-0 flex-1 max-w-sm">
                <label htmlFor="text-pdf-doc-title" className="sr-only">
                  Document Title
                </label>
                <input
                  id="text-pdf-doc-title"
                  type="text"
                  value={textDocTitle}
                  onChange={(e) => setTextDocTitle(e.target.value)}
                  placeholder="Document Title"
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] border border-transparent focus:border-accent-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden sm:inline text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                {editorTextStats.words} words · {textPages.length}{' '}
                {textPages.length === 1 ? 'page' : 'pages'}
              </span>

              <button
                type="button"
                onClick={handleSaveButtonTop}
                className="min-h-[42px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center gap-2 shadow-sm transition cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>Save</span>
              </button>
            </div>
          </div>

          {textError && (
            <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-3.5 text-xs font-bold text-rose-700 dark:text-rose-300">
              {textError}
            </div>
          )}

          {/* Rich Formatting Toolbar */}
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-3.5 sm:p-4 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleToggleBold}
                className="min-h-[38px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-accent-300 hover:text-[#111311] text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Bold className="h-4 w-4" />
                <span>Bold</span>
              </button>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleToggleItalic}
                className="min-h-[38px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-accent-300 hover:text-[#111311] text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Italic className="h-4 w-4" />
                <span>Italic</span>
              </button>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleSetHeaderFromSelection}
                className="min-h-[38px] px-3.5 rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer"
              >
                <Heading className="h-4 w-4" />
                <span>Header</span>
              </button>

              <div className="inline-flex items-center rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] p-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleApplyHeadingSize('normal')}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#111311] dark:text-[#F4F6F3] hover:bg-white dark:hover:bg-[#151815] transition cursor-pointer"
                >
                  Normal
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleApplyHeadingSize('large')}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#111311] dark:text-[#F4F6F3] hover:bg-white dark:hover:bg-[#151815] transition cursor-pointer"
                >
                  Large
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleApplyHeadingSize('h1')}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#111311] dark:text-[#F4F6F3] hover:bg-white dark:hover:bg-[#151815] transition cursor-pointer"
                >
                  Title
                </button>
              </div>

              <div className="inline-flex items-center gap-1.5 bg-[#F4F5F2] dark:bg-[#1E221D] rounded-xl px-2.5 min-h-[38px]">
                <Type className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300 shrink-0" />
                <label htmlFor="pdf-font-select" className="sr-only">
                  Font Style
                </label>
                <select
                  id="pdf-font-select"
                  value={baseFontPreset}
                  onChange={(e) => handleApplyFont(e.target.value as PdfFontPreset)}
                  className="bg-transparent text-xs font-bold text-[#111311] dark:text-[#F4F6F3] focus:outline-none cursor-pointer py-1"
                >
                  {FONT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-white dark:bg-[#151815]">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleAddPage}
                className="min-h-[38px] px-3.5 rounded-xl bg-accent-100 dark:bg-accent-900 hover:bg-accent-300 text-accent-700 dark:text-accent-300 hover:text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Page</span>
              </button>

              <button
                type="button"
                onClick={handleInsertHindiSample}
                className="min-h-[38px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-accent-300 hover:text-[#111311] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>हिंदी Sample</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/[0.05] dark:border-white/[0.06]">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#646A63] dark:text-[#9BA399] mr-1">
                <Palette className="h-3.5 w-3.5" />
                <span>Text Color:</span>
              </span>

              {COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleApplyColor(swatch.hex)}
                  aria-label={`Set color ${swatch.label}`}
                  title={swatch.label}
                  className={`h-7 w-7 rounded-full border-2 transition cursor-pointer ${
                    activeColor === swatch.hex
                      ? 'border-accent-400 scale-110'
                      : 'border-white dark:border-[#151815]'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}

              <label
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                title="Custom color"
              >
                <input
                  type="color"
                  value={activeColor}
                  onMouseDown={() => captureSelection(activePageIndex)}
                  onChange={(e) => handleApplyColor(e.target.value)}
                  className="h-4 w-4 rounded border-0 bg-transparent cursor-pointer"
                />
                <span>Custom</span>
              </label>

              {headerToast && (
                <span className="ml-auto text-xs font-bold text-accent-600 dark:text-accent-300">
                  {headerToast}
                </span>
              )}
            </div>
          </div>

          {/* Live Page Switcher & Indicator Bar */}
          <div className="rounded-2xl bg-white dark:bg-[#151815] px-4 py-3 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3] mr-1.5">
                Pages ({textPages.length}):
              </span>
              {textPages.map((page, idx) => {
                const isCurrent = idx === activePageIndex;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => jumpToPage(idx)}
                    className={`min-h-[34px] px-3 rounded-xl text-xs font-bold font-mono-tabular transition cursor-pointer ${
                      isCurrent
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
                    }`}
                  >
                    Page {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAddPage}
              className="min-h-[34px] px-3 rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Page</span>
            </button>
          </div>

          {/* Document Header Editor Strip */}
          <div className="rounded-2xl bg-white dark:bg-[#151815] px-5 py-3.5 border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-accent-600 dark:text-accent-300 uppercase tracking-wide">
                Running Header (Applied to All Pages)
              </p>
              <input
                type="text"
                value={headerText}
                onChange={(e) => setHeaderText(e.target.value)}
                placeholder="Select any text on a page and click 'Header' (or type header here)..."
                style={{ fontFamily: activeFontCss }}
                className="mt-0.5 w-full bg-transparent text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] placeholder:font-normal focus:outline-none"
              />
            </div>
            {headerText && (
              <button
                type="button"
                onClick={() => setHeaderText('')}
                aria-label="Clear header"
                className="h-8 w-8 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center text-[#646A63] hover:text-[#111311] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Stacked Multi-Page Paper Sheets */}
          <div className="space-y-5">
            {textPages.map((page, pageIdx) => {
              const isCurrentPage = pageIdx === activePageIndex;
              return (
                <div
                  key={page.id}
                  ref={(el) => {
                    pageCardRefs.current[page.id] = el;
                  }}
                  onClick={() => setActivePageIndex(pageIdx)}
                  className={`rounded-3xl bg-white text-[#111311] shadow-[0_10px_30px_rgba(0,0,0,0.06)] border-2 transition overflow-hidden ${
                    isCurrentPage ? 'border-accent-400' : 'border-black/[0.08]'
                  }`}
                >
                  {/* Page Top Header Preview */}
                  {headerText.trim() && (
                    <div className="px-5 sm:px-8 py-3.5 bg-[#F8F9F6] border-b border-black/[0.08]">
                      <p
                        style={{ fontFamily: activeFontCss }}
                        className="text-sm sm:text-base font-extrabold text-[#111311] truncate"
                      >
                        {headerText}
                      </p>
                    </div>
                  )}

                  {/* Page Body Editable Area (auto-overflows to next page at PAGE_BODY_MAX_HEIGHT) */}
                  <div className="p-5 sm:p-8">
                    <div
                      ref={(el) => {
                        pageEditorRefs.current[page.id] = el;
                        if (el && !initializedPagesRef.current.has(page.id)) {
                          el.innerHTML = page.html;
                          initializedPagesRef.current.add(page.id);
                        }
                      }}
                      contentEditable
                      suppressContentEditableWarning
                      onFocus={() => setActivePageIndex(pageIdx)}
                      onCompositionStart={() => {
                        isComposingRef.current = true;
                      }}
                      onCompositionEnd={() => {
                        isComposingRef.current = false;
                        handlePageInput(pageIdx, page.id);
                      }}
                      onInput={() => handlePageInput(pageIdx, page.id)}
                      onMouseUp={() => captureSelection(pageIdx)}
                      onKeyUp={() => captureSelection(pageIdx)}
                      onBlur={() => captureSelection(pageIdx)}
                      style={{
                        fontFamily: activeFontCss,
                        minHeight: '340px',
                      }}
                      aria-label={`Page ${pageIdx + 1} text editor`}
                      className="w-full text-base leading-relaxed text-[#111311] focus:outline-none whitespace-pre-wrap break-words empty:before:content-[attr(data-placeholder)] empty:before:text-[#9BA399]"
                      data-placeholder={
                        pageIdx === 0
                          ? 'यहाँ हिंदी या English में लिखें... Filling this page automatically continues typing onto Page 2 below.'
                          : `Page ${pageIdx + 1} — Continue writing here...`
                      }
                    />
                  </div>

                  {/* Page Footer Strip */}
                  <div className="px-5 sm:px-8 py-2.5 bg-[#F8F9F6] border-t border-black/[0.08] flex items-center justify-between gap-2 text-xs text-[#646A63]">
                    <span className="font-mono-tabular font-bold text-[#111311]">
                      Page {pageIdx + 1} of {textPages.length}
                      {isCurrentPage ? ' · Active' : ''}
                    </span>

                    <div className="flex items-center gap-2">
                      {textPages.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePage(pageIdx);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove Page</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Add Page CTA */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={handleAddPage}
              className="min-h-[44px] px-5 rounded-2xl bg-white dark:bg-[#151815] border border-dashed border-accent-400 text-sm font-extrabold text-accent-700 dark:text-accent-300 inline-flex items-center gap-2 hover:bg-accent-100 dark:hover:bg-accent-900 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Page {textPages.length + 1} Below</span>
            </button>
          </div>

          {/* Exported PDF Pages Preview directly visible on phone/screen */}
          {textPdfResult && (
            <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-accent-400 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
                    Saved &amp; Ready on Device · {textPdfResult.pageCount}{' '}
                    {textPdfResult.pageCount === 1 ? 'Page' : 'Pages'}
                  </p>
                  <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                    {textPdfResult.filename}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => triggerPdfDownload(textPdfResult.blob, textPdfResult.filename)}
                  className="min-h-[42px] px-4 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Again</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {textPdfResult.previewDataUrls.map((url, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white shadow-sm"
                  >
                    <img
                      src={url}
                      alt={`Rendered PDF Page ${idx + 1}`}
                      className="w-full h-auto block"
                    />
                    <div className="px-3 py-2 bg-[#F4F5F2] text-xs font-mono-tabular font-bold text-[#111311] text-center">
                      Page {idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ==================== SAVE & DOWNLOAD MENU MODAL ==================== */}
      {saveMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Save and Download TEXT TO PDF Menu"
          onClick={() => {
            if (!textExportLoading) setSaveMenuOpen(false);
          }}
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-2xl border border-black/10 dark:border-white/10 space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
                  Document Saved Locally
                </p>
                <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3] mt-0.5">
                  {textDocTitle.trim() || 'My Document'}
                </h2>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399] mt-0.5">
                  {editorTextStats.words} words · {textPages.length}{' '}
                  {textPages.length === 1 ? 'page' : 'pages'}
                  {headerText.trim() ? ` · Header: "${headerText.trim()}"` : ''}
                </p>
              </div>
              <button
                type="button"
                disabled={textExportLoading}
                onClick={() => setSaveMenuOpen(false)}
                aria-label="Close save menu"
                className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center text-[#646A63] hover:text-[#111311] disabled:opacity-40 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {textExportLoading ? (
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 space-y-3">
                <div className="flex items-center justify-between text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-accent-600 dark:text-accent-300" />
                    <span>Creating TEXT TO PDF...</span>
                  </span>
                  <span className="font-mono-tabular text-xs">{textExportProgress}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent-400 transition-all duration-100"
                    style={{ width: `${textExportProgress}%` }}
                  />
                </div>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  Formatting headers, Hindi/English glyphs, bold styling, and all {textPages.length}{' '}
                  {textPages.length === 1 ? 'page' : 'pages'}...
                </p>
              </div>
            ) : textDownloaded ? (
              <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 border border-accent-400 p-4 space-y-3">
                <p className="text-sm font-extrabold text-accent-700 dark:text-accent-300 inline-flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  <span>PDF Downloaded &amp; Saved!</span>
                </p>
                <p className="text-xs text-[#111311] dark:text-[#F4F6F3]">
                  Your PDF is saved on your device and visible below the editor.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSaveMenuOpen(false)}
                    className="flex-1 min-h-[42px] rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-extrabold cursor-pointer"
                  >
                    View Rendered Pages
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleDownloadTextToPdf}
                  className="w-full min-h-[50px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
                >
                  <Download className="h-5 w-5" />
                  <span>Download TEXT TO PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSaveMenuOpen(false)}
                  className="w-full min-h-[44px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-2 hover:opacity-85 transition cursor-pointer"
                >
                  <FilePlus2 className="h-4 w-4" />
                  <span>Continue Editing</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* ==================== SAVED PDF PAGE PREVIEW MODAL ==================== */}
      {previewModalRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewModalRecord.title}`}
          onClick={() => setPreviewModalRecord(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-2xl border border-black/10 dark:border-white/10 space-y-4"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div>
                <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  {previewModalRecord.title}
                </h2>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  {previewModalRecord.pageCount}{' '}
                  {previewModalRecord.pageCount === 1 ? 'Page' : 'Pages'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalRecord(null)}
                aria-label="Close preview"
                className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center text-[#646A63] hover:text-[#111311] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              {previewModalRecord.previewDataUrls.map((url, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white"
                >
                  <img
                    src={url}
                    alt={`${previewModalRecord.title} page ${idx + 1}`}
                    className="w-full h-auto block"
                  />
                  <div className="px-3 py-1.5 bg-[#F4F5F2] text-xs font-mono-tabular font-bold text-[#111311] text-center">
                    Page {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
