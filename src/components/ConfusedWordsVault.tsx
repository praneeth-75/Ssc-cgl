import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  SearchX,
  Trophy,
} from 'lucide-react';
import {
  CONFUSED_WORDS_DATA,
  TOTAL_WOC_SETS,
  TOTAL_WOC_WORDS,
  WOC_SESSIONS,
} from '../data/english/confusedWordsData';
import { WOC_QUIZ_MCQS } from '../data/english/vocabQuizData';
import { VocabQuizMCQ } from '../data/english/types';

const WOC_MASTERED_KEY = 'ssc-cgl-woc-mastered-v1';

interface ConfusedWordsVaultProps {
  searchQuery: string;
  onClearSearch: () => void;
  onNavigateOverview: () => void;
}

function WocQuizPanel({ questions }: { questions: VocabQuizMCQ[] }) {
  const [sourceFilter, setSourceFilter] = useState<string>('All');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const sources = useMemo(
    () => ['All', ...Array.from(new Set(questions.map((q) => q.source)))],
    [questions]
  );

  const visible = useMemo(
    () =>
      questions.filter(
        (q) => sourceFilter === 'All' || q.source === sourceFilter
      ),
    [questions, sourceFilter]
  );

  const answeredCount = visible.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = visible.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-4 animate-grammar-in">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
              Words Often Confused Practice Quiz
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Synonyms, Antonyms &amp; Confusing Pair distinctions from Sessions 2 &amp; 3 handouts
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

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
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
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {visible.map((q, idx) => {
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

export function ConfusedWordsVault({
  searchQuery,
  onClearSearch,
  onNavigateOverview,
}: ConfusedWordsVaultProps) {
  const [selectedSession, setSelectedSession] = useState<'all' | 1 | 2 | 3 | 'quiz'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(WOC_MASTERED_KEY);
      if (!raw) return new Set<string>();
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = new Set(CONFUSED_WORDS_DATA.map((s) => s.id));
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
      localStorage.setItem(WOC_MASTERED_KEY, JSON.stringify(Array.from(masteredIds)));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSets = useMemo(() => {
    if (selectedSession === 'quiz') return [];
    return CONFUSED_WORDS_DATA.filter((set) => {
      if (selectedSession !== 'all' && set.session !== selectedSession) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        set.example,
        set.mnemonic ?? '',
        ...set.words.flatMap((w) => [
          w.word,
          w.meaning,
          ...(w.synonyms ?? []),
          ...(w.antonyms ?? []),
        ]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [selectedSession, normalizedQuery]);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const masteredPct = Math.round((masteredIds.size / TOTAL_WOC_SETS) * 100);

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
                {TOTAL_WOC_SETS} contrast sets · {TOTAL_WOC_WORDS} confused words
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
              Words Often Confused
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              Side-by-side pair &amp; triplet comparisons across Sessions 1–3 with single-sentence memory hooks, synonyms, antonyms &amp; handout quiz.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 md:w-64">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Pairs Mastery
              </span>
              <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {masteredIds.size} / {TOTAL_WOC_SETS} ({masteredPct}%)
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
                    <span className="text-slate-500 dark:text-slate-400">Reset sets?</span>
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

        {/* Session Filter Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedSession('all')}
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedSession === 'all'
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
            }`}
          >
            All Sessions (70)
          </button>
          {WOC_SESSIONS.map((sess) => {
            const count = CONFUSED_WORDS_DATA.filter((s) => s.session === sess.id).length;
            return (
              <button
                key={sess.id}
                type="button"
                onClick={() => setSelectedSession(sess.id)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedSession === sess.id
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                }`}
              >
                {sess.label} ({sess.range.replace('Sets ', '')}){' '}
                <span className="sr-only">{count} sets</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSelectedSession('quiz')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedSession === 'quiz'
                ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-600'
                : 'border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-600/40 dark:bg-emerald-950/40 dark:text-emerald-300'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Handout Quiz ({WOC_QUIZ_MCQS.length})
          </button>
        </div>
      </div>

      {/* Content */}
      {selectedSession === 'quiz' ? (
        <WocQuizPanel questions={WOC_QUIZ_MCQS} />
      ) : filteredSets.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900">
          <SearchX className="mb-3 h-9 w-9 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            No matching confused word sets
          </h3>
          <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
            Nothing matched &ldquo;{searchQuery.trim()}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSession('all');
              onClearSearch();
            }}
            className="mt-4 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 animate-grammar-in">
          {filteredSets.map((set) => {
            const isDone = masteredIds.has(set.id);
            const gridCols =
              set.words.length === 2
                ? 'sm:grid-cols-2'
                : set.words.length === 3
                  ? 'sm:grid-cols-3'
                  : 'sm:grid-cols-2';

            return (
              <article
                key={set.id}
                className={`flex flex-col overflow-hidden rounded-xl border transition-colors ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-800/60 dark:bg-emerald-950/10'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                {/* Set Header */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-2.5 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500 tabular-nums dark:text-slate-400">
                      #{String(set.number).padStart(2, '0')} · Session {set.session}
                    </span>
                    <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {set.words.map((w) => w.word).join(' / ')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleMastered(set.id)}
                    aria-label={isDone ? `Unmark set ${set.number}` : `Mark set ${set.number} mastered`}
                    className={`no-print inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border transition-colors ${
                      isDone
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-transparent hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-600 dark:bg-slate-800'
                    }`}
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                {/* Comparison Columns */}
                <div className={`grid flex-1 grid-cols-1 gap-px bg-slate-100 dark:bg-slate-800 ${gridCols}`}>
                  {set.words.map((entry, idx) => (
                    <div
                      key={`${set.id}-${entry.word}-${idx}`}
                      className="flex flex-col gap-1 bg-white p-3.5 dark:bg-slate-900"
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {entry.word}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {entry.meaning}
                      </p>
                      {(entry.synonyms || entry.antonyms) && (
                        <div className="mt-auto space-y-0.5 pt-1.5 text-[11px]">
                          {entry.synonyms && (
                            <div className="text-emerald-800 dark:text-emerald-300">
                              <span className="font-semibold">Syn:</span>{' '}
                              {entry.synonyms.join(', ')}
                            </div>
                          )}
                          {entry.antonyms && (
                            <div className="text-rose-800 dark:text-rose-300">
                              <span className="font-semibold">Ant:</span>{' '}
                              {entry.antonyms.join(', ')}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Memory Example & Mnemonic */}
                <div className="space-y-1.5 border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                  <p className="italic text-slate-700 dark:text-slate-300">
                    &ldquo;{set.example}&rdquo;
                  </p>
                  {set.mnemonic && (
                    <div className="flex items-start gap-1.5 text-[11px] font-medium text-amber-900 dark:text-amber-300">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>{set.mnemonic}</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
