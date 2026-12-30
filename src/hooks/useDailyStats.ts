import { useCallback, useEffect, useMemo, useState } from 'react';

export type DailySubject = 'english' | 'maths' | 'reasoning' | 'gs';

export interface DailyStatsState {
  quizCorrectTotal: number;
  completedDays: Record<DailySubject, number[]>;
  completionDates: Record<string, string>; // key: `${subject}-${day}` -> YYYY-MM-DD
  bestDayScores: Record<string, number>;   // key: `${subject}-${day}` -> best score
  activityDates: string[];                 // unique YYYY-MM-DD strings when a quiz/day completed
}

const DEFAULT_STATS: DailyStatsState = {
  quizCorrectTotal: 0,
  completedDays: {
    english: [],
    maths: [],
    reasoning: [],
    gs: [],
  },
  completionDates: {},
  bestDayScores: {},
  activityDates: [],
};

export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getStorageKey(uid?: string | null): string {
  return `praneeth-daily-stats-v1-${uid || 'guest'}`;
}

function normalizeStats(raw: unknown): DailyStatsState {
  if (!raw || typeof raw !== 'object') return DEFAULT_STATS;
  const obj = raw as Partial<DailyStatsState>;
  const safeNumArr = (v: unknown): number[] =>
    Array.isArray(v)
      ? Array.from(new Set(v.filter((n): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0))).sort(
          (a, b) => a - b
        )
      : [];
  const safeStrArr = (v: unknown): string[] =>
    Array.isArray(v)
      ? Array.from(new Set(v.filter((s): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)))).sort()
      : [];

  return {
    quizCorrectTotal:
      typeof obj.quizCorrectTotal === 'number' && Number.isFinite(obj.quizCorrectTotal) && obj.quizCorrectTotal >= 0
        ? Math.floor(obj.quizCorrectTotal)
        : 0,
    completedDays: {
      english: safeNumArr(obj.completedDays?.english),
      maths: safeNumArr(obj.completedDays?.maths),
      reasoning: safeNumArr(obj.completedDays?.reasoning),
      gs: safeNumArr(obj.completedDays?.gs),
    },
    completionDates:
      obj.completionDates && typeof obj.completionDates === 'object' ? { ...obj.completionDates } : {},
    bestDayScores:
      obj.bestDayScores && typeof obj.bestDayScores === 'object' ? { ...obj.bestDayScores } : {},
    activityDates: safeStrArr(obj.activityDates),
  };
}

function loadStats(uid?: string | null): DailyStatsState {
  try {
    const raw = localStorage.getItem(getStorageKey(uid));
    if (!raw) return DEFAULT_STATS;
    return normalizeStats(JSON.parse(raw));
  } catch {
    return DEFAULT_STATS;
  }
}

export interface WeekStreakDay {
  dateKey: string;
  label: string;      // Mon, Tue, ...
  dayNum: number;     // 1..31
  isToday: boolean;
  isActive: boolean;  // quiz/day completed on this date
}

export function useDailyStats(uid?: string | null) {
  const [stats, setStats] = useState<DailyStatsState>(() => loadStats(uid));

  // Reload whenever signed-in member changes
  useEffect(() => {
    setStats(loadStats(uid));
  }, [uid]);

  // Persist to per-uid localStorage
  useEffect(() => {
    try {
      localStorage.setItem(getStorageKey(uid), JSON.stringify(stats));
    } catch {
      // Ignore storage quota errors
    }
  }, [stats, uid]);

  const addCorrectAnswers = useCallback((delta: number) => {
    if (!Number.isFinite(delta) || delta <= 0) return;
    setStats((prev) => ({
      ...prev,
      quizCorrectTotal: prev.quizCorrectTotal + Math.floor(delta),
    }));
  }, []);

  const markDayComplete = useCallback(
    (subject: DailySubject, dayNumber: number, score?: number) => {
      const todayKey = toLocalDateKey();
      const mapKey = `${subject}-${dayNumber}`;
      setStats((prev) => {
        const currentList = prev.completedDays[subject];
        const nextList = currentList.includes(dayNumber)
          ? currentList
          : [...currentList, dayNumber].sort((a, b) => a - b);
        const nextActivity = prev.activityDates.includes(todayKey)
          ? prev.activityDates
          : [...prev.activityDates, todayKey].sort();
        const prevBest = prev.bestDayScores[mapKey] ?? 0;
        const nextBest = typeof score === 'number' ? Math.max(prevBest, score) : prevBest;

        return {
          ...prev,
          completedDays: {
            ...prev.completedDays,
            [subject]: nextList,
          },
          completionDates: {
            ...prev.completionDates,
            [mapKey]: prev.completionDates[mapKey] ?? todayKey,
          },
          bestDayScores:
            typeof score === 'number'
              ? {
                  ...prev.bestDayScores,
                  [mapKey]: nextBest,
                }
              : prev.bestDayScores,
          activityDates: nextActivity,
        };
      });
    },
    []
  );

  const unmarkDayComplete = useCallback((subject: DailySubject, dayNumber: number) => {
    setStats((prev) => ({
      ...prev,
      completedDays: {
        ...prev.completedDays,
        [subject]: prev.completedDays[subject].filter((d) => d !== dayNumber),
      },
    }));
  }, []);

  const currentStreak = useMemo(() => {
    const activeSet = new Set(stats.activityDates);
    let streak = 0;
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);

    // If today isn't completed yet, allow streak to continue from yesterday
    if (!activeSet.has(toLocalDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }

    while (activeSet.has(toLocalDateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }, [stats.activityDates]);

  const currentWeekDays = useMemo<WeekStreakDay[]>(() => {
    const activeSet = new Set(stats.activityDates);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = toLocalDateKey(today);

    // Start week on Monday
    const dayOfWeek = today.getDay(); // 0=Sun..6=Sat
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);

    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return labels.map((label, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const dateKey = toLocalDateKey(d);
      return {
        dateKey,
        label,
        dayNum: d.getDate(),
        isToday: dateKey === todayKey,
        isActive: activeSet.has(dateKey),
      };
    });
  }, [stats.activityDates]);

  const weekActiveCount = useMemo(
    () => currentWeekDays.filter((d) => d.isActive).length,
    [currentWeekDays]
  );

  return {
    stats,
    quizCorrectTotal: stats.quizCorrectTotal,
    completedDays: stats.completedDays,
    completionDates: stats.completionDates,
    bestDayScores: stats.bestDayScores,
    currentStreak,
    currentWeekDays,
    weekActiveCount,
    addCorrectAnswers,
    markDayComplete,
    unmarkDayComplete,
  };
}
