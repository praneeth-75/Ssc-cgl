import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Flame,
  Keyboard,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Settings2,
  Shuffle,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  CALC_DIFFICULTIES,
  CALC_OPERATIONS,
  CalcDifficulty,
  CalcMode,
  CalcQuestion,
  generateCalcBatch,
  generateCalcQuestion,
} from '../data/calculationSprinterData';

interface CalculationSprinterProps {
  onAddCorrectAnswers: (delta: number) => void;
  onCompleteSprint?: (correct: number, total: number) => void;
}

type SprintFormat = '10' | '20' | '30' | 'blitz60';
type InputMode = 'mcq' | 'type';

interface SprintAttempt {
  question: CalcQuestion;
  chosenAnswer: number;
  correct: boolean;
  timeMs: number;
}

interface BestRecord {
  accuracy: number;
  correct: number;
  total: number;
  qpm: number;
}

const PB_STORAGE_KEY = 'praneeth-calc-sprinter-pb-v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const FORMAT_OPTIONS: { id: SprintFormat; label: string; sub: string }[] = [
  { id: '10', label: '10 Q', sub: 'Quick drill' },
  { id: '20', label: '20 Q', sub: 'Standard' },
  { id: '30', label: '30 Q', sub: 'Endurance' },
  { id: 'blitz60', label: '60s Blitz', sub: 'Timed rush' },
];

function loadPersonalBests(): Record<string, BestRecord> {
  try {
    const raw = localStorage.getItem(PB_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function savePersonalBests(records: Record<string, BestRecord>) {
  try {
    localStorage.setItem(PB_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // ignore storage errors
  }
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

export function CalculationSprinter({
  onAddCorrectAnswers,
  onCompleteSprint,
}: CalculationSprinterProps) {
  const [mode, setMode] = useState<CalcMode>('mixed');
  const [difficulty, setDifficulty] = useState<CalcDifficulty>('medium');
  const [format, setFormat] = useState<SprintFormat>('20');
  const [inputMode, setInputMode] = useState<InputMode>('mcq');
  const [autoAdvance, setAutoAdvance] = useState(true);

  const [phase, setPhase] = useState<'setup' | 'active' | 'done'>('setup');
  const [questions, setQuestions] = useState<CalcQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [typedValue, setTypedValue] = useState('');
  const [lastAttempt, setLastAttempt] = useState<SprintAttempt | null>(null);
  const [attempts, setAttempts] = useState<SprintAttempt[]>([]);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [personalBests, setPersonalBests] = useState<Record<string, BestRecord>>(
    () => loadPersonalBests()
  );
  const [beatPersonalBest, setBeatPersonalBest] = useState(false);

  const questionStartRef = useRef<number>(Date.now());
  const sprintStartRef = useRef<number>(Date.now());
  const inputRef = useRef<HTMLInputElement | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const attemptsRef = useRef<SprintAttempt[]>([]);
  const finishedRef = useRef(false);

  const isBlitz = format === 'blitz60';
  const targetCount = isBlitz ? 60 : Number(format);
  const pbKey = `${mode}-${difficulty}-${format}`;
  const currentPB = personalBests[pbKey] ?? null;
  const currentQuestion = questions[index] ?? null;

  const clearAutoTimer = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  }, []);

  const finishSprint = useCallback(
    (finalAttempts: SprintAttempt[]) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      clearAutoTimer();

      const totalElapsedSec = Math.max(
        1,
        (Date.now() - sprintStartRef.current) / 1000
      );
      setElapsedSec(isBlitz ? 60 : Math.round(totalElapsedSec));

      const correct = finalAttempts.filter((a) => a.correct).length;
      const total = finalAttempts.length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const qpm =
        total > 0 ? Math.round((correct / (isBlitz ? 60 : totalElapsedSec)) * 60) : 0;

      const existing = personalBests[pbKey];
      const isBetter =
        total > 0 &&
        (!existing ||
          (isBlitz
            ? correct > existing.correct ||
              (correct === existing.correct && accuracy > existing.accuracy)
            : accuracy > existing.accuracy ||
              (accuracy === existing.accuracy && qpm > existing.qpm)));

      setBeatPersonalBest(isBetter);
      if (isBetter) {
        const nextRecords = {
          ...personalBests,
          [pbKey]: { accuracy, correct, total, qpm },
        };
        setPersonalBests(nextRecords);
        savePersonalBests(nextRecords);
      }

      setPhase('done');
      if (total > 0) {
        onCompleteSprint?.(correct, total);
      }
    },
    [clearAutoTimer, isBlitz, onCompleteSprint, pbKey, personalBests]
  );

  const startSprint = useCallback(() => {
    clearAutoTimer();
    finishedRef.current = false;
    const batch = generateCalcBatch(mode, difficulty, isBlitz ? 40 : targetCount);
    setQuestions(batch);
    setIndex(0);
    setSelectedOption(null);
    setTypedValue('');
    setLastAttempt(null);
    setAttempts([]);
    attemptsRef.current = [];
    setStreak(0);
    setBestStreak(0);
    setElapsedSec(0);
    setBeatPersonalBest(false);
    sprintStartRef.current = Date.now();
    questionStartRef.current = Date.now();
    setPhase('active');
  }, [clearAutoTimer, difficulty, isBlitz, mode, targetCount]);

  const advanceQuestion = useCallback(() => {
    clearAutoTimer();
    if (finishedRef.current) return;

    if (!isBlitz && index + 1 >= targetCount) {
      finishSprint(attemptsRef.current);
      return;
    }

    // In 60s Blitz mode, top up questions seamlessly if sprinter flies through them
    if (isBlitz && index + 5 >= questions.length) {
      const opsPool = CALC_OPERATIONS.map((o) => o.id);
      const nextOp =
        mode === 'mixed'
          ? opsPool[Math.floor(Math.random() * opsPool.length)]
          : mode;
      const extra = generateCalcQuestion(nextOp, difficulty, questions.length + 1);
      setQuestions((prev) => [...prev, extra]);
    }

    setIndex((i) => i + 1);
    setSelectedOption(null);
    setTypedValue('');
    setLastAttempt(null);
    questionStartRef.current = Date.now();
  }, [clearAutoTimer, difficulty, finishSprint, index, isBlitz, mode, questions.length, targetCount]);

  // Live stopwatch / 60s Blitz countdown
  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      const secs = Math.floor((Date.now() - sprintStartRef.current) / 1000);
      setElapsedSec(secs);
      if (isBlitz && secs >= 60) {
        finishSprint(attemptsRef.current);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [finishSprint, isBlitz, phase]);

  // Clean up pending auto-advance timer on unmount
  useEffect(() => () => clearAutoTimer(), [clearAutoTimer]);

  // Auto-focus numeric input in Type Answer mode
  useEffect(() => {
    if (phase === 'active' && inputMode === 'type' && lastAttempt === null) {
      inputRef.current?.focus();
    }
  }, [index, inputMode, lastAttempt, phase]);

  const submitAnswer = useCallback(
    (chosenAnswer: number, optionIdx: number | null) => {
      if (phase !== 'active' || !currentQuestion || lastAttempt !== null) return;

      const isCorrect = chosenAnswer === currentQuestion.answer;
      const timeMs = Date.now() - questionStartRef.current;
      const attempt: SprintAttempt = {
        question: currentQuestion,
        chosenAnswer,
        correct: isCorrect,
        timeMs,
      };

      const nextAttempts = [...attemptsRef.current, attempt];
      attemptsRef.current = nextAttempts;

      setSelectedOption(optionIdx);
      setLastAttempt(attempt);
      setAttempts(nextAttempts);

      if (isCorrect) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        // Safe: invoked outside setState updater
        onAddCorrectAnswers(1);
      } else {
        setStreak(0);
      }

      if (autoAdvance) {
        const delay = isCorrect ? 380 : 1250;
        clearAutoTimer();
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          advanceQuestion();
        }, delay);
      }
    },
    [
      advanceQuestion,
      autoAdvance,
      clearAutoTimer,
      currentQuestion,
      lastAttempt,
      onAddCorrectAnswers,
      phase,
      streak,
    ]
  );

  const handleTypeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (lastAttempt !== null) {
      advanceQuestion();
      return;
    }
    const trimmed = typedValue.trim();
    if (!trimmed) return;
    const numeric = Number(trimmed);
    if (!Number.isFinite(numeric)) return;
    submitAnswer(numeric, null);
  };

  // Keyboard shortcuts during MCQ sprint (1-4 / A-D to answer, Enter/Space to advance)
  useEffect(() => {
    if (phase !== 'active') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (inputMode === 'type') {
        if (lastAttempt !== null && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          advanceQuestion();
        }
        return;
      }

      if (lastAttempt === null && currentQuestion) {
        const key = e.key.toLowerCase();
        const idxMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        if (key in idxMap) {
          e.preventDefault();
          const optIdx = idxMap[key];
          submitAnswer(currentQuestion.options[optIdx], optIdx);
        }
      } else if (lastAttempt !== null && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advanceQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [advanceQuestion, currentQuestion, inputMode, lastAttempt, phase, submitAnswer]);

  const opLabelMap = useMemo(
    () =>
      Object.fromEntries(CALC_OPERATIONS.map((o) => [o.id, o])) as Record<
        string,
        (typeof CALC_OPERATIONS)[number]
      >,
    []
  );

  const correctCount = attempts.filter((a) => a.correct).length;
  const totalAnswered = attempts.length;
  const accuracyPct =
    totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
  const avgSec =
    totalAnswered > 0
      ? (
          attempts.reduce((sum, a) => sum + a.timeMs, 0) /
          totalAnswered /
          1000
        ).toFixed(1)
      : '0.0';
  const qpm =
    elapsedSec > 0 ? Math.round((correctCount / Math.max(1, elapsedSec)) * 60) : 0;
  const missedAttempts = attempts.filter((a) => !a.correct);

  const progressPct = isBlitz
    ? Math.min(100, Math.round((elapsedSec / 60) * 100))
    : Math.min(100, Math.round((index / Math.max(1, targetCount)) * 100));

  return (
    <section className="space-y-4">
      {/* ==================== SETUP SCREEN ==================== */}
      {phase === 'setup' && (
        <div className="animate-page-in rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50">
                  Calculation Sprinter
                </h3>
                <p className="text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                  Sharpen SSC CGL mental speed across +, −, ×, ÷, Squares &amp; Cubes. Every correct answer adds to your live score.
                </p>
              </div>
            </div>

            {currentPB && (
              <div className="flex items-center gap-2 self-start rounded-lg border border-amber-200/80 bg-amber-50/70 px-3 py-1.5 text-xs dark:border-amber-500/30 dark:bg-amber-950/25">
                <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    Best: {currentPB.correct}/{currentPB.total}
                  </span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-amber-800 dark:text-amber-300">
                    ({currentPB.accuracy}% · {currentPB.qpm} Q/m)
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 1. Difficulty Selector */}
          <div className="mt-5">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Difficulty Level
            </p>
            <div className="grid grid-cols-3 gap-2 sm:max-w-md">
              {CALC_DIFFICULTIES.map((d) => {
                const isSelected = difficulty === d.id;
                const activeTone =
                  d.id === 'easy'
                    ? 'border-emerald-600 bg-emerald-600 text-white dark:bg-emerald-600'
                    : d.id === 'medium'
                      ? 'border-amber-600 bg-amber-500 text-white dark:bg-amber-600'
                      : 'border-rose-600 bg-rose-600 text-white dark:bg-rose-600';
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDifficulty(d.id)}
                    className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isSelected
                        ? `${activeTone} shadow-xs`
                        : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-slate-600'
                    }`}
                  >
                    <p className="text-xs font-extrabold sm:text-sm">{d.label}</p>
                    <p
                      className={`text-[10px] sm:text-[11px] ${
                        isSelected
                          ? 'text-white/90'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {d.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Operation Selector */}
          <div className="mt-5">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Calculation Topic
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {/* Mixed All 6 */}
              <button
                type="button"
                onClick={() => setMode('mixed')}
                className={`card-hover-lift flex cursor-pointer flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-all sm:col-span-2 lg:col-span-2 ${
                  mode === 'mixed'
                    ? 'border-blue-600 bg-blue-50/80 ring-1 ring-blue-600/30 dark:border-blue-500 dark:bg-blue-500/15'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-slate-50">
                    <Shuffle className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                    Mixed Sprint (All 6)
                  </span>
                  <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                    + − × ÷ n² n³
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Balanced random mix of all six calculation types at {difficulty} difficulty.
                </p>
              </button>

              {CALC_OPERATIONS.map((op) => {
                const isSelected = mode === op.id;
                return (
                  <button
                    key={op.id}
                    type="button"
                    onClick={() => setMode(op.id)}
                    className={`card-hover-lift flex cursor-pointer flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/80 ring-1 ring-blue-600/30 dark:border-blue-500 dark:bg-blue-500/15'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-slate-600'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        {op.label}
                      </span>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                          isSelected
                            ? 'bg-blue-700 text-white dark:bg-blue-600'
                            : 'bg-white text-slate-700 border border-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {op.symbol}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                      {op.ranges[difficulty]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Sprint Format & Answer Mode */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 md:grid-cols-2 dark:border-slate-800">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Sprint Length
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {FORMAT_OPTIONS.map((f) => {
                  const isSelected = format === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFormat(f.id)}
                      className={`cursor-pointer rounded-lg border px-2.5 py-2 text-center transition-colors ${
                        isSelected
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <p className="font-mono text-xs font-bold tabular-nums">{f.label}</p>
                      <p
                        className={`text-[10px] ${
                          isSelected ? 'text-slate-300 dark:text-slate-600' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {f.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                4. Answer Mode
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setInputMode('mcq')}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                    inputMode === 'mcq'
                      ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <ListChecks className="h-4 w-4" aria-hidden="true" />
                  <span>4 Options (MCQ)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('type')}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition-colors ${
                    inputMode === 'type'
                      ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Keyboard className="h-4 w-4" aria-hidden="true" />
                  <span>Type Answer</span>
                </button>
              </div>
            </div>
          </div>

          {/* Start CTA Bar */}
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-blue-200/70 bg-blue-50/50 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-blue-500/25 dark:bg-blue-950/20">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={autoAdvance}
                onChange={(e) => setAutoAdvance(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              Auto-advance after each answer (fastest sprint flow)
            </label>

            <button
              type="button"
              onClick={startSprint}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              Start {isBlitz ? '60s Blitz' : `${targetCount}-Q Sprint`}
            </button>
          </div>
        </div>
      )}

      {/* ==================== ACTIVE SPRINT ==================== */}
      {phase === 'active' && currentQuestion && (
        <div className="animate-grammar-pop rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Top HUD */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-white dark:bg-slate-100 dark:text-slate-900">
                {isBlitz ? `Q${index + 1}` : `Q ${index + 1}/${targetCount}`}
              </span>
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                {opLabelMap[currentQuestion.op]?.label}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                  difficulty === 'easy'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : difficulty === 'medium'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                }`}
              >
                {difficulty}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {streak >= 2 && (
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  {streak}
                </span>
              )}
              <span className="font-mono text-xs font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                ✓ {correctCount}/{totalAnswered}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                  isBlitz && 60 - elapsedSec <= 10
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                {isBlitz ? formatClock(60 - elapsedSec) : formatClock(elapsedSec)}
              </span>
              <button
                type="button"
                onClick={() => finishSprint(attemptsRef.current)}
                className="cursor-pointer rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                End
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isBlitz && 60 - elapsedSec <= 10
                  ? 'bg-rose-600'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-500'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Math Expression Stage */}
          <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-8 text-center sm:py-10 dark:border-slate-700/80 dark:bg-slate-800/50">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Solve mentally
            </p>
            <p className="math-expr mt-2 font-mono text-4xl font-extrabold tracking-tight tabular-nums text-slate-900 sm:text-5xl dark:text-slate-50">
              {currentQuestion.expression} = ?
            </p>
          </div>

          {/* Answer Controls: MCQ */}
          {inputMode === 'mcq' && (
            <div>
              <div className="grid grid-cols-2 gap-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;
                  const revealed = lastAttempt !== null;

                  let cls =
                    'border-slate-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:bg-blue-500/10';
                  if (revealed) {
                    if (isCorrectOpt) {
                      cls =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500/40 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200';
                    } else if (isChosen) {
                      cls =
                        'border-rose-500 bg-rose-50 text-rose-900 ring-1 ring-rose-500/40 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200';
                    } else {
                      cls =
                        'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-600';
                    }
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-opt-${idx}`}
                      type="button"
                      disabled={revealed}
                      onClick={() => submitAnswer(opt, idx)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-4 font-mono text-lg font-bold tabular-nums transition-all disabled:cursor-default sm:text-xl ${cls}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 text-xs font-extrabold">
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span>{opt.toLocaleString()}</span>
                      </span>
                      {revealed && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      )}
                      {revealed && isChosen && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-400 dark:text-slate-500">
                Keyboard tip: press <span className="font-mono font-bold">1–4</span> or{' '}
                <span className="font-mono font-bold">A–D</span> to answer instantly
              </p>
            </div>
          )}

          {/* Answer Controls: Type Answer */}
          {inputMode === 'type' && (
            <form onSubmit={handleTypeSubmit} className="mx-auto max-w-sm space-y-3">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={typedValue}
                  disabled={lastAttempt !== null}
                  onChange={(e) => setTypedValue(e.target.value.replace(/[^0-9-]/g, ''))}
                  placeholder="Type answer..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-center font-mono text-xl font-bold tabular-nums text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  {lastAttempt === null ? 'Check' : 'Next'}
                </button>
              </div>
              <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
                Press <span className="font-mono font-bold">Enter</span> to submit
              </p>
            </form>
          )}

          {/* Post-Answer Shortcut Feedback */}
          {lastAttempt !== null && (
            <div
              className={`mt-5 rounded-xl border p-3.5 ${
                lastAttempt.correct
                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/35 dark:bg-emerald-950/25'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-500/35 dark:bg-rose-950/25'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {lastAttempt.correct ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-4.5 w-4.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                  )}
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                    {lastAttempt.correct
                      ? `Correct! (${(lastAttempt.timeMs / 1000).toFixed(1)}s)`
                      : `Answer: ${currentQuestion.answer.toLocaleString()} (you picked ${lastAttempt.chosenAnswer.toLocaleString()})`}
                  </span>
                </div>
                {!autoAdvance && (
                  <button
                    type="button"
                    onClick={advanceQuestion}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
                  >
                    {!isBlitz && index + 1 >= targetCount ? 'See Results' : 'Next'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="mt-2 flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <span>{currentQuestion.shortcut}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== SUMMARY SCREEN ==================== */}
      {phase === 'done' && (
        <div className="animate-modal-pop rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-50">
                Sprint Complete!
              </h3>
              {beatPersonalBest && (
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  New Personal Best
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {mode === 'mixed' ? 'Mixed (All 6)' : opLabelMap[mode]?.label} ·{' '}
              <span className="capitalize">{difficulty}</span> ·{' '}
              {isBlitz ? '60s Blitz' : `${totalAnswered} Questions`}
            </p>

            {/* Metric Cards */}
            <div className="mt-5 grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              <MetricBox
                label="Score"
                value={`${correctCount}/${totalAnswered}`}
                tone="text-emerald-700 dark:text-emerald-400"
              />
              <MetricBox
                label="Accuracy"
                value={`${accuracyPct}%`}
                tone="text-blue-700 dark:text-blue-400"
              />
              <MetricBox
                label="Avg Speed"
                value={`${avgSec}s/Q`}
                tone="text-slate-900 dark:text-slate-100"
              />
              <MetricBox
                label="Best Streak"
                value={`${bestStreak} (${qpm}/m)`}
                tone="text-amber-600 dark:text-amber-400"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={startSprint}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Sprint Again
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Change Topic / Level
              </button>
            </div>
          </div>

          {/* Missed Questions Review */}
          {missedAttempts.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  Review Missed Questions ({missedAttempts.length})
                </h4>
                <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  Mental-math shortcuts
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {missedAttempts.map((m, idx) => (
                  <div
                    key={`${m.question.id}-miss-${idx}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="math-expr font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {m.question.expression} ={' '}
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {m.question.answer.toLocaleString()}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-rose-600 line-through dark:text-rose-400">
                        {m.chosenAnswer.toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                      <span>{m.question.shortcut}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {totalAnswered > 0 && missedAttempts.length === 0 && (
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-semibold text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-950/30 dark:text-emerald-300">
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Perfect accuracy! Try stepping up the difficulty or running a 60s Blitz.
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function MetricBox({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-slate-800/40">
      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className={`mt-0.5 font-mono text-lg font-extrabold tabular-nums ${tone}`}>
        {value}
      </p>
    </div>
  );
}
