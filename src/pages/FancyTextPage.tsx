import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, CopyCheck, RotateCcw, Sparkles, Type } from 'lucide-react';
import {
  copyTextToClipboard,
  FANCY_TEXT_STYLES,
} from '../utils/fancyTextGenerators';

export const FancyTextPage: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const copyAllTimerRef = useRef<number | null>(null);

  const hasText = inputText.trim().length > 0;

  const generatedStyles = useMemo(() => {
    if (!hasText) return [];
    return FANCY_TEXT_STYLES.map((style, index) => ({
      ...style,
      index: index + 1,
      output: style.transform(inputText),
    }));
  }, [hasText, inputText]);

  const handleCopyOne = async (id: string, value: string) => {
    const ok = await copyTextToClipboard(value);
    if (!ok) return;
    setCopiedId(id);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleCopyAll = async () => {
    if (!hasText || generatedStyles.length === 0) return;
    const bundle = generatedStyles
      .map((item) => `${item.name}:\n${item.output}`)
      .join('\n\n');
    const ok = await copyTextToClipboard(bundle);
    if (!ok) return;
    setCopiedAll(true);
    if (copyAllTimerRef.current) {
      window.clearTimeout(copyAllTimerRef.current);
    }
    copyAllTimerRef.current = window.setTimeout(() => {
      setCopiedAll(false);
    }, 2000);
  };

  const handleClear = () => {
    setInputText('');
    setCopiedId(null);
    setCopiedAll(false);
  };

  return (
    <div className="space-y-5">
      {/* Intro Header Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
              Offline Unicode Studio · {FANCY_TEXT_STYLES.length} Styles
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
              Fancy Text
            </h1>
            <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-2xl">
              Type or paste your text below to instantly generate {FANCY_TEXT_STYLES.length} stylish
              Unicode fonts, flipped text, symbols, and emoji decorations — 100% offline.
            </p>
          </div>

          <div className="h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
            <Sparkles className="h-6 w-6" />
          </div>
        </div>
      </section>

      {/* Input & Global Actions Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="fancy-text-input"
            className="text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3]"
          >
            Enter Your Text
          </label>
          <span className="text-[11px] font-mono-tabular font-semibold text-[#646A63] dark:text-[#9BA399]">
            {inputText.length} {inputText.length === 1 ? 'character' : 'characters'}
          </span>
        </div>

        <textarea
          id="fancy-text-input"
          rows={3}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste any text, name, caption, or numbers here..."
          className="w-full p-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.05] dark:border-white/[0.08] text-sm sm:text-base font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:border-accent-400 focus:outline-none resize-y transition"
        />

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            disabled={!inputText}
            onClick={handleClear}
            className="min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] disabled:opacity-45 text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] inline-flex items-center gap-2 transition active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            disabled={!hasText}
            onClick={handleCopyAll}
            className="min-h-[44px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 disabled:opacity-45 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-sm transition active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
          >
            {copiedAll ? (
              <>
                <CopyCheck className="h-4 w-4" />
                <span>Copied All!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy All ({FANCY_TEXT_STYLES.length} Styles)</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Output Area: Friendly Empty State OR 20 Generated Style Cards */}
      {!hasText ? (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] text-center space-y-4">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
            <Type className="h-7 w-7" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Ready to Style Your Text
            </h2>
            <p className="text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
              Type or paste anything in the box above to see all {FANCY_TEXT_STYLES.length} fancy,
              bold, cursive, bubble, upside-down, and emoji-decorated styles right here.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInputText('Hello World 2026!')}
            className="min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 transition cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
            <span>Try Sample Text</span>
          </button>
        </section>
      ) : (
        <section aria-label="Generated Fancy Text Styles" className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Generated Styles ({generatedStyles.length})
            </h2>
            <span className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
              Tap Copy on any style
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {generatedStyles.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="h-6 min-w-[24px] px-1.5 rounded-lg bg-accent-100 dark:bg-accent-900 text-[11px] font-extrabold font-mono-tabular text-accent-700 dark:text-accent-300 inline-flex items-center justify-center shrink-0">
                          {item.index}
                        </span>
                        <h3 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                          {item.name}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#646A63] dark:text-[#9BA399]">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyOne(item.id, item.output)}
                      aria-label={`Copy ${item.name}`}
                      className={`min-h-[38px] px-3.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition active:scale-[0.97] cursor-pointer ${
                        isCopied
                          ? 'bg-accent-300 text-[#111311]'
                          : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#262C24]'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-sm sm:text-base font-medium text-[#111311] dark:text-[#F4F6F3] break-words whitespace-pre-wrap select-all">
                    {item.output}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
