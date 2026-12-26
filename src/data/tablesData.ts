import { TableTheme } from './types';

// Full static Tailwind class strings for tables 1 through 20 so Tailwind v4 includes every class
// and dark/light mode switches seamlessly with zero inline styles.
export const TABLE_THEMES: TableTheme[] = [
  {
    num: 1,
    badgeClass: 'bg-rose-600 text-white',
    accentTextClass: 'text-rose-700 dark:text-rose-300',
    cardBorderClass: 'border-rose-200/90 dark:border-rose-500/30',
    rowTintClass: 'bg-rose-50/75 dark:bg-rose-500/10',
    headerTintClass: 'bg-rose-50 dark:bg-rose-950/45',
    ringClass: 'ring-rose-200 dark:ring-rose-500/40',
  },
  {
    num: 2,
    badgeClass: 'bg-orange-600 text-white',
    accentTextClass: 'text-orange-700 dark:text-orange-300',
    cardBorderClass: 'border-orange-200/90 dark:border-orange-500/30',
    rowTintClass: 'bg-orange-50/75 dark:bg-orange-500/10',
    headerTintClass: 'bg-orange-50 dark:bg-orange-950/45',
    ringClass: 'ring-orange-200 dark:ring-orange-500/40',
  },
  {
    num: 3,
    badgeClass: 'bg-amber-600 text-white',
    accentTextClass: 'text-amber-700 dark:text-amber-300',
    cardBorderClass: 'border-amber-200/90 dark:border-amber-500/30',
    rowTintClass: 'bg-amber-50/75 dark:bg-amber-500/10',
    headerTintClass: 'bg-amber-50 dark:bg-amber-950/45',
    ringClass: 'ring-amber-200 dark:ring-amber-500/40',
  },
  {
    num: 4,
    badgeClass: 'bg-lime-700 text-white',
    accentTextClass: 'text-lime-700 dark:text-lime-300',
    cardBorderClass: 'border-lime-200/90 dark:border-lime-500/30',
    rowTintClass: 'bg-lime-50/75 dark:bg-lime-500/10',
    headerTintClass: 'bg-lime-50 dark:bg-lime-950/45',
    ringClass: 'ring-lime-200 dark:ring-lime-500/40',
  },
  {
    num: 5,
    badgeClass: 'bg-emerald-600 text-white',
    accentTextClass: 'text-emerald-700 dark:text-emerald-300',
    cardBorderClass: 'border-emerald-200/90 dark:border-emerald-500/30',
    rowTintClass: 'bg-emerald-50/75 dark:bg-emerald-500/10',
    headerTintClass: 'bg-emerald-50 dark:bg-emerald-950/45',
    ringClass: 'ring-emerald-200 dark:ring-emerald-500/40',
  },
  {
    num: 6,
    badgeClass: 'bg-teal-600 text-white',
    accentTextClass: 'text-teal-700 dark:text-teal-300',
    cardBorderClass: 'border-teal-200/90 dark:border-teal-500/30',
    rowTintClass: 'bg-teal-50/75 dark:bg-teal-500/10',
    headerTintClass: 'bg-teal-50 dark:bg-teal-950/45',
    ringClass: 'ring-teal-200 dark:ring-teal-500/40',
  },
  {
    num: 7,
    badgeClass: 'bg-sky-600 text-white',
    accentTextClass: 'text-sky-700 dark:text-sky-300',
    cardBorderClass: 'border-sky-200/90 dark:border-sky-500/30',
    rowTintClass: 'bg-sky-50/75 dark:bg-sky-500/10',
    headerTintClass: 'bg-sky-50 dark:bg-sky-950/45',
    ringClass: 'ring-sky-200 dark:ring-sky-500/40',
  },
  {
    num: 8,
    badgeClass: 'bg-blue-600 text-white',
    accentTextClass: 'text-blue-700 dark:text-blue-300',
    cardBorderClass: 'border-blue-200/90 dark:border-blue-500/30',
    rowTintClass: 'bg-blue-50/75 dark:bg-blue-500/10',
    headerTintClass: 'bg-blue-50 dark:bg-blue-950/45',
    ringClass: 'ring-blue-200 dark:ring-blue-500/40',
  },
  {
    num: 9,
    badgeClass: 'bg-indigo-600 text-white',
    accentTextClass: 'text-indigo-700 dark:text-indigo-300',
    cardBorderClass: 'border-indigo-200/90 dark:border-indigo-500/30',
    rowTintClass: 'bg-indigo-50/75 dark:bg-indigo-500/10',
    headerTintClass: 'bg-indigo-50 dark:bg-indigo-950/45',
    ringClass: 'ring-indigo-200 dark:ring-indigo-500/40',
  },
  {
    num: 10,
    badgeClass: 'bg-violet-600 text-white',
    accentTextClass: 'text-violet-700 dark:text-violet-300',
    cardBorderClass: 'border-violet-200/90 dark:border-violet-500/30',
    rowTintClass: 'bg-violet-50/75 dark:bg-violet-500/10',
    headerTintClass: 'bg-violet-50 dark:bg-violet-950/45',
    ringClass: 'ring-violet-200 dark:ring-violet-500/40',
  },
  {
    num: 11,
    badgeClass: 'bg-purple-600 text-white',
    accentTextClass: 'text-purple-700 dark:text-purple-300',
    cardBorderClass: 'border-purple-200/90 dark:border-purple-500/30',
    rowTintClass: 'bg-purple-50/75 dark:bg-purple-500/10',
    headerTintClass: 'bg-purple-50 dark:bg-purple-950/45',
    ringClass: 'ring-purple-200 dark:ring-purple-500/40',
  },
  {
    num: 12,
    badgeClass: 'bg-fuchsia-600 text-white',
    accentTextClass: 'text-fuchsia-700 dark:text-fuchsia-300',
    cardBorderClass: 'border-fuchsia-200/90 dark:border-fuchsia-500/30',
    rowTintClass: 'bg-fuchsia-50/75 dark:bg-fuchsia-500/10',
    headerTintClass: 'bg-fuchsia-50 dark:bg-fuchsia-950/45',
    ringClass: 'ring-fuchsia-200 dark:ring-fuchsia-500/40',
  },
  {
    num: 13,
    badgeClass: 'bg-pink-600 text-white',
    accentTextClass: 'text-pink-700 dark:text-pink-300',
    cardBorderClass: 'border-pink-200/90 dark:border-pink-500/30',
    rowTintClass: 'bg-pink-50/75 dark:bg-pink-500/10',
    headerTintClass: 'bg-pink-50 dark:bg-pink-950/45',
    ringClass: 'ring-pink-200 dark:ring-pink-500/40',
  },
  {
    num: 14,
    badgeClass: 'bg-red-600 text-white',
    accentTextClass: 'text-red-700 dark:text-red-300',
    cardBorderClass: 'border-red-200/90 dark:border-red-500/30',
    rowTintClass: 'bg-red-50/75 dark:bg-red-500/10',
    headerTintClass: 'bg-red-50 dark:bg-red-950/45',
    ringClass: 'ring-red-200 dark:ring-red-500/40',
  },
  {
    num: 15,
    badgeClass: 'bg-cyan-700 text-white',
    accentTextClass: 'text-cyan-700 dark:text-cyan-300',
    cardBorderClass: 'border-cyan-200/90 dark:border-cyan-500/30',
    rowTintClass: 'bg-cyan-50/75 dark:bg-cyan-500/10',
    headerTintClass: 'bg-cyan-50 dark:bg-cyan-950/45',
    ringClass: 'ring-cyan-200 dark:ring-cyan-500/40',
  },
  {
    num: 16,
    badgeClass: 'bg-green-700 text-white',
    accentTextClass: 'text-green-700 dark:text-green-300',
    cardBorderClass: 'border-green-200/90 dark:border-green-500/30',
    rowTintClass: 'bg-green-50/75 dark:bg-green-500/10',
    headerTintClass: 'bg-green-50 dark:bg-green-950/45',
    ringClass: 'ring-green-200 dark:ring-green-500/40',
  },
  {
    num: 17,
    badgeClass: 'bg-yellow-700 text-white',
    accentTextClass: 'text-yellow-800 dark:text-yellow-300',
    cardBorderClass: 'border-yellow-300/90 dark:border-yellow-500/30',
    rowTintClass: 'bg-yellow-50/80 dark:bg-yellow-500/10',
    headerTintClass: 'bg-yellow-50 dark:bg-yellow-950/45',
    ringClass: 'ring-yellow-200 dark:ring-yellow-500/40',
  },
  {
    num: 18,
    badgeClass: 'bg-indigo-800 text-white',
    accentTextClass: 'text-indigo-800 dark:text-indigo-300',
    cardBorderClass: 'border-indigo-300/80 dark:border-indigo-400/35',
    rowTintClass: 'bg-indigo-50/80 dark:bg-indigo-500/12',
    headerTintClass: 'bg-indigo-100/70 dark:bg-indigo-950/55',
    ringClass: 'ring-indigo-300 dark:ring-indigo-500/45',
  },
  {
    num: 19,
    badgeClass: 'bg-rose-800 text-white',
    accentTextClass: 'text-rose-800 dark:text-rose-300',
    cardBorderClass: 'border-rose-300/80 dark:border-rose-400/35',
    rowTintClass: 'bg-rose-50/80 dark:bg-rose-500/12',
    headerTintClass: 'bg-rose-100/70 dark:bg-rose-950/55',
    ringClass: 'ring-rose-300 dark:ring-rose-500/45',
  },
  {
    num: 20,
    badgeClass: 'bg-slate-700 text-white dark:bg-slate-600',
    accentTextClass: 'text-slate-800 dark:text-slate-200',
    cardBorderClass: 'border-slate-300/90 dark:border-slate-500/40',
    rowTintClass: 'bg-slate-100/80 dark:bg-slate-800/55',
    headerTintClass: 'bg-slate-100 dark:bg-slate-800/85',
    ringClass: 'ring-slate-300 dark:ring-slate-500/45',
  },
];

export function getTableId(num: number): string {
  return `table-${num}`;
}

export function getTableSearchText(num: number): string {
  const parts: string[] = [
    `table ${num}`,
    `table of ${num}`,
    `tables`,
    `multiplication`,
    `times table`,
    `${num} table`,
  ];
  for (let i = 1; i <= 20; i++) {
    const prod = num * i;
    parts.push(`${num} x ${i} = ${prod}`);
    parts.push(`${num} × ${i} = ${prod}`);
    parts.push(`${num}×${i}=${prod}`);
    parts.push(`${num}*${i}=${prod}`);
    parts.push(`${num}x${i}`);
    parts.push(String(prod));
  }
  return parts.join(' ').toLowerCase();
}
