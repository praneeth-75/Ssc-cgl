export type CalcOperation =
  | 'addition'
  | 'subtraction'
  | 'multiplication'
  | 'division'
  | 'squares'
  | 'cubes';

export type CalcMode = 'mixed' | CalcOperation;

export type CalcDifficulty = 'easy' | 'medium' | 'hard';

export interface CalcOperationMeta {
  id: CalcOperation;
  label: string;
  shortLabel: string;
  symbol: string;
  ranges: Record<CalcDifficulty, string>;
}

export interface CalcDifficultyMeta {
  id: CalcDifficulty;
  label: string;
  desc: string;
}

export interface CalcQuestion {
  id: string;
  op: CalcOperation;
  difficulty: CalcDifficulty;
  expression: string;
  answer: number;
  options: [number, number, number, number];
  correctIndex: 0 | 1 | 2 | 3;
  shortcut: string;
}

export const CALC_OPERATIONS: CalcOperationMeta[] = [
  {
    id: 'addition',
    label: 'Addition',
    shortLabel: 'Add',
    symbol: '+',
    ranges: {
      easy: '2-digit + 2-digit',
      medium: '3-digit + 2/3-digit',
      hard: '4-digit & 3-term sums',
    },
  },
  {
    id: 'subtraction',
    label: 'Subtraction',
    shortLabel: 'Sub',
    symbol: '−',
    ranges: {
      easy: '2-digit − 2-digit',
      medium: '3-digit − 2/3-digit',
      hard: '4-digit − 3/4-digit',
    },
  },
  {
    id: 'multiplication',
    label: 'Multiplication',
    shortLabel: 'Mul',
    symbol: '×',
    ranges: {
      easy: 'Tables (2–15)',
      medium: '11–29 × 11–25',
      hard: '2-digit × 2-digit',
    },
  },
  {
    id: 'division',
    label: 'Division',
    shortLabel: 'Div',
    symbol: '÷',
    ranges: {
      easy: 'Exact ÷ (2–12)',
      medium: 'Exact ÷ (6–20)',
      hard: 'Exact ÷ (12–35)',
    },
  },
  {
    id: 'squares',
    label: 'Squares',
    shortLabel: 'n²',
    symbol: 'n²',
    ranges: {
      easy: '1² to 20²',
      medium: '11² to 40²',
      hard: '31² to 99²',
    },
  },
  {
    id: 'cubes',
    label: 'Cubes',
    shortLabel: 'n³',
    symbol: 'n³',
    ranges: {
      easy: '1³ to 10³',
      medium: '6³ to 20³',
      hard: '11³ to 30³',
    },
  },
];

export const CALC_DIFFICULTIES: CalcDifficultyMeta[] = [
  { id: 'easy', label: 'Easy', desc: 'Warm-up speed' },
  { id: 'medium', label: 'Medium', desc: 'SSC Tier-1 level' },
  { id: 'hard', label: 'Hard', desc: 'SSC Tier-2 level' },
];

const randInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffle = <T,>(arr: T[]): T[] => {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

function buildAddition(difficulty: CalcDifficulty): {
  expression: string;
  answer: number;
  shortcut: string;
} {
  if (difficulty === 'easy') {
    const a = randInt(12, 99);
    const b = randInt(11, 99);
    const tens = Math.floor(b / 10) * 10;
    const ones = b % 10;
    return {
      expression: `${a} + ${b}`,
      answer: a + b,
      shortcut: `Split and add left-to-right: ${a} + ${tens} = ${a + tens}, then + ${ones} = ${a + b}.`,
    };
  }
  if (difficulty === 'medium') {
    const a = randInt(125, 899);
    const b = randInt(65, 699);
    const hundreds = Math.floor(b / 100) * 100;
    const rem = b % 100;
    return {
      expression: `${a} + ${b}`,
      answer: a + b,
      shortcut: `Add hundreds first: ${a} + ${hundreds} = ${a + hundreds}, then + ${rem} = ${a + b}.`,
    };
  }
  // Hard: alternate between 3-term 3-digit sum and 4-digit sum
  if (Math.random() < 0.45) {
    const a = randInt(145, 795);
    const b = randInt(135, 685);
    const c = randInt(115, 595);
    const sum = a + b + c;
    return {
      expression: `${a} + ${b} + ${c}`,
      answer: sum,
      shortcut: `Group hundreds (${Math.floor(a / 100) + Math.floor(b / 100) + Math.floor(c / 100)}00), tens (${(Math.floor((a % 100) / 10) + Math.floor((b % 100) / 10) + Math.floor((c % 100) / 10)) * 10}), and ones (${(a % 10) + (b % 10) + (c % 10)}).`,
    };
  }
  const a = randInt(1250, 8999);
  const b = randInt(750, 7999);
  return {
    expression: `${a} + ${b}`,
    answer: a + b,
    shortcut: `Round to the nearest hundred/thousand first, then adjust the difference to reach ${a + b}.`,
  };
}

function buildSubtraction(difficulty: CalcDifficulty): {
  expression: string;
  answer: number;
  shortcut: string;
} {
  if (difficulty === 'easy') {
    const b = randInt(11, 49);
    const a = randInt(b + 10, 99);
    const ans = a - b;
    return {
      expression: `${a} − ${b}`,
      answer: ans,
      shortcut: `Count up from ${b} to ${a}, or subtract ${Math.floor(b / 10) * 10} then ${b % 10}.`,
    };
  }
  if (difficulty === 'medium') {
    const b = randInt(48, 499);
    const a = randInt(b + 65, 989);
    const ans = a - b;
    const roundUp = Math.ceil(b / 100) * 100;
    const diff = roundUp - b;
    return {
      expression: `${a} − ${b}`,
      answer: ans,
      shortcut:
        diff > 0 && diff <= 35
          ? `Subtract ${roundUp} (${a - roundUp}), then add back ${diff} = ${ans}.`
          : `Subtract left-to-right: hundreds, tens, then ones to get ${ans}.`,
    };
  }
  const b = randInt(425, 4999);
  const a = randInt(b + 550, 9899);
  const ans = a - b;
  return {
    expression: `${a} − ${b}`,
    answer: ans,
    shortcut: `Bridge via the next round hundred above ${b}, or check the unit digit (${a % 10} − ${b % 10} mod 10 = ${ans % 10}).`,
  };
}

function buildMultiplication(difficulty: CalcDifficulty): {
  expression: string;
  answer: number;
  shortcut: string;
} {
  if (difficulty === 'easy') {
    const a = randInt(3, 15);
    const b = randInt(3, 12);
    return {
      expression: `${a} × ${b}`,
      answer: a * b,
      shortcut: `Split into known tables: (${a} × ${Math.floor(b / 2) || 1}) + (${a} × ${b - (Math.floor(b / 2) || 1)}) = ${a * b}.`,
    };
  }
  if (difficulty === 'medium') {
    const a = randInt(11, 29);
    const b = randInt(11, 25);
    const tens = Math.floor(b / 10) * 10;
    const ones = b % 10;
    const shortcut =
      a === 11 || b === 11
        ? `×11 trick: multiply by 10 and add the number itself to get ${a * b}.`
        : b === 25
          ? `×25 trick: divide ${a} by 4 and multiply by 100 = ${a * b}.`
          : `Distributive split: (${a} × ${tens}) + (${a} × ${ones}) = ${a * tens} + ${a * ones} = ${a * b}.`;
    return {
      expression: `${a} × ${b}`,
      answer: a * b,
      shortcut,
    };
  }
  const a = randInt(16, 98);
  const b = randInt(13, 94);
  const roundA = Math.round(a / 10) * 10;
  const deltaA = a - roundA;
  return {
    expression: `${a} × ${b}`,
    answer: a * b,
    shortcut:
      Math.abs(deltaA) <= 3 && deltaA !== 0
        ? `Near-round trick: (${roundA} × ${b}) ${deltaA > 0 ? '+' : '−'} (${Math.abs(deltaA)} × ${b}) = ${a * b}.`
        : `Cross-multiply (Urdhva Tiryak) or split ${a} × (${Math.floor(b / 10) * 10} + ${b % 10}) = ${a * b}.`,
  };
}

function buildDivision(difficulty: CalcDifficulty): {
  expression: string;
  answer: number;
  shortcut: string;
} {
  let divisor: number;
  let quotient: number;
  if (difficulty === 'easy') {
    divisor = randInt(2, 12);
    quotient = randInt(3, 15);
  } else if (difficulty === 'medium') {
    divisor = randInt(6, 20);
    quotient = randInt(7, 32);
  } else {
    divisor = randInt(12, 35);
    quotient = randInt(14, 68);
  }
  const dividend = divisor * quotient;
  const qTens = Math.floor(quotient / 10) * 10;
  const qOnes = quotient % 10;
  return {
    expression: `${dividend} ÷ ${divisor}`,
    answer: quotient,
    shortcut:
      qTens > 0
        ? `Split dividend: ${divisor} × ${qTens} = ${divisor * qTens}; remainder ${dividend - divisor * qTens} ÷ ${divisor} = ${qOnes} → ${quotient}.`
        : `Recall table of ${divisor}: ${divisor} × ${quotient} = ${dividend}.`,
  };
}

function squareShortcut(n: number): string {
  const ans = n * n;
  if (n % 10 === 5) {
    const t = Math.floor(n / 10);
    return `Ends in 5 trick: ${t} × ${t + 1} = ${t * (t + 1)}, then append 25 → ${ans}.`;
  }
  if (n >= 35 && n <= 65) {
    const d = n - 50;
    const prefix = 25 + d;
    return `Base-50 trick: (25 ${d >= 0 ? '+' : '−'} ${Math.abs(d)}) | ${d}² = ${prefix} and ${d * d} → ${ans}.`;
  }
  if (n >= 75 && n <= 99) {
    const d = 100 - n;
    return `Base-100 trick: (${n} − ${d}) | ${d}² = ${n - d} and ${d * d} → ${ans}.`;
  }
  if (n >= 11 && n <= 30) {
    return `Memorize 1–30 squares for SSC speed. Check: (${Math.floor(n / 10) * 10} + ${n % 10})² = ${ans}.`;
  }
  const a = Math.floor(n / 10) * 10;
  const b = n % 10;
  return `Identity (a+b)²: ${a}² + 2(${a})(${b}) + ${b}² = ${a * a} + ${2 * a * b} + ${b * b} = ${ans}.`;
}

function buildSquare(difficulty: CalcDifficulty): {
  expression: string;
  answer: number;
  shortcut: string;
} {
  let n: number;
  if (difficulty === 'easy') {
    n = randInt(2, 20);
  } else if (difficulty === 'medium') {
    n = randInt(11, 40);
  } else {
    n = randInt(31, 99);
  }
  return {
    expression: `${n}²`,
    answer: n * n,
    shortcut: squareShortcut(n),
  };
}

function cubeShortcut(n: number): string {
  const ans = n * n * n;
  if (n <= 12) {
    return `Memorize 1–15 cubes for SSC speed: ${n} × ${n} = ${n * n}, × ${n} = ${ans}.`;
  }
  if (n % 10 === 0) {
    const t = n / 10;
    return `Cube ${t} (= ${t * t * t}) and append 000 → ${ans}.`;
  }
  const unit = n % 10;
  const lastDigit = (unit * unit * unit) % 10;
  return `Use ${n}² × ${n} = ${n * n} × ${n} = ${ans}. Notice unit digit of ${unit}³ is ${lastDigit}.`;
}

function buildCube(difficulty: CalcDifficulty): {
  expression: string;
  answer: number;
  shortcut: string;
} {
  let n: number;
  if (difficulty === 'easy') {
    n = randInt(2, 10);
  } else if (difficulty === 'medium') {
    n = randInt(6, 20);
  } else {
    n = randInt(11, 30);
  }
  return {
    expression: `${n}³`,
    answer: n * n * n,
    shortcut: cubeShortcut(n),
  };
}

function generateDistractors(
  answer: number,
  op: CalcOperation,
  difficulty: CalcDifficulty
): number[] {
  const set = new Set<number>([answer]);
  const candidates: number[] = [];

  if (op === 'squares') {
    const root = Math.round(Math.sqrt(answer));
    candidates.push(
      (root - 1) * (root - 1),
      (root + 1) * (root + 1),
      answer + 10,
      answer - 10,
      answer + 20,
      answer - 20,
      answer + 100,
      answer - 100,
      answer + 2,
      answer - 2
    );
  } else if (op === 'cubes') {
    const root = Math.round(Math.cbrt(answer));
    candidates.push(
      (root - 1) ** 3,
      (root + 1) ** 3,
      answer + 10,
      answer - 10,
      answer + 100,
      answer - 100,
      answer + 30,
      answer - 30,
      answer + 200,
      answer - 200,
      answer + 60,
      answer - 60
    );
  } else if (op === 'division') {
    candidates.push(
      answer + 1,
      answer - 1,
      answer + 2,
      answer - 2,
      answer + 3,
      answer - 3,
      answer + 10,
      answer - 10
    );
  } else if (op === 'multiplication') {
    const mag = difficulty === 'hard' ? 100 : 10;
    candidates.push(
      answer + 10,
      answer - 10,
      answer + 20,
      answer - 20,
      answer + mag,
      answer - mag,
      answer + 2,
      answer - 2,
      answer + 4,
      answer - 4
    );
  } else {
    // addition / subtraction: mix same unit digit & close deltas
    candidates.push(
      answer + 10,
      answer - 10,
      answer + 20,
      answer - 20,
      answer + 1,
      answer - 1,
      answer + 2,
      answer - 2,
      answer + (difficulty === 'hard' ? 100 : 8),
      answer - (difficulty === 'hard' ? 100 : 8)
    );
  }

  for (const c of shuffle(candidates)) {
    if (c > 0 && Number.isInteger(c) && !set.has(c)) {
      set.add(c);
      if (set.size === 4) break;
    }
  }

  let fallbackOffset = 1;
  while (set.size < 4) {
    const up = answer + fallbackOffset * (op === 'division' ? 1 : 10);
    const down = answer - fallbackOffset * (op === 'division' ? 1 : 10);
    if (up > 0 && !set.has(up)) set.add(up);
    if (set.size < 4 && down > 0 && !set.has(down)) set.add(down);
    fallbackOffset++;
  }

  return Array.from(set).filter((v) => v !== answer).slice(0, 3);
}

export function generateCalcQuestion(
  op: CalcOperation,
  difficulty: CalcDifficulty,
  seq: number
): CalcQuestion {
  let built: { expression: string; answer: number; shortcut: string };
  switch (op) {
    case 'addition':
      built = buildAddition(difficulty);
      break;
    case 'subtraction':
      built = buildSubtraction(difficulty);
      break;
    case 'multiplication':
      built = buildMultiplication(difficulty);
      break;
    case 'division':
      built = buildDivision(difficulty);
      break;
    case 'squares':
      built = buildSquare(difficulty);
      break;
    case 'cubes':
      built = buildCube(difficulty);
      break;
  }

  const distractors = generateDistractors(built.answer, op, difficulty);
  const allOptions = shuffle([built.answer, ...distractors]) as [
    number,
    number,
    number,
    number,
  ];
  const correctIndex = allOptions.indexOf(built.answer) as 0 | 1 | 2 | 3;

  return {
    id: `${op}-${difficulty}-${seq}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    op,
    difficulty,
    expression: built.expression,
    answer: built.answer,
    options: allOptions,
    correctIndex,
    shortcut: built.shortcut,
  };
}

export function generateCalcBatch(
  mode: CalcMode,
  difficulty: CalcDifficulty,
  count: number
): CalcQuestion[] {
  const allOps: CalcOperation[] = CALC_OPERATIONS.map((o) => o.id);
  const opsSequence: CalcOperation[] = [];

  if (mode === 'mixed') {
    while (opsSequence.length < count) {
      opsSequence.push(...shuffle(allOps));
    }
  } else {
    for (let i = 0; i < count; i++) opsSequence.push(mode);
  }

  const seenExpressions = new Set<string>();
  const questions: CalcQuestion[] = [];

  for (let i = 0; i < count; i++) {
    const op = opsSequence[i];
    let q = generateCalcQuestion(op, difficulty, i);
    // Avoid immediate duplicate prompts within the same sprint
    for (let attempt = 0; attempt < 6 && seenExpressions.has(q.expression); attempt++) {
      q = generateCalcQuestion(op, difficulty, i + attempt * 100);
    }
    seenExpressions.add(q.expression);
    questions.push(q);
  }

  return questions;
}
