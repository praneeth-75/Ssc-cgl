import { Check, Circle } from 'lucide-react';
import {
  CUBES_COLUMNS,
  formatMixedText,
  FractionPctEntry,
  MixedFractionPct,
  PERCENTAGE_COLUMNS,
  PowerColumn,
  PowerEntry,
  ReferenceChartId,
  SQUARES_COLUMNS,
} from '../data/referenceChartsData';

interface ReferenceChartsSectionProps {
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
  searchQuery: string;
  showSquares: boolean;
  showCubes: boolean;
  showPercentages: boolean;
}

function MasterButton({
  id,
  label,
  isMastered,
  onToggle,
}: {
  id: string;
  label: string;
  isMastered: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(id)}
      aria-pressed={isMastered}
      aria-label={isMastered ? `Unmark ${label} as mastered` : `Mark ${label} as mastered`}
      className={`no-print inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        isMastered
          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/45 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950/80'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800'
      }`}
    >
      {isMastered ? (
        <>
          <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          <span>Mastered</span>
        </>
      ) : (
        <>
          <Circle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mark mastered</span>
        </>
      )}
    </button>
  );
}

function StackedFraction({ num, den }: { num: number; den: number }) {
  return (
    <span className="math-expr inline-flex w-7 shrink-0 flex-col items-center justify-center leading-none">
      <span className="pb-[2px] text-[11.5px] font-bold text-slate-900 sm:text-[12.5px] dark:text-slate-100">
        {num}
      </span>
      <span className="h-[1.5px] w-5 bg-slate-800 dark:bg-slate-300" aria-hidden="true" />
      <span className="pt-[2px] text-[11.5px] font-bold text-slate-900 sm:text-[12.5px] dark:text-slate-100">
        {den}
      </span>
    </span>
  );
}

function MixedFractionBadge({
  mixed,
  valueClass,
}: {
  mixed: MixedFractionPct;
  valueClass: string;
}) {
  if (mixed.num === undefined || mixed.den === undefined) {
    return (
      <span className={`math-expr text-[14px] font-bold leading-none ${valueClass}`}>
        {mixed.whole}%
      </span>
    );
  }
  return (
    <span className={`math-expr inline-flex items-center gap-[3px] leading-none ${valueClass}`}>
      <span className="text-[13.5px] font-bold">{mixed.whole}</span>
      <span className="inline-flex flex-col items-center justify-center text-[9.5px] font-bold leading-none">
        <span className="pb-[1px]">{mixed.num}</span>
        <span className="h-[1px] w-3.5 bg-current" aria-hidden="true" />
        <span className="pt-[1px]">{mixed.den}</span>
      </span>
      <span className="text-[12.5px] font-bold">%</span>
    </span>
  );
}

export function ReferenceChartsSection({
  masteredIds,
  onToggleMastered,
  searchQuery,
  showSquares,
  showCubes,
  showPercentages,
}: ReferenceChartsSectionProps) {
  const q = searchQuery.trim().toLowerCase().replace(/\s+/g, '');

  const isPowerMatch = (entry: PowerEntry, power: 2 | 3): boolean => {
    if (!q) return false;
    if (
      q === 'square' ||
      q === 'squares' ||
      q === 'cube' ||
      q === 'cubes' ||
      q === 'squares1to40' ||
      q === 'cubes1to30'
    ) {
      return false;
    }
    const sym = power === 2 ? '²' : '³';
    const candidates = [
      String(entry.value),
      `${entry.n}^${power}`,
      `${entry.n}${sym}`,
      `${entry.n}^${power}=${entry.value}`,
      `${entry.n}${sym}=${entry.value}`,
    ];
    if (/^\d+$/.test(q)) {
      return String(entry.value) === q || String(entry.n) === q;
    }
    return candidates.some((c) => c.includes(q));
  };

  const isPctMatch = (entry: FractionPctEntry): boolean => {
    if (!q) return false;
    if (
      q === 'percentage' ||
      q === 'percentages' ||
      q === 'fraction' ||
      q === 'fractions' ||
      q === 'chart' ||
      q === 'decimal'
    ) {
      return false;
    }
    const frac = `${entry.num}/${entry.den}`;
    const pctNoSym = entry.pct.replace('%', '');
    const mixedCompact = formatMixedText(entry.mixed).replace(/\s+/g, '').toLowerCase();
    return (
      frac === q ||
      frac.includes(q) ||
      entry.pct.toLowerCase().includes(q) ||
      pctNoSym.includes(q) ||
      mixedCompact.includes(q)
    );
  };

  const renderPowerColumns = (
    columns: PowerColumn[],
    power: 2 | 3,
    chartId: ReferenceChartId
  ) => {
    const isMastered = masteredIds.has(chartId);
    const sym = power === 2 ? '²' : '³';
    const gridClass =
      power === 2
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-3';

    return (
      <div
        className={`print-card rounded-xl border p-4 sm:p-5 ${
          isMastered
            ? 'border-emerald-300 bg-emerald-50/25 dark:border-emerald-500/45 dark:bg-emerald-950/15'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
        }`}
      >
        <div className={`grid gap-3.5 ${gridClass}`}>
          {columns.map((col) => (
            <div
              key={col.id}
              className={`print-card overflow-hidden rounded-lg border ${col.containerClass}`}
            >
              <div
                className={`px-3 py-2 text-center font-display text-xs font-bold tracking-wide ${col.headerClass}`}
              >
                {col.title}
              </div>
              <div className={`divide-y ${col.dividerClass}`}>
                {col.entries.map((entry) => {
                  const highlighted = isPowerMatch(entry, power);
                  return (
                    <div
                      key={`${col.id}-${entry.n}`}
                      className={`math-expr grid grid-cols-[1fr_auto_1.2fr] items-center px-3.5 py-1.5 text-[13.5px] leading-tight transition-colors ${
                        highlighted ? `${col.highlightClass} font-bold` : ''
                      }`}
                    >
                      <span className="text-right font-bold text-slate-900 dark:text-slate-100">
                        {entry.n}
                        <sup className="ml-[1px] text-[10px] font-bold">
                          {sym === '²' ? '2' : '3'}
                        </sup>
                      </span>
                      <span className="px-2 text-center font-semibold text-slate-500 dark:text-slate-400">
                        =
                      </span>
                      <span className={`text-left font-bold ${col.valueClass}`}>
                        {entry.value.toLocaleString('en-IN')}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const countMastered = [
    showSquares ? 'chart-squares-40' : null,
    showCubes ? 'chart-cubes-30' : null,
    showPercentages ? 'chart-percentages-52' : null,
  ].filter((id): id is string => id !== null);

  if (countMastered.length === 0) return null;

  return (
    <div className="space-y-10">
      {/* ===== 1. SQUARES UP TO 40 ===== */}
      {showSquares && (
        <section id="squares-1-40" className="print-section scroll-mt-24">
          <div className="print-section-heading mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                Squares Chart (1 to 40)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                Essential perfect squares from 1² = 1 up to 40² = 1,600
              </p>
            </div>
            <MasterButton
              id="chart-squares-40"
              label="Squares 1 to 40 chart"
              isMastered={masteredIds.has('chart-squares-40')}
              onToggle={onToggleMastered}
            />
          </div>
          {renderPowerColumns(SQUARES_COLUMNS, 2, 'chart-squares-40')}
        </section>
      )}

      {/* ===== 2. CUBES UP TO 30 ===== */}
      {showCubes && (
        <section id="cubes-1-30" className="print-section scroll-mt-24">
          <div className="print-section-heading mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                Cubes Chart (1 to 30)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                Essential perfect cubes from 1³ = 1 up to 30³ = 27,000
              </p>
            </div>
            <MasterButton
              id="chart-cubes-30"
              label="Cubes 1 to 30 chart"
              isMastered={masteredIds.has('chart-cubes-30')}
              onToggle={onToggleMastered}
            />
          </div>
          {renderPowerColumns(CUBES_COLUMNS, 3, 'chart-cubes-30')}
        </section>
      )}

      {/* ===== 3. FRACTION ↔ PERCENTAGES POSTER CHART (MIXED FRACTION + DECIMAL) ===== */}
      {showPercentages && (
        <section id="percentages-chart" className="print-section scroll-mt-24">
          <div className="print-section-heading mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                Fraction to Percentage Chart (Fraction &amp; Decimal)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                52 high-frequency SSC CGL conversions with both exact mixed-fraction and decimal percentages
              </p>
            </div>
            <MasterButton
              id="chart-percentages-52"
              label="Fraction to Percentage chart"
              isMastered={masteredIds.has('chart-percentages-52')}
              onToggle={onToggleMastered}
            />
          </div>

          <div
            className={`print-card rounded-xl border p-4 sm:p-5 ${
              masteredIds.has('chart-percentages-52')
                ? 'border-emerald-300 bg-emerald-50/25 dark:border-emerald-500/45 dark:bg-emerald-950/15'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PERCENTAGE_COLUMNS.map((col) => (
                <div
                  key={col.id}
                  className={`print-card overflow-hidden rounded-lg border-2 ${col.containerClass}`}
                >
                  <div
                    className={`px-3 py-2 text-center font-display text-[11px] font-bold tracking-wide ${col.headerClass}`}
                  >
                    {col.title}
                  </div>
                  <div className={`divide-y ${col.dividerClass}`}>
                    {col.entries.map((entry) => {
                      const highlighted = isPctMatch(entry);
                      const hasFraction =
                        entry.mixed.num !== undefined &&
                        entry.mixed.den !== undefined;
                      return (
                        <div
                          key={`${col.id}-${entry.num}-${entry.den}`}
                          className={`grid grid-cols-[auto_auto_1fr] items-center gap-2 px-3 py-1.5 transition-colors ${
                            highlighted ? col.highlightClass : ''
                          }`}
                        >
                          <StackedFraction num={entry.num} den={entry.den} />
                          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                            =
                          </span>
                          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                            <MixedFractionBadge
                              mixed={entry.mixed}
                              valueClass={col.valueClass}
                            />
                            {hasFraction ? (
                              <span className="math-expr text-[11.5px] font-semibold text-slate-600 dark:text-slate-300">
                                {entry.pct}
                              </span>
                            ) : (
                              <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                                exact
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
