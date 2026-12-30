import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Lightbulb,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  buildDailyEnglishQuiz,
  DailyCardBundle,
  DailyQuizQuestion,
  ENGLISH_DAILY_QUOTAS,
  ENGLISH_POOL_COUNTS,
  ENGLISH_TOTAL_DAYS,
  getEnglishDayPlan,
  GS_DAILY_PLANS,
  MATHS_DAILY_PLANS,
  REASONING_DAILY_PLANS,
} from '../data/dailyLearningData';
import type { DailySubject, WeekStreakDay } from '../hooks/useDailyStats';
import { CalculationSprinter } from './CalculationSprinter';
import { FormulaCard } from './FormulaCard';

type EnglishDayTab =
  | 'all'
  | 'ows'
  | 'spellings'
  | 'idioms'
  | 'roots'
  | 'confused'
  | 'synant'
  | 'quiz';

interface DailyLearningSectionProps {
  completedDays: Record<DailySubject, number[]>;
  bestDayScores: Record<string, number>;
  currentStreak: number;
  currentWeekDays: WeekStreakDay[];
  weekActiveCount: number;
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
  onAddCorrectAnswers: (delta: number) => void;
  onMarkDayComplete: (subject: DailySubject, dayNumber: number, score?: number) => void;
  onUnmarkDayComplete: (subject: DailySubject, dayNumber: number) => void;
  density?: 'comfortable' | 'compact';
}

const SUBJECT_TABS: { id: DailySubject; label: string; totalDays: number }[] = [
  { id: 'english', label: 'English', totalDays: ENGLISH_TOTAL_DAYS },
  { id: 'maths', label: 'Maths', totalDays: MATHS_DAILY_PLANS.length },
  { id: 'reasoning', label: 'Reasoning', totalDays: REASONING_DAILY_PLANS.length },
  { id: 'gs', label: 'General Studies', totalDays: GS_DAILY_PLANS.length },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function DailyLearningSection({
  completedDays,
  bestDayScores,
  currentStreak,
  currentWeekDays,
  weekActiveCount,
  masteredIds,
  onToggleMastered,
  onAddCorrectAnswers,
  onMarkDayComplete,
  onUnmarkDayComplete,
  density = 'comfortable',
}: DailyLearningSectionProps) {
  const [subject, setSubject] = useState<DailySubject>('english');
  const [selectedDay, setSelectedDay] = useState<Record<DailySubject, number>>({
    english: 1,
    maths: 1,
    reasoning: 1,
    gs: 1,
  });
  const [englishTab, setEnglishTab] = useState<EnglishDayTab>('all');
  const [mathsView, setMathsView] = useState<'sprinter' | 'concepts'>('sprinter');

  // Jumbled 20-question English Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizPhase, setQuizPhase] = useState<'idle' | 'active' | 'done'>('idle');
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizResults, setQuizResults] = useState<
    { question: DailyQuizQuestion; chosen: number; correct: boolean }[]
  >([]);

  const activeDay = selectedDay[subject];
  const activeWeek = Math.ceil(activeDay / 7);

  const totalDaysForSubject = useMemo(() => {
    if (subject === 'english') return ENGLISH_TOTAL_DAYS;
    if (subject === 'maths') return MATHS_DAILY_PLANS.length;
    if (subject === 'reasoning') return REASONING_DAILY_PLANS.length;
    return GS_DAILY_PLANS.length;
  }, [subject]);

  const totalWeeks = Math.ceil(totalDaysForSubject / 7);

  // Calendar week view state (tracks which week is displayed on the calendar grid)
  const [calendarWeek, setCalendarWeek] = useState<number>(activeWeek);

  useEffect(() => {
    setCalendarWeek(Math.ceil(selectedDay[subject] / 7));
  }, [subject, selectedDay]);

  const englishPlan = useMemo(
    () => getEnglishDayPlan(selectedDay.english),
    [selectedDay.english]
  );

  const quizQuestions = useMemo(
    () => buildDailyEnglishQuiz(englishPlan, quizSeed),
    [englishPlan, quizSeed]
  );

  const currentCardBundle: DailyCardBundle | null = useMemo(() => {
    if (subject === 'maths') {
      return MATHS_DAILY_PLANS[activeDay - 1] ?? MATHS_DAILY_PLANS[0] ?? null;
    }
    if (subject === 'reasoning') {
      return REASONING_DAILY_PLANS[activeDay - 1] ?? REASONING_DAILY_PLANS[0] ?? null;
    }
    if (subject === 'gs') {
      return GS_DAILY_PLANS[activeDay - 1] ?? GS_DAILY_PLANS[0] ?? null;
    }
    return null;
  }, [subject, activeDay]);

  const completedSet = useMemo(
    () => new Set(completedDays[subject]),
    [completedDays, subject]
  );

  const completedPct =
    totalDaysForSubject > 0
      ? Math.round((completedSet.size / totalDaysForSubject) * 100)
      : 0;

  const weekDayNumbers = useMemo(() => {
    const start = (calendarWeek - 1) * 7 + 1;
    const end = Math.min(totalDaysForSubject, calendarWeek * 7);
    const list: number[] = [];
    for (let d = start; d <= end; d++) list.push(d);
    return list;
  }, [calendarWeek, totalDaysForSubject]);

  const handleSelectDay = useCallback(
    (day: number) => {
      const clamped = Math.max(1, Math.min(totalDaysForSubject, day));
      setSelectedDay((prev) => ({ ...prev, [subject]: clamped }));
      if (subject === 'english') {
        setQuizPhase('idle');
        setQuizIndex(0);
        setSelectedOption(null);
        setQuizResults([]);
      }
    },
    [subject, totalDaysForSubject]
  );

  const startEnglishQuiz = useCallback((reshuffle = false) => {
    if (reshuffle) {
      setQuizSeed((s) => s + 1);
    }
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizResults([]);
    setQuizPhase('active');
    setEnglishTab('quiz');
  }, []);

  const currentQuestion = quizQuestions[quizIndex] ?? null;
  const quizCorrectCount = quizResults.filter((r) => r.correct).length;

  const handleAnswerQuiz = useCallback(
    (optIdx: number) => {
      if (selectedOption !== null || !currentQuestion) return;
      const isCorrect = optIdx === currentQuestion.correctIndex;
      setSelectedOption(optIdx);
      setQuizResults((prev) => [
        ...prev,
        { question: currentQuestion, chosen: optIdx, correct: isCorrect },
      ]);
      // Safe: called outside setState updater so no setState-in-render warning
      if (isCorrect) {
        onAddCorrectAnswers(1);
      }
    },
    [currentQuestion, selectedOption, onAddCorrectAnswers]
  );

  const handleNextQuizQuestion = useCallback(() => {
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizPhase('done');
      onMarkDayComplete('english', englishPlan.day, quizCorrectCount);
      return;
    }
    setQuizIndex((i) => i + 1);
    setSelectedOption(null);
  }, [quizIndex, quizQuestions.length, englishPlan.day, quizCorrectCount, onMarkDayComplete]);

  const handleToggleDayCompleteManual = useCallback(() => {
    if (completedSet.has(activeDay)) {
      onUnmarkDayComplete(subject, activeDay);
    } else {
      onMarkDayComplete(subject, activeDay);
    }
  }, [completedSet, activeDay, subject, onMarkDayComplete, onUnmarkDayComplete]);

  return (
    <div className="animate-page-in space-y-6">
      {/* Top Subject Tabs + Weekly Streak Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                Daily Learning Planner
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
              Complete Day 1 to Day {totalDaysForSubject} step by step · Finish the 20-question quiz to mark your weekly streak
            </p>
          </div>

          {/* Weekly Streak Widget */}
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 dark:border-amber-500/30 dark:bg-amber-950/25">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-50">
                  {currentStreak} day{currentStreak === 1 ? '' : 's'}
                </p>
                <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                  Active streak
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-amber-200/80 dark:bg-amber-500/30 hidden sm:block" />

            <div>
              <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  This Week
                </span>
                <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {weekActiveCount}/7
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {currentWeekDays.map((d) => (
                  <div
                    key={d.dateKey}
                    title={`${d.label} ${d.dayNum}${d.isActive ? ' — Completed' : d.isToday ? ' — Today' : ''}`}
                    className={`flex h-7 w-7 flex-col items-center justify-center rounded-md border text-[10px] font-bold transition-colors ${
                      d.isActive
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : d.isToday
                          ? 'border-amber-500 bg-white text-amber-700 dark:bg-slate-900 dark:text-amber-300'
                          : 'border-slate-200 bg-white/80 text-slate-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400'
                    }`}
                  >
                    {d.isActive ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <span>{d.label.charAt(0)}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Subject Tabs */}
        <div
          className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-3.5 dark:border-slate-800/80"
          role="tablist"
          aria-label="Daily Learning subjects"
        >
          {SUBJECT_TABS.map((t) => {
            const isActive = subject === t.id;
            const doneCount = completedDays[t.id].length;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSubject(t.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-xs dark:bg-blue-600'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive
                      ? 'text-blue-100'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {doneCount}/{t.totalDays}
                </span>
              </button>
            );
          })}

          <div className="mx-1 hidden h-5 w-px shrink-0 bg-slate-200 sm:block dark:bg-slate-700" />

          <button
            type="button"
            onClick={() => {
              setSubject('maths');
              setMathsView('sprinter');
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              subject === 'maths' && mathsView === 'sprinter'
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs dark:border-indigo-500 dark:bg-indigo-600'
                : 'border-indigo-200 bg-indigo-50/80 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-300 dark:hover:bg-indigo-950/70'
            }`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Calc Sprinter</span>
          </button>
        </div>

        {/* Subject Progress Bar */}
        <div className="mt-3.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {SUBJECT_TABS.find((t) => t.id === subject)?.label} Calendar Progress
            </span>
            <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
              {completedSet.size} / {totalDaysForSubject} days completed ({completedPct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="progress-sheen h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 dark:from-emerald-500 dark:to-teal-400"
              style={{ width: `${completedPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Maths Sub-View Switcher (Calculation Sprinter vs Daily Concepts) */}
      {subject === 'maths' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMathsView('sprinter')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                mathsView === 'sprinter'
                  ? 'bg-indigo-600 text-white shadow-xs dark:bg-indigo-600'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              Calculation Sprinter
            </button>
            <button
              type="button"
              onClick={() => setMathsView('concepts')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                mathsView === 'concepts'
                  ? 'bg-blue-700 text-white shadow-xs dark:bg-blue-600'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              Daily Concepts (Day {selectedDay.maths})
            </button>
          </div>
          <span className="hidden px-2 text-[11px] font-medium text-slate-400 sm:inline dark:text-slate-500">
            + · − · × · ÷ · n² · n³ · Easy / Medium / Hard
          </span>
        </div>
      )}

      {/* ==================== MATHS CALCULATION SPRINTER ==================== */}
      {subject === 'maths' && mathsView === 'sprinter' && (
        <CalculationSprinter
          onAddCorrectAnswers={onAddCorrectAnswers}
          onCompleteSprint={(score) => {
            onMarkDayComplete('maths', selectedDay.maths, score);
          }}
        />
      )}

      {/* Day 1 → Day N Calendar Planner Grid */}
      {!(subject === 'maths' && mathsView === 'sprinter') && (
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCalendarWeek((w) => Math.max(1, w - 1))}
              disabled={calendarWeek <= 1}
              aria-label="Previous week"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Week {calendarWeek} of {totalWeeks}
              </h3>
              <p className="text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                Days {weekDayNumbers[0]}–{weekDayNumbers[weekDayNumbers.length - 1]} of {totalDaysForSubject}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCalendarWeek((w) => Math.min(totalWeeks, w + 1))}
              disabled={calendarWeek >= totalWeeks}
              aria-label="Next week"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Quick Week Jump Strip */}
          <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto pb-0.5">
            {Array.from({ length: totalWeeks }, (_, i) => i + 1).map((w) => {
              const start = (w - 1) * 7 + 1;
              const end = Math.min(totalDaysForSubject, w * 7);
              const doneInWeek = Array.from(
                { length: end - start + 1 },
                (_, k) => start + k
              ).filter((d) => completedSet.has(d)).length;
              const allDone = doneInWeek === end - start + 1;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => setCalendarWeek(w)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    calendarWeek === w
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                      : allDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  W{w}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7-Day Calendar Row */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {weekDayNumbers.map((dayNum) => {
            const isSelected = dayNum === activeDay;
            const isDone = completedSet.has(dayNum);
            const best = bestDayScores[`${subject}-${dayNum}`];
            return (
              <button
                key={dayNum}
                type="button"
                onClick={() => handleSelectDay(dayNum)}
                className={`card-hover-lift flex cursor-pointer flex-col items-start justify-between rounded-xl border p-3 text-left transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600/30 dark:border-blue-500 dark:bg-blue-500/15'
                    : isDone
                      ? 'border-emerald-200 bg-emerald-50/60 hover:border-emerald-300 dark:border-emerald-500/35 dark:bg-emerald-950/25'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/40 dark:hover:border-slate-600'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      isSelected
                        ? 'text-blue-800 dark:text-blue-300'
                        : isDone
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    Day {dayNum}
                  </span>
                  {isDone ? (
                    <CheckCircle2
                      className="animate-check-pop h-4 w-4 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  )}
                </div>
                <span className="mt-2 text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {subject === 'english'
                    ? typeof best === 'number'
                      ? `Best: ${best}/20`
                      : '46 items · 20Q'
                    : isDone
                      ? 'Completed'
                      : 'Tap to study'}
                </span>
              </button>
            );
          })}
        </div>
      </section>
      )}

      {/* ==================== ENGLISH DAILY LEARNING ==================== */}
      {subject === 'english' && (
        <section className="space-y-5">
          {/* Active Day Header & Section Jump Tabs */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                    English · Day {englishPlan.day}
                  </h3>
                  {completedSet.has(englishPlan.day) && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Completed
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Priority order covers all {ENGLISH_POOL_COUNTS.ows} OWS, {ENGLISH_POOL_COUNTS.spellings} Spellings, {ENGLISH_POOL_COUNTS.idioms} Idioms, {ENGLISH_POOL_COUNTS.roots} Root Words, {ENGLISH_POOL_COUNTS.confusedWords} Confused Sets &amp; {ENGLISH_POOL_COUNTS.synAnt} Syn/Ant (with Telugu)
                  {englishPlan.revisionCount > 0 && ` · ${englishPlan.newCount} new, ${englishPlan.revisionCount} revision today`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEnglishQuiz(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 whitespace-nowrap"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Start 20-Q Jumbled Quiz
                </button>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-3 dark:border-slate-800/80">
              {(
                [
                  { id: 'all', label: 'All Today' },
                  { id: 'ows', label: `OWS (${ENGLISH_DAILY_QUOTAS.ows})` },
                  { id: 'spellings', label: `Spellings (${ENGLISH_DAILY_QUOTAS.spellings})` },
                  { id: 'idioms', label: `Idioms (${ENGLISH_DAILY_QUOTAS.idioms})` },
                  { id: 'roots', label: `Root Words (${ENGLISH_DAILY_QUOTAS.roots})` },
                  { id: 'confused', label: `Confused (${ENGLISH_DAILY_QUOTAS.confusedWords})` },
                  { id: 'synant', label: `Syn & Ant (${ENGLISH_DAILY_QUOTAS.synAnt})` },
                  { id: 'quiz', label: 'Quiz (20)' },
                ] as { id: EnglishDayTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEnglishTab(tab.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    englishTab === tab.id
                      ? tab.id === 'quiz'
                        ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                        : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 1. OWS (7) */}
          {(englishTab === 'all' || englishTab === 'ows') && (
            <div className="space-y-3">
              <SectionHeading
                title="One Word Substitutions"
                count={englishPlan.ows.length}
                badge="Priority 1"
                subtitle="7 high-value exam words for today"
              />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {englishPlan.ows.map(({ item, isRevision }) => (
                  <article
                    key={`ows-${item.id}`}
                    className="card-hover-lift rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                          {item.word}
                        </h4>
                        <p className="mt-0.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                          {item.meaning}
                        </p>
                      </div>
                      <RevisionOrTag label={isRevision ? 'Revision' : item.category} isRevision={isRevision} />
                    </div>
                    <p className="mt-2.5 text-xs text-slate-600 italic dark:text-slate-300">
                      &ldquo;{item.example}&rdquo;
                    </p>
                    <TrickLine text={item.trick} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 2. Spellings (7) */}
          {(englishTab === 'all' || englishTab === 'spellings') && (
            <div className="space-y-3">
              <SectionHeading
                title="Most Repeated Spellings"
                count={englishPlan.spellings.length}
                badge="Tier-1 First"
                subtitle="7 tricky spellings ordered by SSC frequency"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {englishPlan.spellings.map(({ item, isRevision }) => (
                  <article
                    key={`sp-${item.id}`}
                    className="card-hover-lift rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                        {item.word}
                      </h4>
                      <RevisionOrTag
                        label={
                          isRevision
                            ? 'Revision'
                            : item.highFreq === 'tier1'
                              ? 'Tier-1'
                              : item.highFreq === 'top'
                                ? 'Top'
                                : 'Core'
                        }
                        isRevision={isRevision}
                      />
                    </div>
                    {item.wrong && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        Common trap:{' '}
                        <span className="font-mono line-through">{item.wrong}</span>
                      </p>
                    )}
                    {item.meaning && (
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {item.meaning}
                      </p>
                    )}
                    <TrickLine text={item.trick} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 3. Idioms (10) */}
          {(englishTab === 'all' || englishTab === 'idioms') && (
            <div className="space-y-3">
              <SectionHeading
                title="Idioms & Phrases"
                count={englishPlan.idioms.length}
                badge="High Frequency First"
                subtitle="10 exam idioms with example usage and memory trick"
              />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {englishPlan.idioms.map(({ item, isRevision }) => (
                  <article
                    key={`id-${item.id}`}
                    className="card-hover-lift rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300">
                        {item.idiom}
                      </h4>
                      <RevisionOrTag
                        label={isRevision ? 'Revision' : item.highFreq ? 'Most Asked' : 'Exam'}
                        isRevision={isRevision}
                      />
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-100">
                      {item.meaning}
                    </p>
                    <p className="mt-2 text-xs text-slate-600 italic dark:text-slate-300">
                      &ldquo;{item.example}&rdquo;
                    </p>
                    <TrickLine text={item.trick} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 4. Root Words (2 Families) */}
          {(englishTab === 'all' || englishTab === 'roots') && (
            <div className="space-y-3">
              <SectionHeading
                title="Root Words"
                count={englishPlan.roots.length}
                badge="Word Families"
                subtitle="2 root families unlocking multiple vocabulary words"
              />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {englishPlan.roots.map(({ item, isRevision }) => (
                  <article
                    key={`rt-${item.id}`}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                      <div>
                        <h4 className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-400">
                          {item.root} = {item.meaning}
                        </h4>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {item.classLabel} · {item.words.length} derived words
                        </p>
                      </div>
                      <RevisionOrTag label={isRevision ? 'Revision' : `Family #${item.number}`} isRevision={isRevision} />
                    </div>
                    <div className="mt-3 space-y-2">
                      {item.words.map((w) => (
                        <div
                          key={w.word}
                          className="rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/50"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-1">
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                              {w.word}
                            </span>
                            {w.breakdown && (
                              <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                                {w.breakdown}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                            {w.meaning}
                          </p>
                        </div>
                      ))}
                    </div>
                    <TrickLine text={item.memoryTip} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 5. Confused Words (10 Sets) */}
          {(englishTab === 'all' || englishTab === 'confused') && (
            <div className="space-y-3">
              <SectionHeading
                title="Words Often Confused"
                count={englishPlan.confusedWords.length}
                badge="Contrast Sets"
                subtitle="10 easily confused word groups with clear differences"
              />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {englishPlan.confusedWords.map(({ item, isRevision }) => (
                  <article
                    key={`woc-${item.id}`}
                    className="card-hover-lift rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        {item.words.map((w) => w.word).join(' vs ')}
                      </h4>
                      <RevisionOrTag label={isRevision ? 'Revision' : `Set #${item.number}`} isRevision={isRevision} />
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {item.words.map((w) => (
                        <p
                          key={w.word}
                          className="text-xs text-slate-700 dark:text-slate-200"
                        >
                          <strong className="font-semibold text-blue-800 dark:text-blue-300">
                            {w.word}:
                          </strong>{' '}
                          {w.meaning}
                        </p>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-slate-600 italic dark:text-slate-300">
                      &ldquo;{item.example}&rdquo;
                    </p>
                    {item.mnemonic && <TrickLine text={item.mnemonic} />}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 6. Synonyms & Antonyms Combined (10) — Complete Pairs + Telugu Meanings */}
          {(englishTab === 'all' || englishTab === 'synant') && (
            <div className="space-y-3">
              <SectionHeading
                title="Synonyms & Antonyms (with Telugu)"
                count={englishPlan.synAnt.length}
                badge="Complete Pairs"
                subtitle="10 combined words with Synonym, Antonym & accurate Telugu meaning (తెలుగు)"
              />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {englishPlan.synAnt.map(({ item, isRevision }) => (
                  <article
                    key={`sa-${item.id}`}
                    className="card-hover-lift rounded-xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                            {item.word}
                          </h4>
                          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                            {item.pos}
                          </span>
                        </div>
                        {item.telugu && (
                          <p className="mt-0.5 text-xs font-semibold text-teal-700 dark:text-teal-300">
                            తెలుగు: {item.telugu}
                          </p>
                        )}
                      </div>
                      <RevisionOrTag label={isRevision ? 'Revision' : 'Syn + Ant'} isRevision={isRevision} />
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/70 px-3 py-2 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Synonym
                        </span>
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {item.synonymPair}
                        </span>
                      </div>
                      <div className="rounded-lg border border-rose-200/70 bg-rose-50/70 px-3 py-2 dark:border-rose-500/30 dark:bg-rose-950/30">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                          Antonym
                        </span>
                        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {item.antonymPair}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2 text-xs text-slate-600 italic dark:text-slate-300">
                      &ldquo;{item.example}&rdquo;
                    </p>
                    <TrickLine text={item.trick} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 7. 20-Question Jumbled Daily Quiz */}
          {(englishTab === 'all' || englishTab === 'quiz') && (
            <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-500/35 dark:bg-slate-900">
              {quizPhase === 'idle' && (
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50">
                        Day {englishPlan.day} · 20-Question Jumbled Quiz
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Mixes 4 OWS · 4 Spellings · 4 Idioms · 2 Root Words · 3 Confused Words · 3 Syn/Ant.
                      Completing this quiz marks Day {englishPlan.day} on your calendar and updates your weekly streak.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startEnglishQuiz(false)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Start Quiz
                  </button>
                </div>
              )}

              {quizPhase === 'active' && currentQuestion && (
                <div className="space-y-4">
                  {/* Quiz Header Progress */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-slate-50">
                        Question {quizIndex + 1} / {quizQuestions.length}
                      </span>
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                        {currentQuestion.kind}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                      Correct: {quizCorrectCount}
                    </span>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{
                        width: `${((quizIndex + (selectedOption !== null ? 1 : 0)) / quizQuestions.length) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Prompt */}
                  <div>
                    <h4 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50">
                      {currentQuestion.prompt}
                    </h4>
                    {currentQuestion.subHint && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {currentQuestion.subHint}
                      </p>
                    )}
                  </div>

                  {/* 4 Options */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {currentQuestion.options.map((opt, idx) => {
                      const isPicked = selectedOption === idx;
                      const isRight = idx === currentQuestion.correctIndex;
                      const locked = selectedOption !== null;
                      let cls =
                        'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100 dark:hover:border-blue-500';
                      if (locked) {
                        if (isRight) {
                          cls =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200';
                        } else if (isPicked) {
                          cls =
                            'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200/70 bg-slate-50/40 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={`${currentQuestion.id}-${idx}`}
                          type="button"
                          disabled={locked}
                          onClick={() => handleAnswerQuiz(idx)}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-sm disabled:cursor-default ${cls}`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                            {OPTION_LETTERS[idx]}
                          </span>
                          <span className="flex-1">{opt}</span>
                          {locked && isRight && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          )}
                          {locked && isPicked && !isRight && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback & Next */}
                  {selectedOption !== null && (
                    <div className="animate-grammar-pop rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                      <p
                        className={`text-xs font-bold ${
                          selectedOption === currentQuestion.correctIndex
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {selectedOption === currentQuestion.correctIndex
                          ? 'Correct! +1 added to your score.'
                          : `Incorrect — Correct answer: ${OPTION_LETTERS[currentQuestion.correctIndex]}`}
                      </p>
                      <p className="mt-1 text-xs text-slate-700 dark:text-slate-200">
                        {currentQuestion.explanation}
                      </p>
                      {currentQuestion.teluguHint && (
                        <p className="mt-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
                          తెలుగు: {currentQuestion.teluguHint}
                        </p>
                      )}
                      {currentQuestion.trick && <TrickLine text={currentQuestion.trick} />}

                      <div className="mt-3 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextQuizQuestion}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                        >
                          {quizIndex + 1 >= quizQuestions.length ? 'Finish & Mark Streak' : 'Next Question'}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {quizPhase === 'done' && (
                <div className="animate-modal-pop flex flex-col items-center py-4 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <Trophy className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-50">
                    Day {englishPlan.day} Complete!
                  </h3>
                  <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {quizCorrectCount} / {quizQuestions.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Marked complete on your calendar and added to your weekly streak.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => startEnglishQuiz(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reshuffle &amp; Retake
                    </button>
                    {englishPlan.day < ENGLISH_TOTAL_DAYS && (
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectDay(englishPlan.day + 1);
                          setEnglishTab('all');
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        Go to Day {englishPlan.day + 1}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* ==================== MATHS / REASONING / GS DAILY LEARNING ==================== */}
      {subject !== 'english' && !(subject === 'maths' && mathsView === 'sprinter') && currentCardBundle && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <BookMarked className="h-4.5 w-4.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50">
                  {SUBJECT_TABS.find((t) => t.id === subject)?.label} · Day {currentCardBundle.day}
                </h3>
                {completedSet.has(currentCardBundle.day) && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Completed
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {currentCardBundle.sectionLabel} · {currentCardBundle.cards.length} focused concept card{currentCardBundle.cards.length === 1 ? '' : 's'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleDayCompleteManual}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  completedSet.has(currentCardBundle.day)
                    ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {completedSet.has(currentCardBundle.day) ? 'Day Completed' : 'Mark Day Complete'}
              </button>
              {currentCardBundle.day < totalDaysForSubject && (
                <button
                  type="button"
                  onClick={() => handleSelectDay(currentCardBundle.day + 1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
                >
                  Day {currentCardBundle.day + 1}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {currentCardBundle.cards.map((card) => (
              <FormulaCard
                key={card.id}
                card={card}
                isMastered={masteredIds.has(card.id)}
                onToggleMastered={onToggleMastered}
                compact={density === 'compact'}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
            <BookOpen className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>
              Tap any card to flip for solved examples and shortcuts. Finish marking today&apos;s cards to keep your weekly study streak active.
            </span>
          </div>
        </section>
      )}
    </div>
  );
}

function SectionHeading({
  title,
  count,
  badge,
  subtitle,
}: {
  title: string;
  count: number;
  badge: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
            {title}
          </h3>
          <span className="font-mono text-xs font-semibold tabular-nums text-blue-700 dark:text-blue-400">
            ({count})
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {badge}
      </span>
    </div>
  );
}

function RevisionOrTag({ label, isRevision }: { label: string; isRevision: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        isRevision
          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
      }`}
    >
      {label}
    </span>
  );
}

function TrickLine({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-amber-50/70 px-2.5 py-1.5 text-[11px] text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
