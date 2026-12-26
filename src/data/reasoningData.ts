import { FormulaSection } from './types';

export const REASONING_SECTIONS: FormulaSection[] = [
  {
    id: 'reasoning-verbal-logic',
    number: '01',
    title: 'Verbal & Logical Reasoning',
    subtitle: 'Alphabet positions, series, coding-decoding, syllogism, blood relations, directions & ranking',
    category: 'reas-verbal',
    cards: [
      {
        id: 'reas-alphabet-ejoty',
        title: 'Alphabet Positions, EJOTY & Opposite Pairs',
        level: 'Basics',
        tags: ['alphabet', 'ejoty', 'opposite', 'coding', 'decoding', 'letter series', 'position'],
        formulas: [
          { label: 'EJOTY Anchor Positions', formula: 'E = 5 · J = 10 · O = 15 · T = 20 · Y = 25' },
          { label: 'Opposite Letter Formula', formula: 'Left Rank + Right Rank = 27  (so Opposite = 27 − Pos)' },
          { label: 'Key Opposite Mnemonics', formula: 'A–Z (Azad) · B–Y (Boy) · C–X (Crux) · D–W (Dew) · E–V (EV) · F–U (Fun)' },
          { label: 'Second Half Opposites', formula: 'G–T (GT Rd) · H–S (HS) · I–R (IR) · J–Q (JQ) · K–P (KP) · L–O (LO) · M–N (MN)' },
        ],
        back: {
          example: {
            problem: 'If CAT = 24 and DOG = 26, find the code for EXAM.',
            steps: [
              'Sum letter positions: E(5) + X(24) + A(1) + M(13).',
              '5 + 24 + 1 + 13 = 43.',
            ],
            answer: '43',
          },
          shortcuts: [
            'Check 3 coding patterns first: (1) direct sum, (2) opposite sum (27 − pos), (3) +k/−k uniform shift.',
            'For middle letter between pos a and b: (a + b) / 2.',
            'Remember CFILORUX = multiples of 3 (3, 6, 9, 12, 15, 18, 21, 24) for lightning speed.',
          ],
        },
      },
      {
        id: 'reas-number-series',
        title: 'Number Series & Missing Number Patterns',
        level: 'Tier-1',
        tags: ['number series', 'missing number', 'difference', 'double diff', 'squares', 'cubes', 'prime'],
        formulas: [
          { label: 'Slow Steady Growth', formula: 'Check 1st Difference → 2nd Difference (AP / squares / odd nums)' },
          { label: 'Rapid Steep Growth', formula: 'Check ×k ± c, ×n + n, or n² ± n / n³ ± n' },
          { label: 'Up–Down Alternating', formula: 'Split into two interleaved series (odd places & even places)' },
          { label: 'Special Anchor Sequences', formula: 'Primes (2,3,5,7,11,13) · n²−1 · n³−n (0,6,24,60,120,210)' },
        ],
        back: {
          example: {
            problem: 'Find next term: 0, 6, 24, 60, 120, ?',
            steps: [
              'Spot n³ − n pattern: 1³−1=0, 2³−2=6, 3³−3=24, 4³−4=60, 5³−5=120.',
              'Next term = 6³ − 6 = 216 − 6 = 210.',
            ],
            answer: '210',
          },
          shortcuts: [
            'Memorize n³ ± n (0, 6, 24, 60, 120, 210, 336) and n² ± n (2, 6, 12, 20, 30, 42, 56, 72).',
            'If a series starts with "X, X/2 or X, X, 1.5X, 3X…", think decimal multipliers (×0.5, ×1, ×1.5, ×2).',
            'Never stare longer than 25 seconds — skip and return fresh!',
          ],
        },
      },
      {
        id: 'reas-syllogism',
        title: 'Syllogism (Venn & 100–50 Rules)',
        level: 'Tier-1',
        tags: ['syllogism', 'venn', 'all', 'some', 'no', 'either or', 'possibility'],
        formulas: [
          { label: 'Statement Income (100–50)', formula: 'All A are B (100, 50) · Some A are B (50, 50) · No A is B (100, 100)' },
          { label: 'Some A are NOT B', formula: 'Subject = 50  ·  Predicate = 100' },
          { label: 'Two-Statement Join Rules', formula: '(+)+(+) → (+) · (+)+(−) → (−) · (−)+(−) → No definite conclusion' },
          { label: 'Middle Term Rule', formula: 'Common term must have value 100 in at least ONE statement' },
          { label: 'Either–Or Condition', formula: 'Same terms + 1 (+) & 1 (−) + Both individually false (Some/No or Some/Some not)' },
        ],
        back: {
          example: {
            problem: 'Statements: All pens are books. Some books are bags. Conclusion: Some pens are bags?',
            steps: [
              'Common term "books" has value 50 in Statement 1 and 50 in Statement 2.',
              'Neither reaches 100 ⇒ no definite link between pens and bags.',
            ],
            answer: 'Does NOT follow (only a possibility)',
          },
          shortcuts: [
            'Income ≥ Expense rule: a term worth 50 in a statement can NEVER become 100 ("All"/"No") in a conclusion.',
            'In "All A are B", the reverse "Some B are A" is always true — "All B are A" is false.',
            'Draw the minimum-overlap Venn diagram to double-check tough negative conclusions in 5 seconds.',
          ],
        },
      },
      {
        id: 'reas-blood-direction',
        title: 'Blood Relations & Direction Sense',
        level: 'Tier-1',
        tags: ['blood relation', 'direction', 'shadow', 'pythagoras', 'family tree', 'north', 'east'],
        formulas: [
          { label: 'Family Tree Symbols', formula: 'Male (+) · Female (−) · Spouse (=) · Sibling (—) · Generation (│)' },
          { label: 'Direction Turns (Facing North)', formula: 'Right = +90° Clockwise (East) · Left = −90° Anti-clockwise (West)' },
          { label: 'Net Rotation Shortcut', formula: 'Subtract Total Left° from Total Right° before turning once!' },
          { label: 'Shadow Rule (Sun)', formula: 'Morning (Sun East → Shadow West) · Evening (Sun West → Shadow East)' },
          { label: 'Shortest Distance', formula: 'Combine N–S & E–W nets, then apply √(Δx² + Δy²)' },
        ],
        back: {
          example: {
            problem: 'A walks 3 km N, turns right 4 km, turns left 0 km. Shortest distance from start?',
            steps: [
              'Net North = 3 km, Net East = 4 km.',
              'Distance = √(3² + 4²) = 5 km (North-East).',
            ],
            answer: '5 km North-East',
          },
          shortcuts: [
            'Morning shadow to your LEFT ⇒ you are facing NORTH. Right ⇒ facing SOUTH.',
            'In "pointing to a photo", ALWAYS start decoding from "MY" backwards to the person.',
            'Never assume gender from a person’s name (e.g., Kiran/Suman) unless explicitly stated.',
          ],
        },
      },
      {
        id: 'reas-order-ranking',
        title: 'Order, Ranking & Seating Arrangement',
        level: 'Tier-2',
        tags: ['ranking', 'order', 'seating', 'row', 'total', 'overlap', 'left', 'right', 'circle'],
        formulas: [
          { label: 'Total Persons in a Row', formula: 'Total = Left Rank + Right Rank − 1' },
          { label: 'Rank from Other End', formula: 'Other Rank = (Total + 1) − Given Rank' },
          { label: 'Maximum Total (Non-Overlap)', formula: 'Max = L + R + Between' },
          { label: 'Minimum Total (Overlap)', formula: 'Min = (L + R) − Between − 2' },
          { label: 'Position Interchange', formula: 'Total = New Pos(A) + Old Pos(B) − 1 · Between = |New(A) − Old(A)| − 1' },
        ],
        back: {
          example: {
            problem: 'Ravi is 14th from the left and 17th from the right. How many students are in the row?',
            steps: [
              'Apply Total = L + R − 1.',
              'Total = 14 + 17 − 1 = 30.',
            ],
            answer: '30 students',
          },
          shortcuts: [
            'Circular seating: facing CENTER ⇒ Right = Anti-clockwise, Left = Clockwise. Facing OUT ⇒ reversed!',
            'In a row facing North, start with definite-end clues ("sits at extreme right") first.',
            'Always check Overlap Min condition when Between < min(L, R) − 1.',
          ],
        },
      },
    ],
  },
  {
    id: 'reasoning-analytical-math',
    number: '02',
    title: 'Analytical & Mathematical Reasoning',
    subtitle: 'Clocks, calendars, dice, counting figures, BODMAS & Venn diagram shortcuts',
    category: 'reas-analytical',
    cards: [
      {
        id: 'reas-clock-formulas',
        title: 'Clock Angles, Coincide & Mirror Time',
        level: 'Tier-1',
        tags: ['clock', 'angle', 'mirror', 'water', 'coincide', 'opposite', 'right angle'],
        formulas: [
          { label: 'Angle between Hands (H : M)', formula: 'θ = |30H − (11/2)M|   (Reflex = 360° − θ)' },
          { label: 'Mirror Image Time', formula: 'Subtract from 11:60  (or 23:60 for 12:xx)' },
          { label: 'Water Image Time', formula: 'Subtract from 18:30  (or 17:90 if M > 30)' },
          { label: 'Hands Coincide (0°)', formula: '11 times in 12 hrs · 22 times in 24 hrs' },
          { label: 'Opposite (180°) / Right Angle (90°)', formula: '180°: 11/12h (22/24h) · 90°: 22/12h (44/24h)' },
        ],
        back: {
          example: {
            problem: 'Find the angle between the hour and minute hands at 3:40.',
            steps: [
              'θ = |30(3) − (11/2)(40)| = |90 − 220|.',
              '= 130°.',
            ],
            answer: '130°',
          },
          shortcuts: [
            'Exact hand speeds: Minute hand = 6°/min · Hour hand = 0.5°/min · Relative speed = 5.5°/min.',
            '1:5 ratio clock shortcut (e.g. 4:20, 5:25): angle is simply M / 2 degrees!',
            '1:4 ratio clock shortcut (e.g. 4:16, 6:24): angle is simply 2M degrees!',
          ],
        },
      },
      {
        id: 'reas-calendar-codes',
        title: 'Calendar Odd Days & Leap Year Rules',
        level: 'Tier-2',
        tags: ['calendar', 'odd days', 'leap year', 'century', 'repeat', 'day of week'],
        formulas: [
          { label: 'Odd Days (Remainder ÷ 7)', formula: 'Normal yr (365) = 1 · Leap yr (366) = 2' },
          { label: 'Century Odd Days', formula: '100 yrs = 5 · 200 yrs = 3 · 300 yrs = 1 · 400 yrs = 0' },
          { label: 'Leap Year Check', formula: 'Non-century ÷ 4  ·  Century year (1900, 2000) ÷ 400' },
          { label: 'Day Code (Odd Days)', formula: '0=Sun · 1=Mon · 2=Tue · 3=Wed · 4=Thu · 5=Fri · 6=Sat' },
          { label: 'Calendar Repetition Shortcut', formula: 'LY: +28 · LY+1: +6 · LY+2 or LY+3: +11 yrs' },
        ],
        back: {
          example: {
            problem: 'If 1st January 2023 was Sunday, what day was 1st January 2025?',
            steps: [
              '2023 is normal (+1 odd day) → 1 Jan 2024 = Monday.',
              '2024 is a leap year (+2 odd days) → 1 Jan 2025 = Wednesday.',
            ],
            answer: 'Wednesday',
          },
          shortcuts: [
            '1900 is NOT a leap year (not ÷ 400), while 2000 IS a leap year!',
            'Same calendar months in normal year: Jan–Oct, Apr–Jul, Feb–Mar–Nov, Sep–Dec.',
            'Year repeats: divide year by 4 → rem 0: +28, rem 1: +6, rem 2/3: +11.',
          ],
        },
      },
      {
        id: 'reas-counting-figures',
        title: 'Counting Figures Shortcuts',
        level: 'Tier-1',
        tags: ['counting figures', 'triangles', 'squares', 'rectangles', 'shortcut'],
        formulas: [
          { label: 'Δ Divided from Apex (n parts)', formula: 'Triangles = n(n + 1) / 2   (× h horizontal bases)' },
          { label: 'Square with Diagonals (k parts)', formula: 'Triangles = 2 × k   (4 parts → 8, 8 parts → 16)' },
          { label: 'Triangles inside Δ (n sides)', formula: 'n=2→5 · n=3→13 · n=4→27 · n=5→48' },
          { label: 'Squares in n × n Grid', formula: 'Σk² = n(n + 1)(2n + 1) / 6' },
          { label: 'Rectangles in m × n Grid', formula: '[m(m + 1) / 2] × [n(n + 1) / 2]' },
        ],
        back: {
          example: {
            problem: 'How many squares are on a standard 8 × 8 chessboard (total of all sizes)?',
            steps: [
              'Use Σk² for n = 8: 8 × 9 × 17 / 6.',
              '= 1224 / 6 = 204 squares.',
            ],
            answer: '204 squares',
          },
          shortcuts: [
            'In non-square m × n grid, add products stepping down until either side hits 1: e.g. 3×4 + 2×3 + 1×2 = 20 squares.',
            'Memorize symmetric layered triangle counts: 1→1, 2→5, 3→13, 4→27, 5→48 (saves a full minute!).',
            'When two diagonal squares touch side-by-side, add +2 hidden junction triangles!',
          ],
        },
      },
      {
        id: 'reas-dice-rules',
        title: 'Dice & Cube Opposite Face Rules',
        level: 'Tier-1',
        tags: ['dice', 'cube', 'opposite', 'open dice', 'standard dice', 'adjacent'],
        formulas: [
          { label: 'Standard Dice', formula: 'Opposite faces ALWAYS sum to 7 (1↔6, 2↔5, 3↔4)' },
          { label: 'One Common Face Rule', formula: 'Start at common face → rotate CLOCKWISE in both → align opposites' },
          { label: 'Two Common Faces Rule', formula: 'The remaining two uncommon faces are ALWAYS opposite each other' },
          { label: 'Open Dice Strip', formula: 'Alternate faces along a straight line are opposite (skip 1 box)' },
          { label: 'Painted Cube (cut n³)', formula: '3-face: 8 · 2-face: 12(n−2) · 1-face: 6(n−2)² · 0-face: (n−2)³' },
        ],
        back: {
          example: {
            problem: 'A 4×4×4 painted cube is cut into 64 unit cubes. How many have exactly 2 faces painted?',
            steps: [
              'Here n = 4. Two-face cubes sit along the 12 edges (excluding corners).',
              '12 × (n − 2) = 12 × (4 − 2) = 24.',
            ],
            answer: '24 unit cubes',
          },
          shortcuts: [
            'Rule of elimination: two numbers visible on the SAME view can NEVER be opposite each other.',
            'Sum of 3-face, 2-face, 1-face, 0-face painted cubes must ALWAYS equal n³.',
            'If a face is adjacent to 4 other faces across views, the 6th remaining face is its opposite.',
          ],
        },
      },
      {
        id: 'reas-bodmas-analogy',
        title: 'Mathematical Operations (VBODMAS) & Analogy',
        level: 'Basics',
        tags: ['bodmas', 'vbodmas', 'symbol swap', 'analogy', 'odd one out', 'equation'],
        formulas: [
          { label: 'Strict Priority Order', formula: 'Vinculum (bar) → Bracket → Of → ÷ → × → + → −' },
          { label: 'Symbol Interchange Tip', formula: 'Check ÷ options FIRST — result must divide cleanly into an integer' },
          { label: 'Word Analogy Types', formula: 'Tool–Action · Country–Capital/Currency · Unit–Quantity · Study–Subject' },
          { label: 'Number Analogy Priority', formula: 'Prime > Cube > Square > Multiply/Add > Digit Sum' },
        ],
        back: {
          example: {
            problem: 'Test quickly: which sign swap fixes 12 + 4 ÷ 2 − 3 = 11?',
            steps: [
              'Keep ÷ where it produces an integer (4 ÷ 2 = 2).',
              'Already 12 + 2 − 3 = 11 — no swap needed (or swap + & − check).',
            ],
            answer: 'Always evaluate ÷ first to eliminate fractional options',
          },
          shortcuts: [
            'When an option yields a non-terminating fraction and the RHS is an integer, eliminate it immediately!',
            'Check last two digits / unit digit to pick among close multiplication options.',
            'Odd-one-out on 3-digit numbers: check divisibility by 3, 7, 11 or whether sum of digits matches.',
          ],
        },
      },
    ],
  },
];
