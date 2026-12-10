import React, { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Copy,
  FileText,
  Flashlight,
  HardDrive,
  HelpCircle,
  LayoutGrid,
  Music2,
  Search,
  UserCog,
  X,
} from 'lucide-react';
import { FAQ_CATEGORIES, FaqCategory } from '../../data/faqData';

interface FaqPageProps {
  onBack: () => void;
}

const CATEGORY_META: Record<
  string,
  {
    shortLabel: string;
    Icon: React.ComponentType<{ className?: string }>;
    accentClass: string;
  }
> = {
  general: {
    shortLabel: 'General',
    Icon: Compass,
    accentClass: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  },
  music: {
    shortLabel: 'Music',
    Icon: Music2,
    accentClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  notes: {
    shortLabel: 'Notes',
    Icon: FileText,
    accentClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  flashlight: {
    shortLabel: 'Flashlight',
    Icon: Flashlight,
    accentClass: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300',
  },
  clock: {
    shortLabel: 'Clock',
    Icon: Clock,
    accentClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  profile: {
    shortLabel: 'Profile',
    Icon: UserCog,
    accentClass: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  storage: {
    shortLabel: 'Storage',
    Icon: HardDrive,
    accentClass: 'bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]',
  },
};

const ACCORDION_CONTAINER_VARIANTS = {
  collapsed: (bulkDelay: number) => ({
    height: 0,
    opacity: 0,
    transition: {
      delay: bulkDelay,
      when: 'afterChildren' as const,
      staggerChildren: 0.035,
      staggerDirection: -1,
      height: { duration: 0.24, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
      opacity: { duration: 0.16, ease: 'easeOut' as const },
    },
  }),
  expanded: (bulkDelay: number) => ({
    height: 'auto',
    opacity: 1,
    transition: {
      delay: bulkDelay,
      height: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
      opacity: { duration: 0.2, ease: 'easeOut' as const },
      staggerChildren: 0.06,
      delayChildren: 0.05 + bulkDelay,
    },
  }),
};

const ACCORDION_CHILD_VARIANTS = {
  collapsed: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.14,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
  expanded: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.22,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export const FaqPage: React.FC<FaqPageProps> = ({ onBack }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(['gen-1', 'gen-2']));
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isBulkAnimating, setIsBulkAnimating] = useState(false);

  const totalAllQuestions = useMemo(
    () => FAQ_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0),
    []
  );

  const toggleItem = (id: string) => {
    setIsBulkAnimating(false);
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleCopyAnswer = async (id: string, question: string, answer: string) => {
    const cleanQ = question.replace(/^Q\d+\.\s*/, '');
    const payload = `${cleanQ}\n${answer}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(payload);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = payload;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 1800);
    } catch {
      // Ignore clipboard rejection in restricted contexts
    }
  };

  const filteredCategories: FaqCategory[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        if (!q) return cat;
        return {
          ...cat,
          items: cat.items.filter(
            (item) =>
              item.question.toLowerCase().includes(q) ||
              item.answer.toLowerCase().includes(q) ||
              cat.title.toLowerCase().includes(q)
          ),
        };
      })
      .filter((cat) => cat.items.length > 0);
  }, [search, selectedCategory]);

  const totalVisible = filteredCategories.reduce((acc, c) => acc + c.items.length, 0);

  const allVisibleOpen = useMemo(() => {
    if (totalVisible === 0) return false;
    return filteredCategories.every((cat) =>
      cat.items.every((item) => openIds.has(item.id))
    );
  }, [filteredCategories, openIds, totalVisible]);

  const expandAll = () => {
    setIsBulkAnimating(true);
    const all = new Set(openIds);
    filteredCategories.forEach((c) => c.items.forEach((i) => all.add(i.id)));
    setOpenIds(all);
  };

  const collapseAll = () => {
    setIsBulkAnimating(true);
    if (selectedCategory === 'all' && !search.trim()) {
      setOpenIds(new Set());
      return;
    }
    const next = new Set(openIds);
    filteredCategories.forEach((c) => c.items.forEach((i) => next.delete(i.id)));
    setOpenIds(next);
  };

  const handleSelectCategory = (catId: string) => {
    setIsBulkAnimating(false);
    setSelectedCategory(catId);
    if (catId !== 'all') {
      const target = FAQ_CATEGORIES.find((c) => c.id === catId);
      if (target?.items[0]) {
        setOpenIds((prev) => {
          const hasAnyInCategory = target.items.some((i) => prev.has(i.id));
          if (hasAnyInCategory) return prev;
          const next = new Set(prev);
          next.add(target.items[0].id);
          return next;
        });
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Premium Hero Banner + Search */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06] space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold text-accent-600 dark:text-accent-300">
              <span>Help Center</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{totalAllQuestions} Questions</span>
              <span aria-hidden="true">·</span>
              <span>Offline Ready</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance">
              Frequently Asked Questions
            </h1>
            <p className="text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
              Tap any topic or question below for instant offline answers across every tool.
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onBack}
            className="min-h-[44px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE7] dark:hover:bg-[#262B25] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center justify-center gap-1.5 transition shrink-0 self-start"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Profile</span>
          </motion.button>
        </div>

        {/* Search Input */}
        <div className="relative group">
          <Search className="h-4 w-4 text-[#8E948C] group-focus-within:text-accent-600 dark:group-focus-within:text-accent-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (e.g. music, offline, notes, flashlight)..."
            className="w-full min-h-[48px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1C201B] pl-11 pr-11 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] border border-transparent focus:bg-white dark:focus:bg-[#151815] focus:border-accent-400 focus:ring-4 focus:ring-accent-300/15 focus:outline-none transition"
          />
          <AnimatePresence>
            {search && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.14 }}
                onClick={() => setSearch('')}
                aria-label="Clear FAQ search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full flex items-center justify-center text-[#646A63] hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Interactive Topic Selector Tabs with Animated Sliding Pill */}
      <LayoutGroup id="faq-topics">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelectCategory('all')}
            className={`relative min-h-[44px] px-4 rounded-2xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === 'all'
                ? 'text-white dark:text-[#111311]'
                : 'bg-white dark:bg-[#151815] text-[#4B514A] dark:text-[#B8BFB6] border border-black/[0.04] dark:border-white/[0.06] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="faqCategoryHighlight"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[#111311] dark:bg-accent-300 shadow-sm"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>All Topics</span>
              <span className="font-mono-tabular opacity-75">{totalAllQuestions}</span>
            </span>
          </motion.button>

          {FAQ_CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category.id];
            const Icon = meta?.Icon ?? HelpCircle;
            const active = selectedCategory === category.id;
            return (
              <motion.button
                key={category.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectCategory(category.id)}
                className={`relative min-h-[44px] px-4 rounded-2xl text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-white dark:text-[#111311]'
                    : 'bg-white dark:bg-[#151815] text-[#4B514A] dark:text-[#B8BFB6] border border-black/[0.04] dark:border-white/[0.06] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="faqCategoryHighlight"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-2xl bg-[#111311] dark:bg-accent-300 shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{meta?.shortLabel ?? category.title}</span>
                  <span className="font-mono-tabular opacity-75">{category.items.length}</span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* Toolbar: Count + Expand/Collapse */}
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="text-xs font-bold text-[#646A63] dark:text-[#9BA399] font-mono-tabular">
          Showing {totalVisible} {totalVisible === 1 ? 'question' : 'questions'}
        </span>

        {totalVisible > 0 && (
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={expandAll}
              disabled={allVisibleOpen}
              className={`min-h-[40px] px-3 rounded-xl text-xs font-bold transition ${
                allVisibleOpen
                  ? 'text-[#9BA399] cursor-default'
                  : 'text-accent-700 dark:text-accent-300 hover:bg-accent-100 dark:hover:bg-accent-900'
              }`}
            >
              Expand All
            </motion.button>
            <span className="text-[#9BA399]" aria-hidden="true">
              ·
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={collapseAll}
              className="min-h-[40px] px-3 rounded-xl text-xs font-bold text-[#646A63] dark:text-[#9BA399] hover:bg-black/5 dark:hover:bg-white/5 transition"
            >
              Collapse All
            </motion.button>
          </div>
        )}
      </div>

      {/* Category Accordions */}
      <AnimatePresence mode="popLayout">
        {filteredCategories.length === 0 ? (
          <motion.div
            key="empty-faq"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm border border-black/[0.04] dark:border-white/[0.06]"
          >
            <div className="h-12 w-12 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center mx-auto text-[#8E948C]">
              <HelpCircle className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              No questions matched &ldquo;{search}&rdquo;
            </p>
            <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
              Try searching a different keyword or switching back to All Topics.
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setSearch('');
                setSelectedCategory('all');
              }}
              className="mt-4 min-h-[44px] px-5 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-bold inline-flex items-center justify-center transition shadow-sm"
            >
              Reset search &amp; filters
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredCategories.map((category, categoryIdx) => {
              const meta = CATEGORY_META[category.id];
              const CategoryIcon = meta?.Icon ?? HelpCircle;

              return (
                <motion.section
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.24,
                    delay: Math.min(categoryIdx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]"
                >
                  {/* Category Header */}
                  <div className="mb-3.5 px-1 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 ${
                          meta?.accentClass ??
                          'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300'
                        }`}
                      >
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-accent-600 dark:text-accent-300">
                          {category.label}
                        </p>
                        <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                          {category.title}
                        </h2>
                      </div>
                    </div>

                    <span className="text-xs font-mono-tabular font-bold text-[#646A63] dark:text-[#9BA399] shrink-0">
                      {category.items.length}{' '}
                      {category.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  {/* Interactive Animated FAQ Option Cards */}
                  <div className="space-y-2.5">
                    {category.items.map((item, itemIdx) => {
                      const isOpen = openIds.has(item.id) || search.trim().length > 0;
                      const isCopied = copiedId === item.id;
                      const match = item.question.match(/^(Q\d+)\.\s*(.*)$/);
                      const qCode = match?.[1] ?? `Q${itemIdx + 1}`;
                      const qText = match?.[2] ?? item.question;

                      return (
                        <motion.div
                          key={item.id}
                          layout
                          transition={{
                            layout: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                          }}
                          className={`rounded-2xl transition-colors duration-200 border ${
                            isOpen
                              ? 'bg-[#F6FBE9] dark:bg-[#192412] border-accent-400/55 dark:border-accent-300/35 shadow-sm'
                              : 'bg-[#F9FAF8] dark:bg-[#1A1E19] border-black/[0.04] dark:border-white/[0.05] hover:bg-[#F3F5F0] dark:hover:bg-[#20251F]'
                          }`}
                        >
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.992 }}
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isOpen}
                            className="w-full min-h-[52px] px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 text-left group"
                          >
                            <div className="flex items-start sm:items-center gap-3 min-w-0">
                              <span
                                className={`mt-0.5 sm:mt-0 text-xs font-mono-tabular font-extrabold shrink-0 transition-colors ${
                                  isOpen
                                    ? 'text-accent-700 dark:text-accent-300'
                                    : 'text-[#8E948C] group-hover:text-[#111311] dark:group-hover:text-[#F4F6F3]'
                                }`}
                              >
                                {qCode}
                              </span>
                              <span className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] group-hover:text-[#3E6D08] dark:group-hover:text-accent-300 transition-colors text-balance">
                                {qText}
                              </span>
                            </div>

                            <motion.span
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 24,
                              }}
                              className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                                isOpen
                                  ? 'bg-accent-300 text-[#111311] shadow-sm'
                                  : 'bg-white dark:bg-[#242923] text-[#646A63] dark:text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-[#F4F6F3]'
                              }`}
                            >
                              <ChevronDown className="h-4 w-4" />
                            </motion.span>
                          </motion.button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                key={`${item.id}-content`}
                                custom={isBulkAnimating ? Math.min(itemIdx * 0.035, 0.18) : 0}
                                variants={ACCORDION_CONTAINER_VARIANTS}
                                initial="collapsed"
                                animate="expanded"
                                exit="collapsed"
                                className="overflow-hidden"
                              >
                                <div className="px-3.5 sm:px-4 pb-3.5 pt-0.5">
                                  <div className="pt-2.5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                                    <motion.p
                                      variants={ACCORDION_CHILD_VARIANTS}
                                      className="text-sm leading-relaxed text-[#383E37] dark:text-[#C5CCC3]"
                                    >
                                      {item.answer}
                                    </motion.p>

                                    <motion.button
                                      type="button"
                                      variants={ACCORDION_CHILD_VARIANTS}
                                      whileTap={{ scale: 0.94 }}
                                      onClick={() =>
                                        handleCopyAnswer(item.id, item.question, item.answer)
                                      }
                                      aria-label={`Copy answer for ${qText}`}
                                      className={`min-h-[36px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 self-end sm:self-auto transition-colors whitespace-nowrap ${
                                        isCopied
                                          ? 'bg-accent-300 text-[#111311]'
                                          : 'bg-white/80 dark:bg-[#242923] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
                                      }`}
                                    >
                                      {isCopied ? (
                                        <>
                                          <Check className="h-3.5 w-3.5" />
                                          <span>Copied</span>
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="h-3.5 w-3.5" />
                                          <span>Copy</span>
                                        </>
                                      )}
                                    </motion.button>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.section>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
