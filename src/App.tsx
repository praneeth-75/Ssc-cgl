import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp, BookOpen, Maximize2, Search, SearchX, X } from 'lucide-react';
import { ConfusedWordsVault } from './components/ConfusedWordsVault';
import { DailyLearningSection } from './components/DailyLearningSection';
import {
  ENGLISH_VAULT_COUNTS,
  EnglishVault,
  VaultContentSection,
} from './components/EnglishVault';
import { FormulaCard } from './components/FormulaCard';
import { GRAMMAR_TOTAL_RULES, GrammarVault } from './components/GrammarVault';
import { Header, StudyPrefs } from './components/Header';
import { LoginPage } from './components/LoginPage';
import { MembersModal } from './components/MembersModal';
import { MultiplicationTableCard } from './components/MultiplicationTableCard';
import { PhysicsVault } from './components/PhysicsVault';
import { QuizSection } from './components/QuizSection';
import { ReferenceChartsSection } from './components/ReferenceChartsSection';
import { RootWordsVault } from './components/RootWordsVault';
import { useAuth } from './contexts/AuthContext';
import { useDailyStats } from './hooks/useDailyStats';
import { listAllMembers } from './services/memberService';
import {
  GeometryVisualOverview,
  Mensuration2DVisuals,
  Mensuration3DVisuals,
} from './components/VisualShapesAtlas';
import { TOTAL_WOC_SETS } from './data/english/confusedWordsData';
import { TOTAL_ROOT_FAMILIES } from './data/english/rootWordsData';
import { EnglishVaultSection } from './data/english/types';
import { ENGLISH_SECTIONS } from './data/englishData';
import { FORMULA_BACK_CONTENT } from './data/formulaBackContent';
import { ADVANCE_SECTIONS } from './data/formulasAdvance';
import { SPEED_AND_ARITHMETIC_SECTIONS } from './data/formulasSpeedAndArithmetic';
import { GENERAL_STUDIES_SECTIONS } from './data/generalStudiesData';
import { PHYSICS_CHAPTERS, PHYSICS_TOTAL_PAGES } from './data/physicsData';
import { REASONING_SECTIONS } from './data/reasoningData';
import {
  getCubesSearchText,
  getPercentagesSearchText,
  getSquaresSearchText,
  REFERENCE_CHART_IDS,
} from './data/referenceChartsData';
import { getTableId, getTableSearchText, TABLE_THEMES } from './data/tablesData';
import { CategoryId, FormulaCardData, FormulaSection, SubjectId } from './data/types';

type ActiveSubject = SubjectId | 'daily' | 'quiz';
type QuantSubTab = CategoryId | 'charts';

const THEME_STORAGE_KEY = 'ssc-cgl-maths-theme';

const QUANT_SECTIONS: FormulaSection[] = [
  ...SPEED_AND_ARITHMETIC_SECTIONS,
  ...ADVANCE_SECTIONS,
];

const ALL_TABLE_IDS = TABLE_THEMES.map((t) => getTableId(t.num));
const QUANT_CARD_IDS = QUANT_SECTIONS.flatMap((s) => s.cards.map((c) => c.id));
const ENGLISH_CARD_IDS = ENGLISH_SECTIONS.flatMap((s) => s.cards.map((c) => c.id));
const REASONING_CARD_IDS = REASONING_SECTIONS.flatMap((s) => s.cards.map((c) => c.id));
const GS_CARD_IDS = GENERAL_STUDIES_SECTIONS.flatMap((s) => s.cards.map((c) => c.id));

const ALL_ITEM_IDS = [
  ...ALL_TABLE_IDS,
  ...REFERENCE_CHART_IDS,
  ...QUANT_CARD_IDS,
  ...ENGLISH_CARD_IDS,
  ...REASONING_CARD_IDS,
  ...GS_CARD_IDS,
];
const VALID_ITEM_ID_SET = new Set(ALL_ITEM_IDS);
const TOTAL_ITEMS = ALL_ITEM_IDS.length;

const PRIMARY_SUBJECTS: { id: ActiveSubject; label: string }[] = [
  { id: 'quant', label: 'Quantitative Aptitude' },
  { id: 'english', label: 'English' },
  { id: 'reasoning', label: 'Reasoning' },
  { id: 'gs', label: 'General Studies' },
  { id: 'daily', label: 'Daily Learning' },
  { id: 'quiz', label: 'Practice Quiz' },
];

const QUANT_TABS: { id: QuantSubTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tables', label: 'Tables (1-20)' },
  { id: 'charts', label: 'Squares, Cubes & %' },
  { id: 'speed', label: 'Speed Basics' },
  { id: 'arithmetic', label: 'Arithmetic' },
  { id: 'advance', label: 'Advance Maths' },
];

const ADVANCE_SUB_TOPICS = [
  { id: 'all', label: 'All Advance' },
  { id: 'trigonometry', label: 'Trigonometry' },
  { id: 'algebra-identities', label: 'Algebra Identities' },
  { id: 'mensuration-2d', label: 'Mensuration 2D' },
  { id: 'mensuration-3d', label: 'Mensuration 3D' },
  { id: 'geometry', label: 'Geometry' },
  { id: 'coordinate-stats-probability', label: 'Coord, Stats & Prob.' },
];

const ENGLISH_SUB_TOPICS: { id: EnglishVaultSection; label: string; count?: number }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'ows', label: 'OWS', count: ENGLISH_VAULT_COUNTS.ows },
  { id: 'idioms', label: 'Idioms', count: ENGLISH_VAULT_COUNTS.idioms },
  { id: 'phrasal-verbs', label: 'Phrasal Verbs', count: ENGLISH_VAULT_COUNTS['phrasal-verbs'] },
  { id: 'fixed-prepositions', label: 'Fixed Prepositions', count: ENGLISH_VAULT_COUNTS['fixed-prepositions'] },
  { id: 'root-words', label: 'Root Words', count: TOTAL_ROOT_FAMILIES },
  { id: 'confused-words', label: 'Confused Words', count: TOTAL_WOC_SETS },
  { id: 'synonyms', label: 'Synonyms', count: ENGLISH_VAULT_COUNTS.synonyms },
  { id: 'antonyms', label: 'Antonyms', count: ENGLISH_VAULT_COUNTS.antonyms },
  { id: 'spellings', label: 'Spellings', count: ENGLISH_VAULT_COUNTS.spellings },
  { id: 'homonyms', label: 'Homonyms', count: ENGLISH_VAULT_COUNTS.homonyms },
  { id: 'grammar', label: 'Grammar', count: GRAMMAR_TOTAL_RULES },
  { id: 'reading', label: 'Reading & Tricks' },
];

const REASONING_SUB_TOPICS = [
  { id: 'all', label: 'All Reasoning' },
  { id: 'reasoning-verbal-logic', label: 'Verbal Logic' },
  { id: 'reasoning-analytical-math', label: 'Analytical & Math' },
];

const GS_SUB_TOPICS: { id: string; label: string; count?: number }[] = [
  { id: 'all', label: 'All General Studies' },
  { id: 'gs-physics', label: 'Physics', count: PHYSICS_CHAPTERS.length },
  { id: 'gs-polity', label: 'Polity' },
  { id: 'gs-history', label: 'History' },
  { id: 'gs-geography', label: 'Geography' },
  { id: 'gs-science', label: 'General Science' },
  { id: 'gs-economy-static', label: 'Economy & Static GK' },
];

function buildCardSearchText(card: FormulaCardData, sectionTitle: string): string {
  const parts: string[] = [
    sectionTitle,
    card.title,
    card.level,
    ...(card.tags ?? []),
    card.tip ?? '',
  ];
  if (card.formulas) {
    for (const f of card.formulas) {
      parts.push(f.label, f.formula, f.note ?? '');
    }
  }
  if (card.miniTable) {
    parts.push(...card.miniTable.headers);
    for (const row of card.miniTable.rows) {
      parts.push(...row);
    }
  }
  const back = card.back ?? FORMULA_BACK_CONTENT[card.id];
  if (back) {
    parts.push(
      back.example.problem,
      back.example.answer,
      ...back.example.steps,
      ...back.shortcuts
    );
  }
  return parts.join(' ').toLowerCase();
}

function indexSections(sections: FormulaSection[]) {
  return sections.map((section) => ({
    section,
    cards: section.cards.map((card) => ({
      card,
      text: buildCardSearchText(card, section.title),
    })),
  }));
}

export default function App() {
  const {
    authReady,
    user,
    profile,
    isAdmin,
    progressDecks,
    syncStatus,
    signOutUser,
    updateDeckProgress,
  } = useAuth();

  const {
    quizCorrectTotal,
    completedDays,
    bestDayScores,
    currentStreak,
    currentWeekDays,
    weekActiveCount,
    addCorrectAnswers,
    markDayComplete,
    unmarkDayComplete,
  } = useDailyStats(user?.uid);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [membersModalOpen, setMembersModalOpen] = useState(false);
  const [pendingMembersCount, setPendingMembersCount] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [studyPrefs, setStudyPrefs] = useState<StudyPrefs>(() => {
    const defaults: StudyPrefs = {
      columns: 2,
      density: 'comfortable',
      reduceMotion: false,
      focusMode: false,
    };
    try {
      const raw = localStorage.getItem('praneeth-sheet-prefs-v1');
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<StudyPrefs>;
      return {
        columns: parsed.columns === 1 || parsed.columns === 2 || parsed.columns === 3 ? parsed.columns : 2,
        density: parsed.density === 'compact' ? 'compact' : 'comfortable',
        reduceMotion: Boolean(parsed.reduceMotion),
        focusMode: Boolean(parsed.focusMode),
      };
    } catch {
      return defaults;
    }
  });

  const masteredIds = useMemo(
    () => new Set(progressDecks.main.filter((id) => VALID_ITEM_ID_SET.has(id))),
    [progressDecks.main]
  );

  const [activeSubject, setActiveSubject] = useState<ActiveSubject>('quant');
  const [quantTab, setQuantTab] = useState<QuantSubTab>('all');
  const [advanceSubFilter, setAdvanceSubFilter] = useState<string>('all');
  const [englishSubFilter, setEnglishSubFilter] = useState<EnglishVaultSection>('overview');
  const [reasoningSubFilter, setReasoningSubFilter] = useState<string>('all');
  const [gsSubFilter, setGsSubFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persist dark/light theme
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Persist flexible study preferences & sync html.reduce-motion
  useEffect(() => {
    const root = document.documentElement;
    if (studyPrefs.reduceMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    try {
      localStorage.setItem('praneeth-sheet-prefs-v1', JSON.stringify(studyPrefs));
    } catch {
      // Ignore storage errors
    }
  }, [studyPrefs]);

  // Track scroll position for Back to Top button
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // One-time check of pending approvals badge for admins on session start
  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setPendingMembersCount(0);
      return;
    }
    let cancelled = false;
    void listAllMembers()
      .then((list) => {
        if (!cancelled) {
          setPendingMembersCount(list.filter((m) => m.status === 'pending').length);
        }
      })
      .catch(() => {
        // Non-fatal badge lookup
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, isAdmin, user]);

  const handleToggleTheme = useCallback(() => setIsDark((prev) => !prev), []);

  const handleToggleMastered = useCallback(
    (id: string) => {
      const next = new Set(masteredIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      updateDeckProgress('main', Array.from(next));
    },
    [masteredIds, updateDeckProgress]
  );

  const handleResetProgress = useCallback(
    () => updateDeckProgress('main', []),
    [updateDeckProgress]
  );
  const handlePrint = useCallback(() => window.print(), []);

  // Precompute search indexes once
  const tableSearchIndex = useMemo(
    () =>
      TABLE_THEMES.map((theme) => ({
        theme,
        text: getTableSearchText(theme.num),
      })),
    []
  );
  const quantIndex = useMemo(() => indexSections(QUANT_SECTIONS), []);
  const englishIndex = useMemo(() => indexSections(ENGLISH_SECTIONS), []);
  const reasoningIndex = useMemo(() => indexSections(REASONING_SECTIONS), []);
  const gsIndex = useMemo(() => indexSections(GENERAL_STUDIES_SECTIONS), []);

  const squaresSearchText = useMemo(() => getSquaresSearchText(), []);
  const cubesSearchText = useMemo(() => getCubesSearchText(), []);
  const percentagesSearchText = useMemo(() => getPercentagesSearchText(), []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Quantitative Aptitude Charts visibility
  const canShowCharts =
    activeSubject === 'quant' &&
    (quantTab === 'all' || quantTab === 'charts' || quantTab === 'speed');
  const showSquaresChart =
    canShowCharts && (!normalizedQuery || squaresSearchText.includes(normalizedQuery));
  const showCubesChart =
    canShowCharts && (!normalizedQuery || cubesSearchText.includes(normalizedQuery));
  const showPercentagesChart =
    canShowCharts &&
    (!normalizedQuery || percentagesSearchText.includes(normalizedQuery));
  const visibleChartCount =
    (showSquaresChart ? 1 : 0) +
    (showCubesChart ? 1 : 0) +
    (showPercentagesChart ? 1 : 0);

  // Quantitative Aptitude Tables visibility
  const visibleTables = useMemo(() => {
    if (activeSubject !== 'quant') return [];
    if (quantTab !== 'all' && quantTab !== 'tables') return [];
    if (!normalizedQuery) return TABLE_THEMES;
    return tableSearchIndex
      .filter((entry) => entry.text.includes(normalizedQuery))
      .map((entry) => entry.theme);
  }, [activeSubject, quantTab, normalizedQuery, tableSearchIndex]);

  // Active section list filtered by subject, sub-topic, and live search
  const visibleSections = useMemo(() => {
    if (activeSubject === 'quiz' || activeSubject === 'daily') return [];

    let sourceIndex = quantIndex;
    if (activeSubject === 'english') sourceIndex = englishIndex;
    if (activeSubject === 'reasoning') sourceIndex = reasoningIndex;
    if (activeSubject === 'gs') sourceIndex = gsIndex;

    if (
      activeSubject === 'quant' &&
      (quantTab === 'tables' || quantTab === 'charts')
    ) {
      return [];
    }

    if (
      activeSubject === 'english' &&
      englishSubFilter !== 'reading'
    ) {
      return [];
    }

    if (activeSubject === 'gs' && gsSubFilter === 'gs-physics') {
      return [];
    }

    return sourceIndex
      .filter(({ section }) => {
        if (activeSubject === 'quant') {
          if (quantTab !== 'all' && section.category !== quantTab) return false;
          if (quantTab === 'advance' && advanceSubFilter !== 'all') {
            return section.id === advanceSubFilter;
          }
          return true;
        }
        if (activeSubject === 'english') {
          if (englishSubFilter === 'reading') {
            return section.id === 'english-reading-tricks';
          }
          return false;
        }
        if (activeSubject === 'reasoning' && reasoningSubFilter !== 'all') {
          return section.id === reasoningSubFilter;
        }
        if (activeSubject === 'gs' && gsSubFilter !== 'all') {
          return section.id === gsSubFilter;
        }
        return true;
      })
      .map(({ section, cards }) => {
        if (!normalizedQuery) return section;
        const matchedCards = cards
          .filter((entry) => entry.text.includes(normalizedQuery))
          .map((entry) => entry.card);
        return { ...section, cards: matchedCards };
      })
      .filter((section) => section.cards.length > 0);
  }, [
    activeSubject,
    quantTab,
    advanceSubFilter,
    englishSubFilter,
    reasoningSubFilter,
    gsSubFilter,
    normalizedQuery,
    quantIndex,
    englishIndex,
    reasoningIndex,
    gsIndex,
  ]);

  const masteredCount = masteredIds.size;
  const masteryPct =
    TOTAL_ITEMS > 0 ? Math.round((masteredCount / TOTAL_ITEMS) * 100) : 0;

  const tablesMasteredCount = useMemo(
    () => ALL_TABLE_IDS.filter((id) => masteredIds.has(id)).length,
    [masteredIds]
  );

  const isEnglishVaultView =
    activeSubject === 'english' &&
    englishSubFilter !== 'grammar' &&
    englishSubFilter !== 'root-words' &&
    englishSubFilter !== 'confused-words' &&
    englishSubFilter !== 'reading';

  const isRootWordsView =
    activeSubject === 'english' && englishSubFilter === 'root-words';

  const isConfusedWordsView =
    activeSubject === 'english' && englishSubFilter === 'confused-words';

  const isGrammarVaultView =
    activeSubject === 'english' && englishSubFilter === 'grammar';

  const isPhysicsVaultView =
    activeSubject === 'gs' && gsSubFilter === 'gs-physics';

  const hasMatches =
    activeSubject === 'quiz' ||
    activeSubject === 'daily' ||
    isEnglishVaultView ||
    isRootWordsView ||
    isConfusedWordsView ||
    isGrammarVaultView ||
    isPhysicsVaultView ||
    visibleChartCount > 0 ||
    visibleTables.length > 0 ||
    visibleSections.length > 0;

  const totalVisibleCount =
    visibleChartCount +
    visibleTables.length +
    visibleSections.reduce((sum, s) => sum + s.cards.length, 0);

  const searchPlaceholder =
    activeSubject === 'english'
      ? isGrammarVaultView
        ? 'Search grammar: nouns, pronouns, verbs, tenses, question tags, roots...'
        : isRootWordsView
          ? 'Search root words: SPECT, CRED, CIDE, AM, PHIL, meanings...'
          : isConfusedWordsView
            ? 'Search confused pairs: jealous, affect, eminent, stationary...'
            : 'Search OWS, idioms, phrasal verbs, prepositions, spellings, homonyms...'
      : activeSubject === 'reasoning'
        ? 'Search Reasoning: EJOTY, clock, calendar, dice, syllogism...'
        : activeSubject === 'gs'
          ? isPhysicsVaultView
            ? 'Search Physics: Motion, Newton, Kepler, Snell, Ohm, myopia, solenoid...'
            : 'Search GS: Articles, history, rivers, vitamins, RBI, dances...'
          : 'Search formulas, squares (37²), cubes (27³), % (5/8), or tables...';

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600 dark:bg-slate-950 dark:text-slate-300">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700 dark:border-slate-700 dark:border-t-blue-400" />
          <p className="text-xs font-medium">Loading Praneeth&apos;s Web Sheet...</p>
        </div>
      </div>
    );
  }

  const canAccessSheet = Boolean(
    user && profile && (isAdmin || profile.status === 'active')
  );

  if (!canAccessSheet) {
    return <LoginPage isDark={isDark} onToggleTheme={handleToggleTheme} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Top Header */}
      <Header
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onPrint={handlePrint}
        onResetProgress={handleResetProgress}
        masteredCount={masteredCount}
        totalCount={TOTAL_ITEMS}
        memberName={profile?.displayName || user?.displayName || user?.email || 'Member'}
        memberPhotoURL={profile?.photoURL || user?.photoURL || ''}
        isAdmin={isAdmin}
        pendingMembersCount={pendingMembersCount}
        syncStatus={syncStatus}
        onOpenMembers={() => setMembersModalOpen(true)}
        onSignOut={() => void signOutUser()}
        studyPrefs={studyPrefs}
        onChangeStudyPrefs={setStudyPrefs}
        quizScore={quizCorrectTotal}
      />

      {/* Print-Only Sheet Header */}
      <div className="print-only mb-4 border-b-2 border-slate-900 pb-2">
        <h1 className="text-xl font-extrabold text-slate-900">
          Praneeth&apos;s Web Sheet
        </h1>
        <p className="text-xs text-slate-600">
          {activeSubject === 'quant'
            ? 'Quantitative Aptitude'
            : activeSubject === 'english'
              ? 'English Language'
              : activeSubject === 'reasoning'
                ? 'General Intelligence & Reasoning'
                : 'General Studies'}
          {' · '}Mastered: {masteredCount}/{TOTAL_ITEMS} ({masteryPct}%)
        </p>
      </div>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        {/* Focus Mode Compact Bar */}
        {studyPrefs.focusMode ? (
          <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-1.5">
              {PRIMARY_SUBJECTS.map((subj) => (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setActiveSubject(subj.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeSubject === subj.id
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {subj.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStudyPrefs((p) => ({ ...p, focusMode: false }))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              Show Controls
            </button>
          </div>
        ) : (
        /* Controls Panel: Subject Header Bar, Search, Mastery Bar & Sub-Tabs */
        <section className="no-print animate-page-in mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          {/* Row 1: Primary Subject Headers */}
          <div
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-slate-100 pb-3.5 dark:border-slate-800/80"
            role="tablist"
            aria-label="Select SSC CGL subject"
          >
            {PRIMARY_SUBJECTS.map((subj) => {
              const isActive = activeSubject === subj.id;
              const isQuiz = subj.id === 'quiz';
              const isDaily = subj.id === 'daily';
              return (
                <button
                  key={subj.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSubject(subj.id)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors sm:text-[13px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? isQuiz
                        ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-600'
                        : isDaily
                          ? 'bg-amber-600 text-white shadow-sm dark:bg-amber-500'
                          : 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                      : isDaily
                        ? 'ml-auto border border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-950/35 dark:text-amber-300 dark:hover:bg-amber-950/60'
                        : isQuiz
                          ? 'border border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/35 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70'
                          : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white'
                  }`}
                >
                  {subj.label}
                </button>
              );
            })}
          </div>

          {/* Row 2: Search + Mastery Progress */}
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-lg">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if ((activeSubject === 'quiz' || activeSubject === 'daily') && e.target.value.trim()) {
                    setActiveSubject('quant');
                  }
                }}
                placeholder={searchPlaceholder}
                aria-label="Search current subject cards and tables"
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/80 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-col gap-1.5 lg:w-72 xl:w-80">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {masteryPct >= 90
                    ? 'Exam Ready'
                    : masteryPct >= 50
                      ? 'Halfway There'
                      : masteryPct >= 15
                        ? 'Building Momentum'
                        : 'Overall Mastery'}
                </span>
                <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {masteredCount} / {TOTAL_ITEMS} mastered ({masteryPct}%)
                </span>
              </div>
              <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                role="progressbar"
                aria-valuenow={masteryPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${masteredCount} of ${TOTAL_ITEMS} items mastered`}
              >
                <div
                  className="progress-sheen h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 dark:from-emerald-500 dark:to-teal-400"
                  style={{ width: `${masteryPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Row 3: Subject-Specific Sub-Tabs */}
          {activeSubject === 'quant' && (
            <>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                <div
                  className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
                  role="tablist"
                  aria-label="Quantitative Aptitude sections"
                >
                  {QUANT_TABS.map((tab) => {
                    const isActive = quantTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setQuantTab(tab.id);
                          if (tab.id !== 'advance') setAdvanceSubFilter('all');
                        }}
                        className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isActive
                            ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden text-xs font-medium text-slate-500 tabular-nums md:inline whitespace-nowrap shrink-0 dark:text-slate-400">
                  Showing {totalVisibleCount} item{totalVisibleCount === 1 ? '' : 's'}
                </span>
              </div>

              {quantTab === 'advance' && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800/80">
                  <span className="mr-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Sub-topics:
                  </span>
                  {ADVANCE_SUB_TOPICS.map((sub) => {
                    const subActive = advanceSubFilter === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setAdvanceSubFilter(sub.id)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          subActive
                            ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeSubject === 'english' && (
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
              <div
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
                role="tablist"
                aria-label="English sections"
              >
                {ENGLISH_SUB_TOPICS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={englishSubFilter === sub.id}
                    onClick={() => setEnglishSubFilter(sub.id)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      englishSubFilter === sub.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {sub.label}
                    {sub.count !== undefined && (
                      <span
                        className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                          englishSubFilter === sub.id
                            ? 'text-slate-300 dark:text-slate-600'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {sub.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <span className="hidden text-xs font-medium text-slate-500 tabular-nums md:inline whitespace-nowrap shrink-0 dark:text-slate-400">
                {isGrammarVaultView
                  ? `${GRAMMAR_TOTAL_RULES} grammar rules`
                  : isRootWordsView
                    ? `${TOTAL_ROOT_FAMILIES} root families`
                    : isConfusedWordsView
                      ? `${TOTAL_WOC_SETS} contrast sets`
                      : isEnglishVaultView
                        ? englishSubFilter === 'overview'
                          ? `${ENGLISH_VAULT_COUNTS.total} unique entries`
                          : `${ENGLISH_VAULT_COUNTS[englishSubFilter as Exclude<VaultContentSection, 'overview'>]} unique`
                        : `Showing ${totalVisibleCount} card${totalVisibleCount === 1 ? '' : 's'}`}
              </span>
            </div>
          )}

          {activeSubject === 'reasoning' && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                {REASONING_SUB_TOPICS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setReasoningSubFilter(sub.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      reasoningSubFilter === sub.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
              <span className="hidden text-xs font-medium text-slate-500 tabular-nums md:inline dark:text-slate-400">
                Showing {totalVisibleCount} card{totalVisibleCount === 1 ? '' : 's'}
              </span>
            </div>
          )}

          {activeSubject === 'gs' && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                {GS_SUB_TOPICS.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setGsSubFilter(sub.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      gsSubFilter === sub.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200'
                    }`}
                  >
                    {sub.label}
                    {sub.count !== undefined && (
                      <span
                        className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                          gsSubFilter === sub.id
                            ? 'text-slate-300 dark:text-slate-600'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {sub.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <span className="hidden text-xs font-medium text-slate-500 tabular-nums md:inline dark:text-slate-400">
                {isPhysicsVaultView
                  ? `${PHYSICS_CHAPTERS.length} chapters · ${PHYSICS_TOTAL_PAGES} pages`
                  : `Showing ${totalVisibleCount} card${totalVisibleCount === 1 ? '' : 's'}`}
              </span>
            </div>
          )}
        </section>
        )}

        {/* Quick Section Jump Strip (Quant All / Advance views) */}
        {activeSubject === 'quant' &&
          quantTab !== 'tables' &&
          (visibleSections.length > 0 || visibleChartCount > 1) && (
            <nav
              aria-label="Jump to Quantitative Aptitude section"
              className="no-print no-scrollbar mb-6 flex items-center gap-4 overflow-x-auto border-b border-slate-200 pb-2.5 text-xs dark:border-slate-800"
            >
              {showSquaresChart && (
                <a
                  href="#squares-1-40"
                  className="font-medium text-slate-600 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Squares (1–40)
                </a>
              )}
              {showCubesChart && (
                <a
                  href="#cubes-1-30"
                  className="font-medium text-slate-600 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Cubes (1–30)
                </a>
              )}
              {showPercentagesChart && (
                <a
                  href="#percentages-chart"
                  className="font-medium text-slate-600 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Percentages Chart
                </a>
              )}
              {visibleSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="font-medium text-slate-600 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  {section.number}. {section.title}
                </a>
              ))}
              {visibleTables.length > 0 && (
                <a
                  href="#tables-1-20"
                  className="font-medium text-slate-600 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Tables (1–20)
                </a>
              )}
            </nav>
          )}

        {/* Daily Learning Calendar & 20-Q Jumbled Quiz */}
        {activeSubject === 'daily' && (
          <DailyLearningSection
            completedDays={completedDays}
            bestDayScores={bestDayScores}
            currentStreak={currentStreak}
            currentWeekDays={currentWeekDays}
            weekActiveCount={weekActiveCount}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
            onAddCorrectAnswers={addCorrectAnswers}
            onMarkDayComplete={markDayComplete}
            onUnmarkDayComplete={unmarkDayComplete}
            density={studyPrefs.density}
          />
        )}

        {/* Practice Quiz Mode */}
        {activeSubject === 'quiz' && (
          <QuizSection onCorrectAnswer={() => addCorrectAnswers(1)} />
        )}

        {/* Empty State */}
        {activeSubject !== 'quiz' && activeSubject !== 'daily' && !hasMatches && (
          <div className="no-print flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <SearchX
              className="mb-3 h-10 w-10 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              No matching cards found in this subject
            </h2>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Nothing matched &ldquo;{searchQuery.trim()}&rdquo;. Clear the search or switch to another subject tab above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setQuantTab('all');
                setAdvanceSubFilter('all');
                setEnglishSubFilter('overview');
                setReasoningSubFilter('all');
                setGsSubFilter('all');
              }}
              className="mt-5 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Clear search &amp; reset filters
            </button>
          </div>
        )}

        {/* English Vocabulary Vault */}
        {isEnglishVaultView && (
          <EnglishVault
            section={englishSubFilter as VaultContentSection}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onNavigateSection={(target) => {
              setEnglishSubFilter(target);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* English Root Words Vault */}
        {isRootWordsView && (
          <RootWordsVault
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onNavigateOverview={() => {
              setEnglishSubFilter('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* English Words Often Confused Vault */}
        {isConfusedWordsView && (
          <ConfusedWordsVault
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onNavigateOverview={() => {
              setEnglishSubFilter('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* English Grammar Vault */}
        {isGrammarVaultView && (
          <GrammarVault
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
          />
        )}

        {/* General Studies: Physics Class Notes Vault (8 Chapters + Diagrams) */}
        {isPhysicsVaultView && (
          <PhysicsVault
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
          />
        )}

        {/* Quantitative Aptitude: Squares (1–40), Cubes (1–30) & Percentage Chart */}
        {activeSubject === 'quant' && visibleChartCount > 0 && (
          <div className={visibleSections.length > 0 || visibleTables.length > 0 ? 'mb-12' : ''}>
            <ReferenceChartsSection
              masteredIds={masteredIds}
              onToggleMastered={handleToggleMastered}
              searchQuery={searchQuery}
              showSquares={showSquaresChart}
              showCubes={showCubesChart}
              showPercentages={showPercentagesChart}
            />
          </div>
        )}

        {/* Active Subject Sections (Quant / English / Reasoning / GS) */}
        {activeSubject !== 'quiz' && activeSubject !== 'daily' && visibleSections.length > 0 && (
          <div className="space-y-10">
            {visibleSections.map((section) => {
              const sectionMastered = section.cards.filter((c) =>
                masteredIds.has(c.id)
              ).length;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="print-section scroll-mt-24"
                >
                  <div className="print-section-heading mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                        <span className="mr-2 font-mono text-sm font-semibold text-blue-700 dark:text-blue-400">
                          {section.number}.
                        </span>
                        {section.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                        {section.subtitle}
                      </p>
                    </div>
                    <span className="no-print font-mono text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                      {sectionMastered} / {section.cards.length} mastered
                    </span>
                  </div>

                  {/* Illustrated 2D & Shaded 3D Visual Shape Diagrams */}
                  {activeSubject === 'quant' && section.id === 'geometry' && (
                    <GeometryVisualOverview searchQuery={searchQuery} />
                  )}
                  {activeSubject === 'quant' && section.id === 'mensuration-2d' && (
                    <Mensuration2DVisuals searchQuery={searchQuery} />
                  )}
                  {activeSubject === 'quant' && section.id === 'mensuration-3d' && (
                    <Mensuration3DVisuals searchQuery={searchQuery} />
                  )}

                  <div
                    className={`print-formula-grid grid grid-cols-1 ${
                      studyPrefs.density === 'compact' ? 'gap-2.5 sm:gap-3' : 'gap-4 lg:gap-5'
                    } ${
                      studyPrefs.columns === 1
                        ? 'grid-cols-1'
                        : studyPrefs.columns === 3
                          ? 'md:grid-cols-2 xl:grid-cols-3'
                          : 'md:grid-cols-2'
                    }`}
                  >
                    {section.cards.map((card, cardIdx) => (
                      <div
                        key={card.id}
                        className={`animate-page-in ${
                          cardIdx < 6 ? `stagger-${cardIdx + 1}` : ''
                        }`}
                      >
                        <FormulaCard
                          card={card}
                          isMastered={masteredIds.has(card.id)}
                          onToggleMastered={handleToggleMastered}
                          compact={studyPrefs.density === 'compact'}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Quantitative Aptitude: Multiplication Tables (1–20) */}
        {activeSubject === 'quant' && visibleTables.length > 0 && (
          <section
            id="tables-1-20"
            className={`print-section scroll-mt-24 ${
              visibleSections.length > 0 || visibleChartCount > 0 ? 'mt-12' : ''
            }`}
          >
            <div className="print-section-heading mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                  <span className="mr-2 font-mono text-sm font-semibold text-blue-700 dark:text-blue-400">
                    13.
                  </span>
                  Multiplication Tables (1 to 20)
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                  Complete vertical chart from ×1 through ×20 · Click any table card to mark mastered
                </p>
              </div>
              <span className="no-print font-mono text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {tablesMasteredCount} / 20 mastered
              </span>
            </div>

            <div className="print-tables-grid grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visibleTables.map((theme) => (
                <MultiplicationTableCard
                  key={theme.num}
                  theme={theme}
                  isMastered={masteredIds.has(getTableId(theme.num))}
                  onToggleMastered={handleToggleMastered}
                  searchQuery={searchQuery}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print mt-12 border-t border-slate-200 bg-white py-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Praneeth&apos;s Web Sheet · Progress synced privately to {user?.email}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveSubject('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            Jump to Practice Quiz →
          </button>
        </div>
      </footer>

      {isAdmin && (
        <MembersModal
          isOpen={membersModalOpen}
          onClose={() => setMembersModalOpen(false)}
          onPendingCountChange={setPendingMembersCount}
        />
      )}

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          title="Back to top"
          className="no-print animate-modal-pop fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur-xs transition-colors hover:border-blue-400 hover:bg-blue-700 hover:text-white dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200 dark:hover:bg-blue-600"
        >
          <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
