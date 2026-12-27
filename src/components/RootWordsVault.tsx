import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  SearchX,
  Trophy,
} from 'lucide-react';
import {
  ROOT_CLASSES,
  ROOT_WORDS_DATA,
  TOTAL_ROOT_DERIVATIVES,
  TOTAL_ROOT_FAMILIES,
} from '../data/english/rootWordsData';
import { ROOT_WORDS_QUIZ_MCQS } from '../data/english/vocabQuizData';
import { VocabQuizMCQ, VocabRootFamily } from '../data/english/types';

const ROOT_MASTERED_KEY = 'ssc-cgl-root-words-mastered-v1';

interface RootWordsVaultProps {
  searchQuery: string;
  onClearSearch: () => void;
  onNavigateOverview: () => void;
}

function HandoutQuizPanel({
  questions,
  title,
  subtitle,
}: {
  questions: VocabQuizMCQ[];
  title: string;
  subtitle: string;
}) {
  const [sourceFilter, setSourceFilter] = useState<string>('All');
  const [kindFilter, setKindFilter] = useState<'All' | 'Synonym' | 'Antonym' | 'OWS'>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const sources = useMemo(
    () => ['All', ...Array.from(new Set(questions.map((q) => q.source)))],
    [questions]
  );

  const visibleQuestions = useMemo(
    () =>
      questions.filter(
        (q) =>
          (sourceFilter === 'All' || q.source === sourceFilter) &&
          (kindFilter === 'All' || q.kind === kindFilter)
      ),
    [questions, sourceFilter, kindFilter]
  );

  const answeredCount = visibleQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = visibleQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-4 animate-grammar-in">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              {title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              {correctCount} / {answeredCount} correct
            </span>
            {Object.keys(answers).length > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-500 hover:text-rose-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-rose-400"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset Quiz
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {sources.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  sourceFilter === src
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                }`}
              >
                {src}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {(['All', 'Synonym', 'Antonym', 'OWS'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKindFilter(k)}
                className={`cursor-pointer rounded px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  kindFilter === k
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {visibleQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span className="font-mono tabular-nums">
                  Q{idx + 1} · {q.source}
                </span>
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  {q.kind}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {q.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isRightOpt = q.correctIndex === oIdx;
                  let styleClass =
                    'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-blue-500';
                  if (isAnswered) {
                    if (isRightOpt) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200';
                    } else if (isPicked && !isRightOpt) {
                      styleClass =
                        'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200';
                    } else {
                      styleClass =
                        'border-slate-200 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${q.id}-opt-${oIdx}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                      }
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors disabled:cursor-default ${styleClass}`}
                    >
                      <span className="font-mono text-[11px] font-bold opacity-70">
                        {String.fromCharCode(65 + oIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed animate-grammar-pop ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/35 dark:text-rose-200'
                  }`}
                >
                  <span className="font-bold">
                    {isCorrect ? 'Correct! ' : 'Incorrect. '}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RootWordsVault({
  searchQuery,
  onClearSearch,
  onNavigateOverview,
}: RootWordsVaultProps) {
  const [selectedClass, setSelectedClass] = useState<'all' | number | 'quiz'>('all');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['root-01-spect', 'root-02-cred', 'root-03-cide'])
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(ROOT_MASTERED_KEY);
      if (!raw) return new Set<string>();
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = new Set(ROOT_WORDS_DATA.map((r) => r.id));
        return new Set(
          parsed.filter((id): id is string => typeof id === 'string' && valid.has(id))
        );
      }
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  useEffect(() => {
    try {
      localStorage.setItem(ROOT_MASTERED_KEY, JSON.stringify(Array.from(masteredIds)));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRoots = useMemo(() => {
    if (selectedClass === 'quiz') return [];
    return ROOT_WORDS_DATA.filter((family) => {
      if (selectedClass !== 'all' && family.classId !== selectedClass) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        family.root,
        family.meaning,
        family.classLabel,
        family.memoryTip,
        ...family.words.flatMap((w) => [
          w.word,
          w.meaning,
          ...(w.synonyms ?? []),
          ...(w.antonyms ?? []),
          w.breakdown ?? '',
        ]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [selectedClass, normalizedQuery]);

  // Auto-expand when user searches
  const isFamilyExpanded = (family: VocabRootFamily) =>
    Boolean(normalizedQuery) || expandedIds.has(family.id);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    setExpandedIds(new Set(filteredRoots.map((f) => f.id)));
  };

  const collapseAllVisible = () => {
    setExpandedIds(new Set());
  };

  const masteredPct = Math.round((masteredIds.size / TOTAL_ROOT_FAMILIES) * 100);

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <button
                type="button"
                onClick={onNavigateOverview}
                className="cursor-pointer font-medium text-blue-700 hover:underline dark:text-blue-400"
              >
                ← English Overview
              </button>
              <span>·</span>
              <span className="font-mono tabular-nums">
                {TOTAL_ROOT_FAMILIES} root families · {TOTAL_ROOT_DERIVATIVES} exam words
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
              Root Words Class Vault
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              Structured class-by-class across Classes 1–7 with prefixes, word breakdowns, synonyms, antonyms &amp; handout MCQs.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 md:w-64">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Roots Mastery
              </span>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {masteredIds.size} / {TOTAL_ROOT_FAMILIES} ({masteredPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                style={{ width: `${masteredPct}%` }}
              />
            </div>
            {masteredIds.size > 0 && (
              <div className="flex justify-end text-[11px]">
                {confirmReset ? (
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Reset roots?</span>
                    <button
                      type="button"
                      onClick={() => {
                        setMasteredIds(new Set());
                        setConfirmReset(false);
                      }}
                      className="cursor-pointer font-semibold text-rose-700 hover:underline dark:text-rose-400"
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="cursor-pointer text-slate-500 hover:underline dark:text-slate-400"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset progress
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Class Filter Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedClass('all')}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedClass === 'all'
                  ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
              }`}
            >
              All Classes (42)
            </button>
            {ROOT_CLASSES.map((cls) => {
              const count = ROOT_WORDS_DATA.filter((r) => r.classId === cls.id).length;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => setSelectedClass(cls.id)}
                  className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedClass === cls.id
                      ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                  }`}
                >
                  {cls.label}{' '}
                  <span className="ml-0.5 font-mono text-[11px] opacity-70 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedClass('quiz')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedClass === 'quiz'
                  ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-600'
                  : 'border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-600/40 dark:bg-emerald-950/40 dark:text-emerald-300'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Handout Quiz ({ROOT_WORDS_QUIZ_MCQS.length})
            </button>
          </div>

          {selectedClass !== 'quiz' && filteredRoots.length > 0 && (
            <div className="no-print flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={expandAllVisible}
                className="cursor-pointer font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0 dark:text-blue-400"
              >
                Expand all
              </button>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <button
                type="button"
                onClick={collapseAllVisible}
                className="cursor-pointer font-medium text-slate-500 hover:underline whitespace-nowrap shrink-0 dark:text-slate-400"
              >
                Collapse all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Selected Class Summary Strip */}
      {typeof selectedClass === 'number' && (() => {
        const cls = ROOT_CLASSES.find((c) => c.id === selectedClass);
        if (!cls) return null;
        return (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-200/80 bg-blue-50/60 px-4 py-2.5 text-xs dark:border-blue-800/50 dark:bg-blue-950/30">
            <div className="flex items-center gap-2 text-blue-900 dark:text-blue-200">
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-bold">
                {cls.label} ({cls.range}):
              </span>
              <span className="font-mono font-medium">{cls.focus}</span>
            </div>
          </div>
        );
      })()}

      {/* Handout Quiz Mode */}
      {selectedClass === 'quiz' ? (
        <HandoutQuizPanel
          questions={ROOT_WORDS_QUIZ_MCQS}
          title="Root Words Handout Practice Quiz"
          subtitle="Synonyms, Antonyms & One-Word Substitutions compiled from Class 1–7 practice handouts"
        />
      ) : filteredRoots.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900">
          <SearchX className="mb-3 h-9 w-9 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            No matching root word families
          </h3>
          <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
            No roots or derivatives matched &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedClass('all');
              onClearSearch();
            }}
            className="mt-4 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600"
          >
            Clear search
          </button>
        </div>
      ) : (
        /* Root Family Accordion Cards */
        <div className="space-y-3.5 animate-grammar-in">
          {filteredRoots.map((family) => {
            const open = isFamilyExpanded(family);
            const isDone = masteredIds.has(family.id);

            return (
              <section
                key={family.id}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-800/60 dark:bg-emerald-950/10'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                  <button
                    type="button"
                    onClick={() => toggleMastered(family.id)}
                    aria-label={isDone ? `Unmark ${family.root}` : `Mark ${family.root} mastered`}
                    className={`no-print inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border transition-colors ${
                      isDone
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-transparent hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-600 dark:bg-slate-800'
                    }`}
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleExpand(family.id)}
                    aria-expanded={open}
                    className="flex flex-1 cursor-pointer items-center justify-between gap-3 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums dark:text-slate-500">
                          #{String(family.number).padStart(2, '0')} · {family.classLabel}
                        </span>
                        <h3 className="font-mono text-base font-bold tracking-tight text-blue-700 sm:text-lg dark:text-blue-400">
                          {family.root}
                        </h3>
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          = {family.meaning}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden font-mono text-xs text-slate-500 sm:inline tabular-nums dark:text-slate-400">
                        {family.words.length} words
                      </span>
                      {open ? (
                        <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                </div>

                {open && (
                  <div className="border-t border-slate-100 px-4 pt-3 pb-4 sm:px-5 animate-grammar-pop dark:border-slate-800">
                    {/* Memory Tip */}
                    <div className="mb-3 flex items-start gap-2 rounded-lg border border-amber-200/70 bg-amber-50/70 px-3 py-2 text-xs text-amber-950 dark:border-amber-800/40 dark:bg-amber-950/25 dark:text-amber-200">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>{family.memoryTip}</span>
                    </div>

                    {/* Word Table */}
                    <div className="overflow-x-auto rounded-lg border border-slate-100 dark:border-slate-800">
                      <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                            <th className="w-[24%] px-3 py-2 font-semibold">Word</th>
                            <th className="w-[42%] px-3 py-2 font-semibold">Meaning &amp; Breakdown</th>
                            <th className="w-[17%] px-3 py-2 font-semibold">Synonyms</th>
                            <th className="w-[17%] px-3 py-2 font-semibold">Antonyms (×)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                          {family.words.map((entry, wIdx) => (
                            <tr
                              key={`${family.id}-${entry.word}-${wIdx}`}
                              className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/35"
                            >
                              <td className="px-3 py-2">
                                <div className="font-bold text-slate-900 dark:text-slate-100">
                                  {entry.word}
                                </div>
                                {entry.subgroup && (
                                  <span className="font-mono text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                                    Prefix {entry.subgroup}
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                                <div>{entry.meaning}</div>
                                {entry.breakdown && (
                                  <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                    {entry.breakdown}
                                  </div>
                                )}
                              </td>
                              <td className="px-3 py-2 text-emerald-800 dark:text-emerald-300">
                                {entry.synonyms ? entry.synonyms.join(', ') : '—'}
                              </td>
                              <td className="px-3 py-2 text-rose-800 dark:text-rose-300">
                                {entry.antonyms ? entry.antonyms.join(', ') : '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
