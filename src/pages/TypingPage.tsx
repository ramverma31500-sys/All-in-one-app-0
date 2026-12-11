import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BarChart3,
  Clock,
  Gauge,
  Keyboard,
  Loader2,
  Play,
  RotateCcw,
  Target,
  Trash2,
} from 'lucide-react';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';

type TypingScreenMode = 'home' | 'start' | 'loading' | 'test' | 'summary' | 'results';

export interface TypingResultRecord {
  id: string;
  wpm: number;
  accuracy: number;
  correctWords: number;
  mistakes: number;
  createdAt: number;
}

const TYPING_HISTORY_KEY = 'aio_typing_results_v1';
const TEST_DURATION_SECONDS = 60;

const TYPING_PASSAGES: string[] = [
  'Practice makes every skill stronger when you focus on accuracy before speed. Take steady breaths, read one word ahead, and keep your fingers relaxed on the home row as you move cleanly from sentence to sentence.',
  'Technology works best when simple tools stay fast, reliable, and offline. Whether you are writing notes, solving quick math, or practicing your typing rhythm, consistent daily habits always build lasting confidence.',
  'Morning sunlight filtered through the tall green trees while commuters walked calmly down the quiet street. A small notebook rested on the wooden desk beside a warm cup of tea ready for another productive day.',
  'Good communication begins with clear thoughts and careful attention to every detail. When you slow down just enough to avoid careless errors, your natural typing pace improves faster than rushing through mistakes.',
  'Every great project starts with a single small step taken with patience and curiosity. Keep your eyes on the upcoming word, correct any slip right away, and enjoy watching your progress climb day after day.',
];

function buildPassageQueue(startIndex?: number): string[] {
  const seed =
    typeof startIndex === 'number'
      ? startIndex % TYPING_PASSAGES.length
      : Math.floor(Math.random() * TYPING_PASSAGES.length);
  const ordered: string[] = [];
  for (let i = 0; i < TYPING_PASSAGES.length; i += 1) {
    ordered.push(TYPING_PASSAGES[(seed + i) % TYPING_PASSAGES.length]);
  }
  return ordered.join(' ').split(/\s+/).filter(Boolean);
}

function loadTypingHistory(): TypingResultRecord[] {
  try {
    const raw = localStorage.getItem(TYPING_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TypingResultRecord[]) : [];
  } catch {
    return [];
  }
}

function saveTypingHistory(records: TypingResultRecord[]) {
  try {
    localStorage.setItem(TYPING_HISTORY_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage errors
  }
}

export function clearTypingHistory() {
  try {
    localStorage.removeItem(TYPING_HISTORY_KEY);
  } catch {
    // Ignore
  }
}

function formatTimerClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function formatResultDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const TypingPage: React.FC = () => {
  const [screen, setScreen] = useState<TypingScreenMode>('home');
  const [history, setHistory] = useState<TypingResultRecord[]>(() => loadTypingHistory());

  useRegisterBackHandler(screen !== 'home', () => setScreen('home'));

  // 3-second pre-test loader countdown
  const [prepCountdown, setPrepCountdown] = useState(3);

  // Active test state
  const [words, setWords] = useState<string[]>(() => buildPassageQueue(0));
  const [wordIndex, setWordIndex] = useState(0);
  const [typedInput, setTypedInput] = useState('');
  const [isWordWrong, setIsWordWrong] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TEST_DURATION_SECONDS);
  const [correctChars, setCorrectChars] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [latestSummary, setLatestSummary] = useState<TypingResultRecord | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const activeWordRef = useRef<HTMLSpanElement | null>(null);
  const finishedRef = useRef(false);

  // Keep refs of live stats so timer completion always reads fresh totals
  const statsRef = useRef({ wordIndex: 0, correctChars: 0, mistakes: 0, typedInput: '', isWordWrong: false });
  statsRef.current = { wordIndex, correctChars, mistakes, typedInput, isWordWrong };

  const prepareNewTest = useCallback(() => {
    setWords(buildPassageQueue());
    setWordIndex(0);
    setTypedInput('');
    setIsWordWrong(false);
    setTimerStarted(false);
    setSecondsLeft(TEST_DURATION_SECONDS);
    setCorrectChars(0);
    setMistakes(0);
    finishedRef.current = false;
  }, []);

  const beginStartLoading = () => {
    prepareNewTest();
    setPrepCountdown(3);
    setScreen('loading');
  };

  // 3-second loading countdown before showing the sentence
  useEffect(() => {
    if (screen !== 'loading') return;
    if (prepCountdown <= 0) {
      setScreen('test');
      return;
    }
    const timer = window.setTimeout(() => {
      setPrepCountdown((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [screen, prepCountdown]);

  // Auto-focus typing box when test screen appears
  useEffect(() => {
    if (screen === 'test') {
      const id = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [screen]);

  // Keep active word scrolled neatly into view
  useEffect(() => {
    if (screen === 'test' && activeWordRef.current) {
      activeWordRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [screen, wordIndex]);

  const finishTest = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const { wordIndex: completedWords, correctChars: completedChars, mistakes: totalMistakes, typedInput: partial, isWordWrong: partialWrong } =
      statsRef.current;

    const partialValidChars = !partialWrong ? partial.length : 0;
    const totalValidChars = completedChars + partialValidChars;
    const wpm = Math.max(0, Math.round(totalValidChars / 5));
    const totalKeystrokes = totalValidChars + totalMistakes;
    const accuracy =
      totalKeystrokes > 0
        ? Math.max(0, Math.min(100, Math.round((totalValidChars / totalKeystrokes) * 100)))
        : 100;

    const record: TypingResultRecord = {
      id: `typing_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      wpm,
      accuracy,
      correctWords: completedWords,
      mistakes: totalMistakes,
      createdAt: Date.now(),
    };

    setHistory((prev) => {
      const next = [record, ...prev];
      saveTypingHistory(next);
      return next;
    });
    setLatestSummary(record);
    setTimerStarted(false);
    setScreen('summary');
  }, []);

  // 1-minute countdown timer (runs only after user types first character)
  useEffect(() => {
    if (screen !== 'test' || !timerStarted) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [screen, timerStarted]);

  // Finalize test cleanly outside state updaters when countdown reaches 0
  useEffect(() => {
    if (screen === 'test' && timerStarted && secondsLeft === 0) {
      finishTest();
    }
  }, [screen, timerStarted, secondsLeft, finishTest]);

  const targetWord = words[wordIndex] ?? '';

  // Extend passage queue seamlessly if typist nears end before 1 min expires
  useEffect(() => {
    if (screen === 'test' && words.length - wordIndex < 18) {
      setWords((prev) => [...prev, ...buildPassageQueue()]);
    }
  }, [screen, words.length, wordIndex]);

  const handleTypingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (screen !== 'test' || finishedRef.current) return;

    const raw = e.target.value;

    // Start the 1-minute timer on the very first character typed
    if (!timerStarted && raw.length > 0) {
      setTimerStarted(true);
    }

    // Handle spacebar / word boundary submission
    if (raw.endsWith(' ')) {
      const candidate = raw.slice(0, -1);

      // Only allow advancing if the entire word is typed accurately with no error
      if (candidate === targetWord && !isWordWrong) {
        setCorrectChars((c) => c + targetWord.length + 1);
        setWordIndex((idx) => idx + 1);
        setTypedInput('');
        setIsWordWrong(false);
        return;
      }

      // If empty space pressed before typing word, ignore cleanly
      if (candidate.length === 0) {
        return;
      }

      // Pressed space on an incomplete or wrong word -> mark word RED and block advancing
      if (!isWordWrong) {
        setMistakes((m) => m + 1);
      }
      setTypedInput(candidate);
      setIsWordWrong(true);
      return;
    }

    // Always allow deletion or correcting the mismatch into a valid prefix
    if (raw.length < typedInput.length || (isWordWrong && targetWord.startsWith(raw))) {
      setTypedInput(raw);
      setIsWordWrong(raw.length > 0 && !targetWord.startsWith(raw));
      return;
    }

    // If word is already marked wrong (red), prevent adding more forward characters until corrected
    if (isWordWrong) {
      return;
    }

    // Normal forward typing check against current target word
    if (targetWord.startsWith(raw)) {
      setTypedInput(raw);
      setIsWordWrong(false);
    } else {
      // First wrong character entered -> turn current word RED, count mistake, and lock further forward typing
      const nextWrongSlice = raw.slice(0, typedInput.length + 1);
      setTypedInput(nextWrongSlice);
      setIsWordWrong(true);
      setMistakes((m) => m + 1);
    }
  };

  // Visible window of words around currentWordIndex for clean readability
  const windowRange = useMemo(() => {
    const start = Math.max(0, wordIndex - 12);
    const end = Math.min(words.length, start + 42);
    return { start, slice: words.slice(start, end) };
  }, [words, wordIndex]);

  const handleClearHistory = () => {
    clearTypingHistory();
    setHistory([]);
  };

  return (
    <div className="space-y-5">
      {/* ==================== 1. TYPING HOME PAGE ==================== */}
      {screen === 'home' && (
        <div className="space-y-5">
          <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
            <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
              Offline Typing System · 1 Min Speed & Accuracy Test
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
              Typing Test
            </h1>
            <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-xl">
              Type word-by-word accurately against a 1-minute countdown. Mistakes highlight in red
              until fixed so your speed and precision improve together.
            </p>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setScreen('start')}
              className="rounded-3xl bg-white dark:bg-[#151815] p-6 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex flex-col justify-between min-h-[170px] cursor-pointer"
            >
              <div className="h-12 w-12 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
                <Play className="h-6 w-6 fill-current ml-0.5" />
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Start
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                  Launch a 1-minute typing test with live word validation.
                </p>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setScreen('results')}
              className="rounded-3xl bg-white dark:bg-[#151815] p-6 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex flex-col justify-between min-h-[170px] cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-2xl bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-mono-tabular font-bold text-[#646A63] dark:text-[#9BA399]">
                  {history.length} saved
                </span>
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Result
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                  View all saved test speeds, accuracy scores, and dates.
                </p>
              </div>
            </motion.button>
          </section>
        </div>
      )}

      {/* ==================== 2. START PAGE ==================== */}
      {screen === 'start' && (
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Typing Home</span>
          </button>

          <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06] text-center max-w-xl mx-auto space-y-6">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
              <Keyboard className="h-7 w-7" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                <Clock className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                <span>Timer: 1 Minute (01:00)</span>
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                Typing Test
              </h1>
              <p className="mt-2 text-sm text-[#646A63] dark:text-[#9BA399] leading-relaxed">
                Read the sentences and type one word at a time. The 1-minute timer starts on your
                first keystroke. If a word turns red, fix it before continuing forward.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
                <p className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]">
                  Duration
                </p>
                <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  01:00 (60 sec)
                </p>
              </div>
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5">
                <p className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399]">
                  Mode
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Strict Word Match
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={beginStartLoading}
              className="w-full min-h-[52px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition cursor-pointer"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>Start Typing Test</span>
            </button>
          </section>
        </div>
      )}

      {/* ==================== 3. 3-SECOND LOADING SCREEN ==================== */}
      {screen === 'loading' && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-8 sm:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06] text-center max-w-lg mx-auto space-y-4">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
          <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
            Preparing Words & Sentences...
          </p>
          <p className="text-5xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
            {prepCountdown}
          </p>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
            Get your fingers ready. Starting in {prepCountdown} second{prepCountdown === 1 ? '' : 's'}
            ...
          </p>
        </section>
      )}

      {/* ==================== 4. ACTIVE TYPING TEST SCREEN ==================== */}
      {screen === 'test' && (
        <div className="space-y-4">
          {/* Top Timer & Live Metrics Strip */}
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setTimerStarted(false);
                setScreen('start');
              }}
              className="min-h-[40px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>

            <div className="flex items-center gap-3">
              <div className="px-3.5 py-2 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#646A63] dark:text-[#9BA399] font-mono-tabular">
                Words: <span className="text-[#111311] dark:text-[#F4F6F3]">{wordIndex}</span>
              </div>

              <div
                className={`px-4 py-2 rounded-2xl font-mono-tabular text-base sm:text-lg font-extrabold inline-flex items-center gap-2 ${
                  secondsLeft <= 10
                    ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
                    : 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300'
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{formatTimerClock(secondsLeft)}</span>
              </div>
            </div>
          </div>

          {/* Sentence Display Box */}
          <section
            onClick={() => inputRef.current?.focus()}
            className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4 cursor-text"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#646A63] dark:text-[#9BA399]">
                {timerStarted
                  ? 'Timer running — type each word followed by Space'
                  : 'Start typing below to begin the 01:00 timer'}
              </span>
              {isWordWrong && (
                <span className="inline-flex items-center gap-1 font-extrabold text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Wrong letter! Fix the red word to continue</span>
                </span>
              )}
            </div>

            <div className="max-h-56 overflow-y-auto rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 sm:p-5 leading-relaxed text-lg sm:text-xl font-semibold select-none">
              <div className="flex flex-wrap gap-x-2.5 gap-y-2">
                {windowRange.slice.map((word, offset) => {
                  const absoluteIdx = windowRange.start + offset;
                  const isDone = absoluteIdx < wordIndex;
                  const isActive = absoluteIdx === wordIndex;

                  if (isDone) {
                    return (
                      <span
                        key={`${absoluteIdx}_${word}`}
                        className="px-1.5 py-0.5 rounded-lg text-accent-700 dark:text-accent-300"
                      >
                        {word}
                      </span>
                    );
                  }

                  if (isActive) {
                    return (
                      <span
                        key={`${absoluteIdx}_${word}`}
                        ref={activeWordRef}
                        className={`px-2 py-0.5 rounded-xl font-extrabold transition-colors ${
                          isWordWrong
                            ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 ring-2 ring-rose-500'
                            : 'bg-accent-100 dark:bg-accent-900 text-[#111311] dark:text-[#F4F6F3] ring-2 ring-accent-400'
                        }`}
                      >
                        {word.split('').map((char, cIdx) => {
                          if (cIdx < typedInput.length) {
                            const matched = typedInput[cIdx] === char && !isWordWrong;
                            return (
                              <span
                                key={cIdx}
                                className={
                                  matched
                                    ? 'text-accent-700 dark:text-accent-300'
                                    : 'text-rose-600 dark:text-rose-300 underline decoration-2'
                                }
                              >
                                {char}
                              </span>
                            );
                          }
                          return <span key={cIdx}>{char}</span>;
                        })}
                      </span>
                    );
                  }

                  return (
                    <span
                      key={`${absoluteIdx}_${word}`}
                      className="px-1.5 py-0.5 rounded-lg text-[#646A63] dark:text-[#9BA399]"
                    >
                      {word}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Typing Input Box */}
            <div className="space-y-2">
              <label
                htmlFor="typing-word-input"
                className="flex items-center justify-between text-xs font-bold text-[#646A63] dark:text-[#9BA399]"
              >
                <span>
                  Current Word:{' '}
                  <strong
                    className={`font-mono-tabular ${
                      isWordWrong
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-[#111311] dark:text-[#F4F6F3]'
                    }`}
                  >
                    {targetWord}
                  </strong>
                </span>
                <span>Press Space after completing word</span>
              </label>

              <input
                ref={inputRef}
                id="typing-word-input"
                type="text"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={typedInput}
                onChange={handleTypingChange}
                placeholder={`Type "${targetWord}"...`}
                className={`w-full min-h-[52px] px-4 rounded-2xl text-lg font-extrabold font-mono-tabular focus:outline-none border-2 transition ${
                  isWordWrong
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-700 dark:text-rose-300'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-black/[0.06] dark:border-white/[0.1] focus:border-accent-400 text-[#111311] dark:text-[#F4F6F3]'
                }`}
              />
            </div>
          </section>
        </div>
      )}

      {/* ==================== 5. RESULT SUMMARY POPUP/PAGE AFTER TIMER ENDS ==================== */}
      {screen === 'summary' && latestSummary && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 sm:p-8 shadow-[0_10px_34px_rgba(0,0,0,0.06)] border border-black/[0.04] dark:border-white/[0.06] max-w-lg mx-auto text-center space-y-6">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center">
            <Award className="h-7 w-7" />
          </div>

          <div>
            <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
              Time&apos;s Up · Test Complete
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Your Typing Result
            </h1>
          </div>

          {/* Result Option Box showing Speed & Accuracy */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-3xl bg-accent-100 dark:bg-accent-900 border border-accent-400/60 p-5">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-accent-700 dark:text-accent-300">
                <Gauge className="h-4 w-4" />
                <span>Speed</span>
              </div>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {latestSummary.wpm}
              </p>
              <p className="text-xs font-bold text-[#646A63] dark:text-[#9BA399]">WPM</p>
            </div>

            <div className="rounded-3xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.05] dark:border-white/[0.08] p-5">
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-accent-600 dark:text-accent-300">
                <Target className="h-4 w-4" />
                <span>Accuracy</span>
              </div>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {latestSummary.accuracy}%
              </p>
              <p className="text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
                {latestSummary.correctWords} words · {latestSummary.mistakes} fix
                {latestSummary.mistakes === 1 ? '' : 'es'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={beginStartLoading}
              className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retry</span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('home')}
              className="flex-1 min-h-[48px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Continue</span>
            </button>
          </div>
        </section>
      )}

      {/* ==================== 6. RESULT HISTORY PAGE ==================== */}
      {screen === 'results' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setScreen('home')}
              className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Typing Home</span>
            </button>

            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                className="min-h-[40px] px-3.5 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs font-bold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear History</span>
              </button>
            )}
          </div>

          <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Typing Result History
              </h1>
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                All completed 1-minute typing test scores saved locally
              </p>
            </div>

            {history.length === 0 ? (
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-8 text-center space-y-4">
                <Keyboard className="h-9 w-9 mx-auto text-accent-400" />
                <div>
                  <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                    No typing results yet
                  </p>
                  <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                    Complete a 1-minute typing test to see your Speed, Accuracy, and Date history.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setScreen('start')}
                  className="min-h-[46px] px-6 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Start Typing</span>
                </button>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-black/[0.06] dark:border-white/[0.08]">
                {/* Top 3-Column Header: Speed | Accuracy | Date */}
                <div className="grid grid-cols-3 bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  <span>Speed</span>
                  <span className="text-center">Accuracy</span>
                  <span className="text-right">Date</span>
                </div>

                {/* Numeric Rows Below */}
                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-3 items-center px-4 py-3.5 text-sm font-mono-tabular"
                    >
                      <span className="font-extrabold text-accent-700 dark:text-accent-300">
                        {item.wpm} WPM
                      </span>
                      <span className="text-center font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                        {item.accuracy}%
                      </span>
                      <span className="text-right text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
                        {formatResultDate(item.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
