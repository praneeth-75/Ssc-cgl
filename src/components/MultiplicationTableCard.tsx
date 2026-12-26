import { Check, Circle } from 'lucide-react';
import { getTableId } from '../data/tablesData';
import { TableTheme } from '../data/types';

interface MultiplicationTableCardProps {
  theme: TableTheme;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
  searchQuery: string;
}

const MULTIPLIERS = Array.from({ length: 20 }, (_, i) => i + 1);

export function MultiplicationTableCard({
  theme,
  isMastered,
  onToggleMastered,
  searchQuery,
}: MultiplicationTableCardProps) {
  const id = getTableId(theme.num);
  const normalizedQuery = searchQuery.trim().toLowerCase().replace(/\s+/g, '');

  const handleToggle = () => onToggleMastered(id);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  const isRowHighlighted = (multiplier: number, product: number): boolean => {
    if (!normalizedQuery) return false;
    // Skip generic table queries so all 20 rows don't light up when typing "table 13"
    if (
      normalizedQuery === `table${theme.num}` ||
      normalizedQuery === `tableof${theme.num}` ||
      normalizedQuery === 'tables' ||
      normalizedQuery === 'table' ||
      normalizedQuery === 'multiplication'
    ) {
      return false;
    }
    const candidates = [
      `${theme.num}x${multiplier}=${product}`,
      `${theme.num}×${multiplier}=${product}`,
      `${theme.num}*${multiplier}=${product}`,
      `${theme.num}x${multiplier}`,
      `${theme.num}×${multiplier}`,
      `${theme.num}*${multiplier}`,
      String(product),
    ];
    if (/^\d+$/.test(normalizedQuery)) {
      return String(product) === normalizedQuery;
    }
    return candidates.some((c) => c.includes(normalizedQuery));
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={isMastered}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      className={`print-card group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-slate-900 ${
        isMastered
          ? 'border-emerald-400 ring-1 ring-emerald-300/70 dark:border-emerald-500/60 dark:ring-emerald-500/30'
          : `${theme.cardBorderClass} hover:shadow-md`
      }`}
    >
      {/* Classic Chart Header with Colored Circular Number Badge */}
      <div
        className={`relative flex flex-col items-center justify-center px-3 pt-3.5 pb-2.5 ${theme.headerTintClass}`}
      >
        {/* Mastery Status Indicator */}
        <span
          className={`no-print absolute top-2 right-2 inline-flex items-center gap-0.5 text-[11px] font-semibold transition-colors ${
            isMastered
              ? 'text-emerald-700 dark:text-emerald-400'
              : 'text-slate-400 opacity-80 group-hover:text-slate-600 group-hover:opacity-100 dark:text-slate-500 dark:group-hover:text-slate-300'
          }`}
          aria-hidden="true"
        >
          {isMastered ? (
            <Check className="h-3.5 w-3.5 stroke-[2.75]" />
          ) : (
            <Circle className="h-3.5 w-3.5" />
          )}
        </span>

        {/* Circular Number Badge */}
        <div
          className={`print-table-badge flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-extrabold tracking-tight shadow-sm ring-4 ${theme.badgeClass} ${theme.ringClass}`}
        >
          {theme.num}
        </div>
        <h3
          className={`mt-1.5 text-xs font-bold tracking-wide ${theme.accentTextClass}`}
        >
          Table of {theme.num}
        </h3>
        {isMastered && (
          <span className="no-print mt-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
            Mastered
          </span>
        )}
      </div>

      {/* Vertical Rows: 1 to 20 */}
      <div className="flex flex-col divide-y divide-slate-100 py-0.5 dark:divide-slate-800/60">
        {MULTIPLIERS.map((m) => {
          const product = theme.num * m;
          const highlighted = isRowHighlighted(m, product);
          return (
            <div
              key={`${theme.num}-${m}`}
              className={`print-table-row math-expr grid grid-cols-[1fr_auto_1fr_auto_1.15fr] items-center px-3 py-1 text-[12px] leading-tight transition-colors ${
                highlighted
                  ? 'bg-amber-100 font-semibold text-amber-950 dark:bg-amber-500/25 dark:text-amber-200'
                  : m % 2 === 0
                    ? theme.rowTintClass
                    : 'bg-white dark:bg-slate-900'
              }`}
            >
              <span className="text-right font-medium text-slate-700 dark:text-slate-300">
                {theme.num}
              </span>
              <span className="px-1 text-center text-slate-400 dark:text-slate-500">
                ×
              </span>
              <span className="text-center font-medium text-slate-700 dark:text-slate-300">
                {m}
              </span>
              <span className="px-1 text-center text-slate-400 dark:text-slate-500">
                =
              </span>
              <span
                className={`text-left font-semibold ${
                  highlighted
                    ? 'text-amber-950 dark:text-amber-100'
                    : theme.accentTextClass
                }`}
              >
                {product}
              </span>
            </div>
          );
        })}
      </div>
    </article>
  );
}
