import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, SearchX, X } from 'lucide-react';
import { FormulaCard } from './components/FormulaCard';
import { Header } from './components/Header';
import { MultiplicationTableCard } from './components/MultiplicationTableCard';
import { QuizSection } from './components/QuizSection';
import { ReferenceChartsSection } from './components/ReferenceChartsSection';
import {
  GeometryVisualOverview,
  Mensuration2DVisuals,
  Mensuration3DVisuals,
} from './components/VisualShapesAtlas';
import { FORMULA_BACK_CONTENT } from './data/formulaBackContent';
import { ADVANCE_SECTIONS } from './data/formulasAdvance';
import { SPEED_AND_ARITHMETIC_SECTIONS } from './data/formulasSpeedAndArithmetic';
import {
  getCubesSearchText,
  getPercentagesSearchText,
  getSquaresSearchText,
  REFERENCE_CHART_IDS,
} from './data/referenceChartsData';
import { getTableId, getTableSearchText, TABLE_THEMES } from './data/tablesData';
import { CategoryId, FormulaCardData, FormulaSection } from './data/types';

type ActiveTab = CategoryId | 'charts' | 'quiz';

const THEME_STORAGE_KEY = 'ssc-cgl-maths-theme';
const PROGRESS_STORAGE_KEY = 'ssc-cgl-maths-mastered-v1';

const ALL_FORMULA_SECTIONS: FormulaSection[] = [
  ...SPEED_AND_ARITHMETIC_SECTIONS,
  ...ADVANCE_SECTIONS,
];

const ALL_TABLE_IDS = TABLE_THEMES.map((t) => getTableId(t.num));
const ALL_FORMULA_CARD_IDS = ALL_FORMULA_SECTIONS.flatMap((s) =>
  s.cards.map((c) => c.id)
);
const ALL_ITEM_IDS = [...ALL_TABLE_IDS, ...REFERENCE_CHART_IDS, ...ALL_FORMULA_CARD_IDS];
const TOTAL_ITEMS = ALL_ITEM_IDS.length;

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tables', label: 'Tables (1-20)' },
  { id: 'charts', label: 'Squares, Cubes & %' },
  { id: 'speed', label: 'Speed Basics' },
  { id: 'arithmetic', label: 'Arithmetic' },
  { id: 'advance', label: 'Advance Maths' },
  { id: 'quiz', label: 'Practice Quiz' },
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
  const back = FORMULA_BACK_CONTENT[card.id];
  if (back) {
    parts.push(back.example.problem, back.example.answer, ...back.example.steps, ...back.shortcuts);
  }
  return parts.join(' ').toLowerCase();
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return new Set<string>();
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const validSet = new Set(ALL_ITEM_IDS);
        return new Set(
          parsed.filter(
            (id): id is string => typeof id === 'string' && validSet.has(id)
          )
        );
      }
    } catch {
      // Ignore corrupt storage
    }
    return new Set<string>();
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('all');
  const [advanceSubFilter, setAdvanceSubFilter] = useState<string>('all');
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

  // Persist mastered progress
  useEffect(() => {
    try {
      localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(Array.from(masteredIds))
      );
    } catch {
      // Ignore storage errors
    }
  }, [masteredIds]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleToggleMastered = useCallback((id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setMasteredIds(new Set());
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  // Precompute search indexes once
  const tableSearchIndex = useMemo(() => {
    return TABLE_THEMES.map((theme) => ({
      theme,
      text: getTableSearchText(theme.num),
    }));
  }, []);

  const sectionSearchIndex = useMemo(() => {
    return ALL_FORMULA_SECTIONS.map((section) => ({
      section,
      cards: section.cards.map((card) => ({
        card,
        text: buildCardSearchText(card, section.title),
      })),
    }));
  }, []);

  const squaresSearchText = useMemo(() => getSquaresSearchText(), []);
  const cubesSearchText = useMemo(() => getCubesSearchText(), []);
  const percentagesSearchText = useMemo(() => getPercentagesSearchText(), []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Filtered reference charts (Squares 1-40, Cubes 1-30, Percentages 52)
  const canShowCharts =
    activeTab === 'all' || activeTab === 'charts' || activeTab === 'speed';
  const showSquaresChart =
    canShowCharts && (!normalizedQuery || squaresSearchText.includes(normalizedQuery));
  const showCubesChart =
    canShowCharts && (!normalizedQuery || cubesSearchText.includes(normalizedQuery));
  const showPercentagesChart =
    canShowCharts && (!normalizedQuery || percentagesSearchText.includes(normalizedQuery));
  const visibleChartCount =
    (showSquaresChart ? 1 : 0) +
    (showCubesChart ? 1 : 0) +
    (showPercentagesChart ? 1 : 0);

  // Filtered multiplication tables
  const visibleTables = useMemo(() => {
    if (activeTab !== 'all' && activeTab !== 'tables') return [];
    if (!normalizedQuery) return TABLE_THEMES;
    return tableSearchIndex
      .filter((entry) => entry.text.includes(normalizedQuery))
      .map((entry) => entry.theme);
  }, [activeTab, normalizedQuery, tableSearchIndex]);

  // Filtered formula sections
  const visibleSections = useMemo(() => {
    if (activeTab === 'tables' || activeTab === 'charts' || activeTab === 'quiz') {
      return [];
    }
    return sectionSearchIndex
      .filter(({ section }) => {
        if (activeTab === 'all') return true;
        if (section.category !== activeTab) return false;
        if (activeTab === 'advance' && advanceSubFilter !== 'all') {
          return section.id === advanceSubFilter;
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
  }, [activeTab, advanceSubFilter, normalizedQuery, sectionSearchIndex]);

  const masteredCount = masteredIds.size;
  const masteryPct =
    TOTAL_ITEMS > 0 ? Math.round((masteredCount / TOTAL_ITEMS) * 100) : 0;

  const tablesMasteredCount = useMemo(
    () => ALL_TABLE_IDS.filter((id) => masteredIds.has(id)).length,
    [masteredIds]
  );

  const hasMatches =
    activeTab === 'quiz' ||
    visibleChartCount > 0 ||
    visibleTables.length > 0 ||
    visibleSections.length > 0;

  const totalVisibleCount =
    visibleChartCount +
    visibleTables.length +
    visibleSections.reduce((sum, s) => sum + s.cards.length, 0);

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
      />

      {/* Print-Only Sheet Header */}
      <div className="print-only mb-4 border-b-2 border-slate-900 pb-2">
        <h1 className="text-xl font-extrabold text-slate-900">
          SSC CGL Maths Formula Sheet
        </h1>
        <p className="text-xs text-slate-600">
          Quantitative Aptitude · Basics to Tier-2 · Multiplication Tables 1–20
          {' · '}Mastered: {masteredCount}/{TOTAL_ITEMS} ({masteryPct}%)
        </p>
      </div>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        {/* Controls Panel: Search, Tabs, Mastery Bar */}
        <section className="no-print mb-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          {/* Top Row: Search + Mastery Progress */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab === 'quiz' && e.target.value.trim()) {
                    setActiveTab('all');
                  }
                }}
                placeholder="Search formulas, squares (37²), cubes (27³), % (5/8), or tables..."
                aria-label="Search formulas and multiplication tables"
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

            {/* Mastery Progress Bar */}
            <div className="flex flex-col gap-1.5 lg:w-72 xl:w-80">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Mastery Progress
                </span>
                <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {masteredCount} / {TOTAL_ITEMS} mastered ({masteryPct}%)
                </span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                role="progressbar"
                aria-valuenow={masteryPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${masteredCount} of ${TOTAL_ITEMS} items mastered`}
              >
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                  style={{ width: `${masteryPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
            <div
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
              role="tablist"
              aria-label="Filter categories"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const isQuiz = tab.id === 'quiz';
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id !== 'advance') {
                        setAdvanceSubFilter('all');
                      }
                    }}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? isQuiz
                          ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                          : 'bg-blue-700 text-white dark:bg-blue-600'
                        : isQuiz
                          ? 'border border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/35 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70'
                          : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab !== 'quiz' && (
              <span className="hidden text-xs font-medium text-slate-500 tabular-nums md:inline whitespace-nowrap shrink-0 dark:text-slate-400">
                Showing {totalVisibleCount} item{totalVisibleCount === 1 ? '' : 's'}
              </span>
            )}
          </div>

          {/* Dedicated Advance Maths Sub-Header Filter Strip */}
          {activeTab === 'advance' && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800/80">
              <span className="mr-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sub-topics:
              </span>
              {[
                { id: 'all', label: 'All Advance' },
                { id: 'trigonometry', label: 'Trigonometry' },
                { id: 'algebra-identities', label: 'Algebra Identities' },
                { id: 'mensuration-2d', label: 'Mensuration 2D' },
                { id: 'mensuration-3d', label: 'Mensuration 3D' },
                { id: 'geometry', label: 'Geometry' },
                { id: 'coordinate-stats-probability', label: 'Coord, Stats & Prob.' },
              ].map((sub) => {
                const subActive = advanceSubFilter === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setAdvanceSubFilter(sub.id)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      subActive
                        ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Quick Section Jump Strip (only when viewing formula sections or charts) */}
        {activeTab !== 'quiz' &&
          activeTab !== 'tables' &&
          (visibleSections.length > 0 || visibleChartCount > 1) && (
          <nav
            aria-label="Jump to formula section"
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

        {/* Practice Quiz Mode */}
        {activeTab === 'quiz' && <QuizSection />}

        {/* Empty State */}
        {activeTab !== 'quiz' && !hasMatches && (
          <div className="no-print flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <SearchX
              className="mb-3 h-10 w-10 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              No matching formulas or tables found
            </h2>
            <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Nothing matched &ldquo;{searchQuery.trim()}&rdquo;. Try searching for a topic like{' '}
              <span className="font-medium text-slate-700 dark:text-slate-200">Algebra</span>,{' '}
              <span className="font-medium text-slate-700 dark:text-slate-200">CI − SI</span>,{' '}
              <span className="font-medium text-slate-700 dark:text-slate-200">chord</span>, or a multiplication like{' '}
              <span className="font-medium text-slate-700 dark:text-slate-200">17 x 14</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('all');
              }}
              className="mt-5 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Clear search &amp; show all
            </button>
          </div>
        )}

        {/* Squares (1–40), Cubes (1–30) & Fraction-to-Percentage Reference Charts */}
        {activeTab !== 'quiz' && visibleChartCount > 0 && (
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

        {/* Formula Sections */}
        {activeTab !== 'quiz' && visibleSections.length > 0 && (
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
                  {section.id === 'geometry' && (
                    <GeometryVisualOverview searchQuery={searchQuery} />
                  )}
                  {section.id === 'mensuration-2d' && (
                    <Mensuration2DVisuals searchQuery={searchQuery} />
                  )}
                  {section.id === 'mensuration-3d' && (
                    <Mensuration3DVisuals searchQuery={searchQuery} />
                  )}

                  <div className="print-formula-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
                    {section.cards.map((card) => (
                      <FormulaCard
                        key={card.id}
                        card={card}
                        isMastered={masteredIds.has(card.id)}
                        onToggleMastered={handleToggleMastered}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* Multiplication Tables (1–20) Section */}
        {activeTab !== 'quiz' && visibleTables.length > 0 && (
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
              SSC CGL Maths Formula Sheet · Progress and theme saved locally in your browser
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTab('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            Jump to Practice Quiz →
          </button>
        </div>
      </footer>
    </div>
  );
}
