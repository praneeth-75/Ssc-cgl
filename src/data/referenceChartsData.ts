export interface PowerEntry {
  n: number;
  value: number;
}

export interface MixedFractionPct {
  whole: number;
  num?: number;
  den?: number;
}

export interface FractionPctEntry {
  num: number;
  den: number;
  pct: string;
  mixed: MixedFractionPct;
}

export interface ChartColumnTheme {
  id: string;
  title: string;
  containerClass: string;
  headerClass: string;
  dividerClass: string;
  valueClass: string;
  highlightClass: string;
}

export interface PercentageColumn extends ChartColumnTheme {
  entries: FractionPctEntry[];
}

export interface PowerColumn extends ChartColumnTheme {
  entries: PowerEntry[];
}

function makePowerRange(start: number, end: number, power: 2 | 3): PowerEntry[] {
  const result: PowerEntry[] = [];
  for (let n = start; n <= end; n++) {
    result.push({
      n,
      value: power === 2 ? n * n : n * n * n,
    });
  }
  return result;
}

// Computed Squares 1–40 across 4 color-coded vertical columns
export const SQUARES_COLUMNS: PowerColumn[] = [
  {
    id: 'sq-1-10',
    title: '1² to 10²',
    containerClass: 'border-sky-200/90 bg-sky-50/75 dark:border-sky-500/35 dark:bg-sky-950/35',
    headerClass: 'bg-sky-100/80 text-sky-900 dark:bg-sky-900/45 dark:text-sky-200',
    dividerClass: 'divide-sky-200/70 dark:divide-sky-800/50',
    valueClass: 'text-rose-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/85 dark:bg-amber-500/30',
    entries: makePowerRange(1, 10, 2),
  },
  {
    id: 'sq-11-20',
    title: '11² to 20²',
    containerClass: 'border-amber-200/90 bg-amber-50/75 dark:border-amber-500/35 dark:bg-amber-950/30',
    headerClass: 'bg-amber-100/80 text-amber-900 dark:bg-amber-900/45 dark:text-amber-200',
    dividerClass: 'divide-amber-200/70 dark:divide-amber-800/50',
    valueClass: 'text-rose-700 dark:text-rose-300',
    highlightClass: 'bg-sky-200/85 dark:bg-sky-500/30',
    entries: makePowerRange(11, 20, 2),
  },
  {
    id: 'sq-21-30',
    title: '21² to 30²',
    containerClass: 'border-rose-200/90 bg-rose-50/75 dark:border-rose-500/35 dark:bg-rose-950/30',
    headerClass: 'bg-rose-100/80 text-rose-900 dark:bg-rose-900/45 dark:text-rose-200',
    dividerClass: 'divide-rose-200/70 dark:divide-rose-800/50',
    valueClass: 'text-rose-800 dark:text-rose-300',
    highlightClass: 'bg-amber-200/85 dark:bg-amber-500/30',
    entries: makePowerRange(21, 30, 2),
  },
  {
    id: 'sq-31-40',
    title: '31² to 40²',
    containerClass: 'border-teal-200/90 bg-teal-50/75 dark:border-teal-500/35 dark:bg-teal-950/35',
    headerClass: 'bg-teal-100/80 text-teal-900 dark:bg-teal-900/45 dark:text-teal-200',
    dividerClass: 'divide-teal-200/70 dark:divide-teal-800/50',
    valueClass: 'text-rose-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/85 dark:bg-amber-500/30',
    entries: makePowerRange(31, 40, 2),
  },
];

// Computed Cubes 1–30 across 3 color-coded vertical columns
export const CUBES_COLUMNS: PowerColumn[] = [
  {
    id: 'cu-1-10',
    title: '1³ to 10³',
    containerClass: 'border-indigo-200/90 bg-indigo-50/75 dark:border-indigo-500/35 dark:bg-indigo-950/35',
    headerClass: 'bg-indigo-100/80 text-indigo-900 dark:bg-indigo-900/45 dark:text-indigo-200',
    dividerClass: 'divide-indigo-200/70 dark:divide-indigo-800/50',
    valueClass: 'text-rose-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/85 dark:bg-amber-500/30',
    entries: makePowerRange(1, 10, 3),
  },
  {
    id: 'cu-11-20',
    title: '11³ to 20³',
    containerClass: 'border-violet-200/90 bg-violet-50/75 dark:border-violet-500/35 dark:bg-violet-950/35',
    headerClass: 'bg-violet-100/80 text-violet-900 dark:bg-violet-900/45 dark:text-violet-200',
    dividerClass: 'divide-violet-200/70 dark:divide-violet-800/50',
    valueClass: 'text-rose-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/85 dark:bg-amber-500/30',
    entries: makePowerRange(11, 20, 3),
  },
  {
    id: 'cu-21-30',
    title: '21³ to 30³',
    containerClass: 'border-emerald-200/90 bg-emerald-50/75 dark:border-emerald-500/35 dark:bg-emerald-950/35',
    headerClass: 'bg-emerald-100/80 text-emerald-900 dark:bg-emerald-900/45 dark:text-emerald-200',
    dividerClass: 'divide-emerald-200/70 dark:divide-emerald-800/50',
    valueClass: 'text-rose-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/85 dark:bg-amber-500/30',
    entries: makePowerRange(21, 30, 3),
  },
];

// Exact 4-column Fraction ↔ Percentage chart showing BOTH mixed-fraction % and decimal %
export const PERCENTAGE_COLUMNS: PercentageColumn[] = [
  {
    id: 'pct-col-1',
    title: 'Thirds, Quarters, Fifths & Sixths',
    containerClass: 'border-sky-300/80 bg-sky-100/70 dark:border-sky-500/35 dark:bg-sky-950/40',
    headerClass: 'bg-sky-200/70 text-sky-950 dark:bg-sky-900/50 dark:text-sky-100',
    dividerClass: 'divide-sky-200/80 dark:divide-sky-800/50',
    valueClass: 'text-red-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/90 dark:bg-amber-500/35',
    entries: [
      { num: 1, den: 3, pct: '33.33%', mixed: { whole: 33, num: 1, den: 3 } },
      { num: 2, den: 3, pct: '66.67%', mixed: { whole: 66, num: 2, den: 3 } },
      { num: 1, den: 4, pct: '25%', mixed: { whole: 25 } },
      { num: 2, den: 4, pct: '50%', mixed: { whole: 50 } },
      { num: 3, den: 4, pct: '75%', mixed: { whole: 75 } },
      { num: 1, den: 5, pct: '20%', mixed: { whole: 20 } },
      { num: 2, den: 5, pct: '40%', mixed: { whole: 40 } },
      { num: 3, den: 5, pct: '60%', mixed: { whole: 60 } },
      { num: 4, den: 5, pct: '80%', mixed: { whole: 80 } },
      { num: 1, den: 6, pct: '16.67%', mixed: { whole: 16, num: 2, den: 3 } },
      { num: 2, den: 6, pct: '33.33%', mixed: { whole: 33, num: 1, den: 3 } },
      { num: 3, den: 6, pct: '50%', mixed: { whole: 50 } },
      { num: 4, den: 6, pct: '66.67%', mixed: { whole: 66, num: 2, den: 3 } },
    ],
  },
  {
    id: 'pct-col-2',
    title: '5/6, Sevenths & Eighths',
    containerClass: 'border-amber-300/80 bg-amber-100/65 dark:border-amber-500/35 dark:bg-amber-950/35',
    headerClass: 'bg-amber-200/70 text-amber-950 dark:bg-amber-900/50 dark:text-amber-100',
    dividerClass: 'divide-amber-200/80 dark:divide-amber-800/50',
    valueClass: 'text-red-700 dark:text-rose-300',
    highlightClass: 'bg-sky-200/90 dark:bg-sky-500/35',
    entries: [
      { num: 5, den: 6, pct: '83.33%', mixed: { whole: 83, num: 1, den: 3 } },
      { num: 1, den: 7, pct: '14.28%', mixed: { whole: 14, num: 2, den: 7 } },
      { num: 2, den: 7, pct: '28.57%', mixed: { whole: 28, num: 4, den: 7 } },
      { num: 3, den: 7, pct: '42.86%', mixed: { whole: 42, num: 6, den: 7 } },
      { num: 4, den: 7, pct: '57.14%', mixed: { whole: 57, num: 1, den: 7 } },
      { num: 5, den: 7, pct: '71.43%', mixed: { whole: 71, num: 3, den: 7 } },
      { num: 6, den: 7, pct: '85.71%', mixed: { whole: 85, num: 5, den: 7 } },
      { num: 1, den: 8, pct: '12.50%', mixed: { whole: 12, num: 1, den: 2 } },
      { num: 2, den: 8, pct: '25%', mixed: { whole: 25 } },
      { num: 3, den: 8, pct: '37.50%', mixed: { whole: 37, num: 1, den: 2 } },
      { num: 4, den: 8, pct: '50%', mixed: { whole: 50 } },
      { num: 5, den: 8, pct: '62.50%', mixed: { whole: 62, num: 1, den: 2 } },
      { num: 6, den: 8, pct: '75%', mixed: { whole: 75 } },
    ],
  },
  {
    id: 'pct-col-3',
    title: '7/8, Ninths & Elevenths',
    containerClass: 'border-rose-300/80 bg-rose-100/70 dark:border-rose-500/35 dark:bg-rose-950/35',
    headerClass: 'bg-rose-200/70 text-rose-950 dark:bg-rose-900/50 dark:text-rose-100',
    dividerClass: 'divide-rose-200/80 dark:divide-rose-800/50',
    valueClass: 'text-red-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/90 dark:bg-amber-500/35',
    entries: [
      { num: 7, den: 8, pct: '87.50%', mixed: { whole: 87, num: 1, den: 2 } },
      { num: 1, den: 9, pct: '11.11%', mixed: { whole: 11, num: 1, den: 9 } },
      { num: 2, den: 9, pct: '22.22%', mixed: { whole: 22, num: 2, den: 9 } },
      { num: 3, den: 9, pct: '33.33%', mixed: { whole: 33, num: 1, den: 3 } },
      { num: 4, den: 9, pct: '44.44%', mixed: { whole: 44, num: 4, den: 9 } },
      { num: 5, den: 9, pct: '55.56%', mixed: { whole: 55, num: 5, den: 9 } },
      { num: 6, den: 9, pct: '66.67%', mixed: { whole: 66, num: 2, den: 3 } },
      { num: 7, den: 9, pct: '77.78%', mixed: { whole: 77, num: 7, den: 9 } },
      { num: 8, den: 9, pct: '88.89%', mixed: { whole: 88, num: 8, den: 9 } },
      { num: 1, den: 11, pct: '9.09%', mixed: { whole: 9, num: 1, den: 11 } },
      { num: 2, den: 11, pct: '18.18%', mixed: { whole: 18, num: 2, den: 11 } },
      { num: 3, den: 11, pct: '27.27%', mixed: { whole: 27, num: 3, den: 11 } },
      { num: 4, den: 11, pct: '36.36%', mixed: { whole: 36, num: 4, den: 11 } },
    ],
  },
  {
    id: 'pct-col-4',
    title: 'Elevenths & Unit Fractions',
    containerClass: 'border-teal-300/80 bg-teal-100/65 dark:border-teal-500/35 dark:bg-teal-950/35',
    headerClass: 'bg-teal-200/70 text-teal-950 dark:bg-teal-900/50 dark:text-teal-100',
    dividerClass: 'divide-teal-200/80 dark:divide-teal-800/50',
    valueClass: 'text-red-700 dark:text-rose-300',
    highlightClass: 'bg-amber-200/90 dark:bg-amber-500/35',
    entries: [
      { num: 5, den: 11, pct: '45.45%', mixed: { whole: 45, num: 5, den: 11 } },
      { num: 6, den: 11, pct: '54.55%', mixed: { whole: 54, num: 6, den: 11 } },
      { num: 7, den: 11, pct: '63.64%', mixed: { whole: 63, num: 7, den: 11 } },
      { num: 8, den: 11, pct: '72.73%', mixed: { whole: 72, num: 8, den: 11 } },
      { num: 9, den: 11, pct: '81.82%', mixed: { whole: 81, num: 9, den: 11 } },
      { num: 10, den: 11, pct: '90.91%', mixed: { whole: 90, num: 10, den: 11 } },
      { num: 1, den: 12, pct: '8.33%', mixed: { whole: 8, num: 1, den: 3 } },
      { num: 1, den: 13, pct: '7.69%', mixed: { whole: 7, num: 9, den: 13 } },
      { num: 1, den: 14, pct: '7.14%', mixed: { whole: 7, num: 1, den: 7 } },
      { num: 1, den: 15, pct: '6.67%', mixed: { whole: 6, num: 2, den: 3 } },
      { num: 1, den: 16, pct: '6.25%', mixed: { whole: 6, num: 1, den: 4 } },
      { num: 1, den: 24, pct: '4.17%', mixed: { whole: 4, num: 1, den: 6 } },
      { num: 1, den: 40, pct: '2.50%', mixed: { whole: 2, num: 1, den: 2 } },
    ],
  },
];

export const REFERENCE_CHART_IDS = [
  'chart-squares-40',
  'chart-cubes-30',
  'chart-percentages-52',
] as const;

export type ReferenceChartId = (typeof REFERENCE_CHART_IDS)[number];

export function formatMixedText(mixed: MixedFractionPct): string {
  if (mixed.num !== undefined && mixed.den !== undefined) {
    return `${mixed.whole} ${mixed.num}/${mixed.den}%`;
  }
  return `${mixed.whole}%`;
}

export function getSquaresSearchText(): string {
  const parts = ['squares', 'square', 'squares up to 40', 'squares 1 to 40', 'n2', 'n²', 'perfect square'];
  for (let n = 1; n <= 40; n++) {
    const val = n * n;
    parts.push(`${n}^2`, `${n}²`, `${n}² = ${val}`, `${n} x ${n} = ${val}`, String(val));
  }
  return parts.join(' ').toLowerCase();
}

export function getCubesSearchText(): string {
  const parts = ['cubes', 'cube', 'cubes up to 30', 'cubes 1 to 30', 'cubes of 30', 'n3', 'n³', 'perfect cube'];
  for (let n = 1; n <= 30; n++) {
    const val = n * n * n;
    parts.push(`${n}^3`, `${n}³`, `${n}³ = ${val}`, String(val));
  }
  return parts.join(' ').toLowerCase();
}

export function getPercentagesSearchText(): string {
  const parts = ['percentage', 'percentages', 'fraction', 'fractions', 'fraction to percentage', 'mixed fraction', 'decimal', 'conversion', 'chart'];
  for (const col of PERCENTAGE_COLUMNS) {
    parts.push(col.title);
    for (const e of col.entries) {
      parts.push(
        `${e.num}/${e.den}`,
        `${e.num}/${e.den} = ${e.pct}`,
        e.pct,
        e.pct.replace('%', ''),
        formatMixedText(e.mixed),
        formatMixedText(e.mixed).replace(/\s+/g, '')
      );
    }
  }
  return parts.join(' ').toLowerCase();
}
