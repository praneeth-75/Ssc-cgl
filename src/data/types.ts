export type CategoryId = 'all' | 'tables' | 'speed' | 'arithmetic' | 'advance';

export type FormulaCategoryId = 'speed' | 'arithmetic' | 'advance';

export interface FormulaItem {
  label: string;
  formula: string;
  note?: string;
}

export interface MiniTableData {
  headers: string[];
  rows: string[][];
}

export interface FormulaCardData {
  id: string;
  title: string;
  level: 'Basics' | 'Tier-1' | 'Tier-2';
  formulas?: FormulaItem[];
  miniTable?: MiniTableData;
  tip?: string;
  tags?: string[];
}

export interface FormulaSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: FormulaCategoryId;
  cards: FormulaCardData[];
}

export interface TableTheme {
  num: number;
  badgeClass: string;
  accentTextClass: string;
  cardBorderClass: string;
  rowTintClass: string;
  headerTintClass: string;
  ringClass: string;
}
