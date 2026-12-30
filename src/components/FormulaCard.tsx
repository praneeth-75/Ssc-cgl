import { useState } from 'react';
import { Check, Circle, RotateCw } from 'lucide-react';
import { FORMULA_BACK_CONTENT } from '../data/formulaBackContent';
import { FormulaCardData } from '../data/types';

interface FormulaCardProps {
  card: FormulaCardData;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
  compact?: boolean;
}

export function FormulaCard({
  card,
  isMastered,
  onToggleMastered,
  compact = false,
}: FormulaCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const backContent = card.back ?? FORMULA_BACK_CONTENT[card.id];

  const handleFlip = () => {
    if (!backContent) return;
    setIsFlipped((prev) => !prev);
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  const handleMasterClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onToggleMastered(card.id);
  };

  const handleMasterKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  };

  const masteryBorder = isMastered
    ? 'border-emerald-300 dark:border-emerald-500/50'
    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700';

  const frontSurface = isMastered
    ? 'bg-emerald-50/40 dark:bg-emerald-950/20'
    : 'bg-white dark:bg-slate-900';

  const backSurface = isMastered
    ? 'bg-emerald-50/60 dark:bg-slate-900'
    : 'bg-slate-50 dark:bg-slate-900';

  return (
    <div
      className="flip-perspective card-hover-lift print-card group h-full cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      role="button"
      tabIndex={0}
      aria-label={`${card.title} — ${isFlipped ? 'showing solved example and shortcuts, press Enter to flip back' : 'press Enter to flip for solved example and shortcut tricks'}`}
      onClick={handleFlip}
      onKeyDown={handleCardKeyDown}
    >
      {/* Grid stack lets both faces share the cell so height naturally fits the taller face */}
      <div
        className={`flip-inner grid h-full grid-cols-1 grid-rows-1 ${
          isFlipped ? 'is-flipped' : ''
        }`}
      >
        {/* ===== FRONT FACE: Formula Name & Main Equation(s) ===== */}
        <article
          className={`flip-face col-start-1 row-start-1 flex h-full flex-col rounded-xl border text-left transition-shadow duration-200 ${compact ? 'p-3 sm:p-3.5' : 'p-4 sm:p-5'} ${masteryBorder} ${frontSurface} ${
            isFlipped ? 'pointer-events-none' : 'group-hover:shadow-md'
          }`}
        >
          {/* Header Row */}
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="mb-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.level}
              </p>
              <h3 className="text-[15px] font-bold leading-snug text-slate-900 sm:text-base dark:text-slate-50">
                {card.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleMasterClick}
              onKeyDown={handleMasterKeyDown}
              aria-pressed={isMastered}
              aria-label={
                isMastered
                  ? `Unmark ${card.title} as mastered`
                  : `Mark ${card.title} as mastered`
              }
              title={isMastered ? 'Click to unmark' : 'Mark as mastered'}
              className={`no-print inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isMastered
                  ? 'bg-emerald-100/90 text-emerald-800 hover:bg-emerald-200/80 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {isMastered ? (
                <>
                  <Check className="animate-check-pop h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  <span>Mastered</span>
                </>
              ) : (
                <>
                  <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Mark</span>
                </>
              )}
            </button>
          </div>

          {/* Formula List */}
          {card.formulas && card.formulas.length > 0 && (
            <div className="flex flex-1 flex-col gap-2">
              {card.formulas.map((item, idx) => (
                <div
                  key={`${card.id}-f-${idx}`}
                  className="print-formula-box rounded-lg border border-slate-100 bg-slate-50/90 px-3 py-2 dark:border-slate-800/80 dark:bg-slate-950/65"
                >
                  <div className="mb-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                  <div className="math-expr break-words text-[12.5px] font-medium leading-relaxed text-slate-900 sm:text-[13px] dark:text-slate-100">
                    {item.formula}
                  </div>
                  {item.note && (
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.note}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Embedded Compact Reference Table */}
          {card.miniTable && (
            <div className="print-formula-box flex-1 overflow-x-auto rounded-lg border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950/65">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/90">
                    {card.miniTable.headers.map((h, i) => (
                      <th
                        key={`${card.id}-h-${i}`}
                        className="px-2 py-1.5 text-[11px] font-semibold text-slate-600 whitespace-nowrap dark:text-slate-300"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  {card.miniTable.rows.map((row, rIdx) => (
                    <tr
                      key={`${card.id}-r-${rIdx}`}
                      className={
                        rIdx % 2 === 1
                          ? 'bg-slate-50/55 dark:bg-slate-900/35'
                          : ''
                      }
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${card.id}-c-${rIdx}-${cIdx}`}
                          className={`math-expr px-2 py-1 text-[11.5px] leading-snug whitespace-nowrap sm:text-xs ${
                            cIdx % 2 === 0 && card.miniTable!.headers.length === 4
                              ? 'font-semibold text-blue-700 dark:text-blue-400'
                              : card.miniTable!.headers.length === 6 && cIdx % 3 === 0
                                ? 'font-semibold text-blue-700 dark:text-blue-400'
                                : cIdx === 0
                                  ? 'font-semibold text-slate-800 dark:text-slate-100'
                                  : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Front Footer: Optional Quick Tip + Flip Prompt */}
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
            {card.tip && (
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Note:{' '}
                </span>
                {card.tip}
              </p>
            )}
            {backContent && (
              <div className="no-print flex items-center justify-between text-xs font-medium text-blue-700 dark:text-blue-400">
                <span>Tap card for solved example &amp; tricks</span>
                <RotateCw
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-90"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        </article>

        {/* ===== BACK FACE: Solved Example & SSC CGL Shortcut Tricks ===== */}
        {backContent && (
          <article
            className={`flip-face flip-back col-start-1 row-start-1 flex h-full flex-col rounded-xl border p-4 text-left sm:p-5 ${masteryBorder} ${backSurface} ${
              isFlipped ? 'group-hover:shadow-sm' : 'pointer-events-none'
            }`}
          >
            {/* Back Header */}
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="mb-0.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
                  Solved Example &amp; Tricks
                </p>
                <h3 className="text-[15px] font-bold leading-snug text-slate-900 sm:text-base dark:text-slate-50">
                  {card.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleMasterClick}
                onKeyDown={handleMasterKeyDown}
                aria-pressed={isMastered}
                aria-label={
                  isMastered
                    ? `Unmark ${card.title} as mastered`
                    : `Mark ${card.title} as mastered`
                }
                className={`no-print inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isMastered
                    ? 'bg-emerald-100/90 text-emerald-800 hover:bg-emerald-200/80 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30'
                    : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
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
                    <span className="hidden sm:inline">Mark</span>
                  </>
                )}
              </button>
            </div>

            {/* Solved Example Box */}
            <div className="print-formula-box rounded-lg border border-slate-200/90 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/75">
              <p className="mb-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Example
              </p>
              <p className="text-[13.5px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
                {backContent.example.problem}
              </p>

              <ol className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
                {backContent.example.steps.map((step, i) => (
                  <li
                    key={`${card.id}-step-${i}`}
                    className="flex gap-2 text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <span className="math-expr shrink-0 font-semibold text-slate-400 dark:text-slate-500">
                      {i + 1}.
                    </span>
                    <span className="math-expr">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-3 flex items-baseline justify-between gap-2 rounded-md bg-emerald-50 px-2.5 py-1.5 dark:bg-emerald-950/50">
                <span className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  Answer
                </span>
                <span className="math-expr text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  {backContent.example.answer}
                </span>
              </div>
            </div>

            {/* SSC CGL Shortcut Tricks */}
            <div className="mt-3 flex-1">
              <p className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Exam Shortcut Tricks
              </p>
              <ul className="space-y-1.5">
                {backContent.shortcuts.map((trick, i) => (
                  <li
                    key={`${card.id}-trick-${i}`}
                    className="flex gap-2 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                      aria-hidden="true"
                    />
                    <span>{trick}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Back Footer */}
            <div className="no-print mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-xs font-medium text-blue-700 dark:border-slate-800 dark:text-blue-400">
              <span>Tap card to flip back to formula</span>
              <RotateCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
