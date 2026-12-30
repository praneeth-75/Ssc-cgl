import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { buildQuizSession, QuizCategory, QuizMode, QuizQuestion } from '../data/quizData';

interface AnsweredRecord {
  question: QuizQuestion;
  selectedIndex: number | null; // null means timed out
  isCorrect: boolean;
  timeSpent: number;
}

const CATEGORY_OPTIONS: { id: 'all' | QuizCategory; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'tables', label: 'Tables (1-20)' },
  { id: 'speed', label: 'Speed Basics' },
  { id: 'arithmetic', label: 'Arithmetic' },
  { id: 'advance', label: 'Advance Maths' },
  { id: 'english', label: 'English' },
  { id: 'reasoning', label: 'Reasoning' },
  { id: 'gs', label: 'General Studies' },
];

const MODE_OPTIONS: { id: QuizMode; label: string; desc: string }[] = [
  { id: 'mixed', label: 'Mixed', desc: 'Application + recall' },
  { id: 'application', label: 'Application', desc: 'Quick-fire numericals' },
  { id: 'recall', label: 'Direct Recall', desc: 'Exact formula tests' },
];

const COUNT_OPTIONS = [5, 10, 15];
const TIMER_OPTIONS = [
  { value: 15, label: '15s' },
  { value: 30, label: '30s' },
  { value: 45, label: '45s' },
  { value: 0, label: 'Off' },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

interface QuizSectionProps {
  onCorrectAnswer?: () => void;
}

export function QuizSection({ onCorrectAnswer }: QuizSectionProps = {}) {
  const [phase, setPhase] = useState<'setup' | 'active' | 'summary'>('setup');
  const [category, setCategory] = useState<'all' | QuizCategory>('all');
  const [mode, setMode] = useState<QuizMode>('mixed');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timerSeconds, setTimerSeconds] = useState<number>(30);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [questionElapsed, setQuestionElapsed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [history, setHistory] = useState<AnsweredRecord[]>([]);

  const lockRef = useRef(false);
  lockRef.current = isLocked;

  const currentQuestion = questions[currentIndex] ?? null;

  const startQuiz = useCallback(() => {
    const generated = buildQuizSession(category, mode, questionCount);
    setQuestions(generated);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setIsLocked(false);
    setTimedOut(false);
    setTimeLeft(timerSeconds);
    setQuestionElapsed(0);
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
    setPhase('active');
  }, [category, mode, questionCount, timerSeconds]);

  const handleSelectOption = useCallback(
    (idx: number) => {
      if (isLocked || !currentQuestion) return;
      const isCorrect = idx === currentQuestion.correctIndex;
      setSelectedIndex(idx);
      setIsLocked(true);
      setTimedOut(false);
      setHistory((prev) => [
        ...prev,
        {
          question: currentQuestion,
          selectedIndex: idx,
          isCorrect,
          timeSpent: questionElapsed,
        },
      ]);
      if (isCorrect) {
        onCorrectAnswer?.();
        setStreak((prev) => {
          const next = prev + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    },
    [currentQuestion, isLocked, questionElapsed, onCorrectAnswer]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setPhase('summary');
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedIndex(null);
    setIsLocked(false);
    setTimedOut(false);
    setTimeLeft(timerSeconds);
    setQuestionElapsed(0);
  }, [currentIndex, questions.length, timerSeconds]);

  // Active per-question timer
  useEffect(() => {
    if (phase !== 'active' || isLocked || !currentQuestion) return;

    const interval = window.setInterval(() => {
      setQuestionElapsed((prev) => prev + 1);
      if (timerSeconds > 0) {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (!lockRef.current) {
              setIsLocked(true);
              setTimedOut(true);
              setStreak(0);
              setHistory((h) => [
                ...h,
                {
                  question: currentQuestion,
                  selectedIndex: null,
                  isCorrect: false,
                  timeSpent: timerSeconds,
                },
              ]);
            }
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [phase, isLocked, currentQuestion, timerSeconds]);

  // Keyboard shortcuts: 1-4 to pick option, Enter for next
  useEffect(() => {
    if (phase !== 'active') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!isLocked && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if (isLocked && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, isLocked, currentQuestion, handleSelectOption, handleNext]);

  const stats = useMemo(() => {
    const correct = history.filter((r) => r.isCorrect).length;
    const total = history.length;
    const totalTime = history.reduce((sum, r) => sum + r.timeSpent, 0);
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgTime = total > 0 ? (totalTime / total).toFixed(1) : '0.0';
    return { correct, total, totalTime, accuracy, avgTime };
  }, [history]);

  const categoryLabel = (id: 'all' | QuizCategory) =>
    CATEGORY_OPTIONS.find((c) => c.id === id)?.label ?? id;

  // ===== SETUP VIEW =====
  if (phase === 'setup') {
    return (
      <section className="no-print mx-auto max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            Interactive Practice
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Practice Quiz Mode
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Test speed and accuracy with randomized recall and quick-fire SSC CGL questions across all 4 subjects.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Category Selection */}
          <div>
            <label className="mb-2.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Select Category
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CATEGORY_OPTIONS.map((opt) => {
                const active = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiz Type */}
          <div className="mt-5">
            <label className="mb-2.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Question Type
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {MODE_OPTIONS.map((opt) => {
                const active = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      active
                        ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-500/15'
                        : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        active
                          ? 'text-blue-800 dark:text-blue-300'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {opt.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {opt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count & Timer */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Number of Questions
              </label>
              <div className="flex items-center gap-2">
                {COUNT_OPTIONS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      questionCount === cnt
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300'
                    }`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Timer per Question
              </label>
              <div className="flex items-center gap-2">
                {TIMER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTimerSeconds(opt.value)}
                    className={`flex-1 cursor-pointer rounded-lg border px-2 py-2 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      timerSeconds === opt.value
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tip: Use keys <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700 dark:bg-slate-800">1</kbd>–<kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700 dark:bg-slate-800">4</kbd> to answer and <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700 dark:bg-slate-800">Enter</kbd> for next.
            </p>
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Start Quiz</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ===== ACTIVE QUIZ VIEW =====
  if (phase === 'active' && currentQuestion) {
    const progressPct = ((currentIndex + (isLocked ? 1 : 0)) / questions.length) * 100;
    const timerPct = timerSeconds > 0 ? Math.max(0, (timeLeft / timerSeconds) * 100) : 100;
    const isUrgent = timerSeconds > 0 && timeLeft <= 7 && !isLocked;

    return (
      <section className="no-print mx-auto max-w-3xl">
        {/* Top Status Strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 tabular-nums dark:text-slate-50">
              Question {currentIndex + 1} / {questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{categoryLabel(currentQuestion.category)}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{currentQuestion.type}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-700 tabular-nums dark:text-slate-200">
              Score: {stats.correct}/{stats.total}
            </span>
            {streak >= 2 && (
              <span className="font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                Streak {streak}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums ${
                isUrgent
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              {timerSeconds > 0 ? (
                <>
                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{timeLeft}s</span>
                </>
              ) : (
                <>
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{questionElapsed}s</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Quiz Progress Bar */}
        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300 dark:bg-blue-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          {/* Thin countdown bar across top of card */}
          {timerSeconds > 0 && (
            <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full transition-all duration-1000 ease-linear ${
                  isUrgent
                    ? 'bg-rose-500'
                    : isLocked
                      ? 'bg-slate-300 dark:bg-slate-700'
                      : 'bg-blue-500'
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          )}

          <div className="p-5 sm:p-6">
            <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-slate-50">
              {currentQuestion.prompt}
            </h3>

            {currentQuestion.expression && (
              <div className="math-expr mt-3 rounded-lg border border-slate-200/80 bg-slate-50 px-4 py-3 text-center text-xl font-bold text-blue-700 sm:text-2xl dark:border-slate-800 dark:bg-slate-950/70 dark:text-blue-300">
                {currentQuestion.expression}
              </div>
            )}

            {/* Options Grid */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {currentQuestion.options.map((opt, idx) => {
                const isCorrectOpt = idx === currentQuestion.correctIndex;
                const isSelected = idx === selectedIndex;

                let stateClasses =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700/80 dark:bg-slate-950/40 dark:text-slate-100 dark:hover:border-blue-500/70 dark:hover:bg-blue-500/10';

                if (isLocked) {
                  if (isCorrectOpt) {
                    stateClasses =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/45 dark:text-emerald-100';
                  } else if (isSelected && !isCorrectOpt) {
                    stateClasses =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/45 dark:text-rose-100';
                  } else {
                    stateClasses =
                      'border-slate-200 bg-slate-50/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
                  }
                }

                return (
                  <button
                    key={`${currentQuestion.id}-opt-${idx}`}
                    type="button"
                    disabled={isLocked}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${stateClasses}`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                        isLocked && isCorrectOpt
                          ? 'bg-emerald-600 text-white'
                          : isLocked && isSelected && !isCorrectOpt
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="math-expr flex-1 break-words text-[13.5px]">
                      {opt}
                    </span>
                    {isLocked && isCorrectOpt && (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                    {isLocked && isSelected && !isCorrectOpt && (
                      <XCircle
                        className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback Panel */}
            {isLocked && (
              <div
                className={`mt-5 rounded-lg border p-4 ${
                  selectedIndex === currentQuestion.correctIndex
                    ? 'border-emerald-200 bg-emerald-50/75 dark:border-emerald-500/40 dark:bg-emerald-950/30'
                    : 'border-rose-200 bg-rose-50/75 dark:border-rose-500/40 dark:bg-rose-950/30'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {selectedIndex === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-800 dark:text-emerald-300">
                        Correct!
                      </span>
                    </>
                  ) : timedOut ? (
                    <>
                      <Timer
                        className="h-4 w-4 text-rose-700 dark:text-rose-400"
                        aria-hidden="true"
                      />
                      <span className="text-rose-800 dark:text-rose-300">
                        Time&apos;s up — Correct answer is{' '}
                        {OPTION_LETTERS[currentQuestion.correctIndex]}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle
                        className="h-4 w-4 text-rose-700 dark:text-rose-400"
                        aria-hidden="true"
                      />
                      <span className="text-rose-800 dark:text-rose-300">
                        Incorrect — Correct answer is{' '}
                        {OPTION_LETTERS[currentQuestion.correctIndex]}
                      </span>
                    </>
                  )}
                </div>

                <p className="math-expr mt-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200">
                  {currentQuestion.explanation}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    Shortcut:{' '}
                  </span>
                  {currentQuestion.trick}
                </p>
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="cursor-pointer text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                Exit Quiz
              </button>

              {isLocked && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap"
                >
                  <span>
                    {currentIndex + 1 >= questions.length
                      ? 'View Results'
                      : 'Next Question'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ===== SUMMARY VIEW =====
  return (
    <section className="no-print mx-auto max-w-3xl">
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quiz Complete · {categoryLabel(category)}</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
              {stats.correct} of {stats.total} Correct ({stats.accuracy}%)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {stats.accuracy >= 80
                ? 'Strong exam speed! Keep pushing your recall streak.'
                : stats.accuracy >= 50
                  ? 'Solid attempt. Flip the missed formula cards to lock in the shortcuts.'
                  : 'Good practice run. Review the explanations below and try again.'}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="cursor-pointer rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Change Settings
            </button>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-y border-slate-100 py-4 text-center dark:border-slate-800">
          <div>
            <div className="font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {stats.accuracy}%
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Accuracy
            </div>
          </div>
          <div>
            <div className="font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {stats.avgTime}s
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Avg / Question
            </div>
          </div>
          <div>
            <div className="font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
              {bestStreak}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Best Streak
            </div>
          </div>
        </div>

        {/* Answer Review List */}
        <div className="mt-5">
          <h3 className="mb-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
            Review Answers
          </h3>
          <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {history.map((item, idx) => (
              <div key={`${item.question.id}-${idx}`} className="p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      <span className="mr-1.5 font-mono text-slate-400">
                        {idx + 1}.
                      </span>
                      {item.question.prompt}
                      {item.question.expression && (
                        <span className="math-expr ml-1.5 text-blue-700 dark:text-blue-400">
                          {item.question.expression}
                        </span>
                      )}
                    </p>
                    <p className="math-expr mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Correct:{' '}
                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {item.question.options[item.question.correctIndex]}
                      </strong>
                      {!item.isCorrect && (
                        <span className="ml-2 text-rose-700 dark:text-rose-400">
                          (Your answer:{' '}
                          {item.selectedIndex === null
                            ? 'Timed out'
                            : item.question.options[item.selectedIndex]}
                          )
                        </span>
                      )}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold ${
                      item.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {item.isCorrect ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span className="tabular-nums">{item.timeSpent}s</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
