export interface SolvedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface CardBackContent {
  example: SolvedExample;
  shortcuts: string[];
}

// Verified solved examples and SSC CGL exam shortcut tricks keyed by FormulaCardData.id
export const FORMULA_BACK_CONTENT: Record<string, CardBackContent> = {
  // 01. Speed Basics & Number System
  'frac-pct-table': {
    example: {
      problem: 'Find 37.5% of 640 + 16.67% of 360.',
      steps: [
        'Convert to fractions: 37.5% = 3/8 and 16.67% = 1/6.',
        '(3/8) × 640 = 240  and  (1/6) × 360 = 60.',
        'Add both values: 240 + 60 = 300.',
      ],
      answer: '300',
    },
    shortcuts: [
      'Split tough % like 58.33% = 50% + 8.33% = 1/2 + 1/12 = 7/12.',
      'Spot the 1/9 family (11.11% multiples) and 1/11 family (9.09% multiples) instantly.',
      'For A% of B, swap freely: 64% of 25 = 25% of 64 = 16.',
    ],
  },
  'squares-cubes-ref': {
    example: {
      problem: 'Find √(2197^(2/3)) + 29² − 18².',
      steps: [
        'Recognize 2197 = 13³, so 2197^(2/3) = 13² = 169; √169 = 13.',
        'Use a² − b² = (a+b)(a−b): 29² − 18² = (29+18)(29−18) = 47 × 11 = 517.',
        'Add: 13 + 517 = 530.',
      ],
      answer: '530',
    },
    shortcuts: [
      'Square of numbers ending in 5: n5² = n(n+1) followed by 25 (e.g., 75² = 5625).',
      'Near 50: (50 ± k)² = (25 ± k) | k² (e.g., 47² = 22 | 09 = 2209).',
      'Cube root check: last digit 2↔8 and 3↔7 swap; 1, 4, 5, 6, 9, 0 stay same.',
    ],
  },
  'sum-first-n-terms': {
    example: {
      problem: 'Find the average of squares of first 15 natural numbers.',
      steps: [
        'Sum Σn² = n(n+1)(2n+1)/6, so Average = (n+1)(2n+1)/6.',
        'Substitute n = 15: (16 × 31) / 6 = 496 / 6.',
        'Simplify: 248 / 3 = 82⅔.',
      ],
      answer: '82⅔ (82.67)',
    },
    shortcuts: [
      'Sum of first n odd numbers is always n² — no multiplication needed.',
      'Average of first n natural = (n+1)/2; first n even = n+1; first n odd = n.',
      'If a series starts from k instead of 1, compute Sum(1..n) − Sum(1..k−1).',
    ],
  },
  'divisibility-rules': {
    example: {
      problem: 'If the 7-digit number 4x573y2 is divisible by 72, find (x + y) minimum.',
      steps: [
        '72 = 8 × 9 (co-prime). For 8: last 3 digits 3y2 ÷ 8 ⇒ y = 1, 5, or 9.',
        'For minimum (x + y), test y = 1: digit sum = 4+x+5+7+3+1+2 = 22 + x.',
        'Next multiple of 9 after 22 is 27 ⇒ x = 5. Check 5 + 1 = 6.',
      ],
      answer: '6 (with x = 5, y = 1)',
    },
    shortcuts: [
      'For 8, if the hundreds digit is odd, add 4 to the last 2 digits; check ÷ 8.',
      'Split 88 into (8, 11), 72 into (8, 9), 99 into (9, 11) — always check 8 first.',
      'Any 6-digit repeat abcabc is divisible by 7, 11, 13, and 1001.',
    ],
  },
  'division-algorithm-remainders': {
    example: {
      problem: 'Find the remainder when 2^60 is divided by 7.',
      steps: [
        'Since 2³ = 8 ≡ 1 (mod 7), rewrite 2^60 = (2³)^20.',
        'Substitute 2³ ≡ 1: (1)^20 ≡ 1 (mod 7).',
      ],
      answer: '1',
    },
    shortcuts: [
      'Always look for a power giving remainder +1 or −1; (−1)^even = +1, (−1)^odd = −1.',
      'For negative remainder −r divided by d, final positive remainder = d − r.',
      'Fermat shortcut: a^(p−1) ÷ p always leaves remainder 1 if p is prime and p ∤ a.',
    ],
  },
  'hcf-lcm-properties': {
    example: {
      problem: 'HCF and LCM of two numbers are 12 and 240. If one is 48, find the other.',
      steps: [
        'Use HCF × LCM = a × b.',
        '12 × 240 = 48 × b ⇒ b = 2880 / 48.',
        'b = 60.',
      ],
      answer: '60',
    },
    shortcuts: [
      'Count valid pairs given HCF = h & Sum = S: find co-prime pairs (x, y) with x + y = S/h.',
      'Always check difference between adjacent numbers first to estimate HCF fast.',
      'For "bells tolling together", always take LCM of the individual intervals.',
    ],
  },
  'ap-gp-hp': {
    example: {
      problem: 'Find the sum of all 2-digit numbers divisible by 7.',
      steps: [
        'Series: 14, 21, 28, …, 98 (a = 14, l = 98, d = 7).',
        'Number of terms n = [(98 − 14) / 7] + 1 = 12 + 1 = 13.',
        'Sum = (13 / 2) × (14 + 98) = 13 × 56 = 728.',
      ],
      answer: '728',
    },
    shortcuts: [
      'For odd number of AP terms, Sum = n × Middle Term (saves half the work!).',
      'If a, b, c are in AP, take them as (m − d), m, (m + d) to cancel d quickly.',
      'AM ≥ GM lets you spot minimum values like x + 1/x ≥ 2 without calculus.',
    ],
  },
  'factors-unit-digit-zeroes': {
    example: {
      problem: 'Find the total number of factors and trailing zeroes in 120! (zeroes) & 360 (factors).',
      steps: [
        '360 = 2³ × 3² × 5¹ ⇒ Total factors = (3+1)(2+1)(1+1) = 4 × 3 × 2 = 24.',
        'Trailing zeroes in 120! = ⌊120/5⌋ + ⌊120/25⌋ = 24 + 4 = 28.',
      ],
      answer: '24 factors; 28 trailing zeroes',
    },
    shortcuts: [
      'Odd factors: ignore the power of 2 completely, multiply (b+1)(c+1)….',
      'Even factors: Total − Odd (or multiply power of 2 without +1).',
      'To find unit digit of a^n, divide n by 4; if remainder = 0, use exponent 4.',
    ],
  },

  // 02. Percentage, Profit & Loss, Discount
  'percentage-core': {
    example: {
      problem: 'Petrol price rises by 25%. By what % must consumption be reduced to keep spend same?',
      steps: [
        'Use constant expenditure formula: Reduction = [R / (100 + R)] × 100%.',
        '= [25 / 125] × 100% = (1/5) × 100% = 20%.',
      ],
      answer: '20%',
    },
    shortcuts: [
      'Ratio method: Price 4 → 5, so Consumption 5 → 4 ⇒ 1/5 = 20% decrease.',
      'For 3 successive changes (e.g. +10%, +20%, −10%), multiply ratios: 11/10 × 6/5 × 9/10.',
      'Same +x% then −x% always loses x²/100% — never breaks even!',
    ],
  },
  'profit-loss-core': {
    example: {
      problem: 'A shopkeeper sells 2 items at ₹990 each, gaining 10% on one and losing 10% on the other.',
      steps: [
        'When SP is same and gain% = loss% = x%, always net loss = x²/100%.',
        'Loss % = 10² / 100 = 1%.',
        'Total SP = ₹1980 = 99% of CP ⇒ Total CP = ₹2000 ⇒ Net Loss = ₹20.',
      ],
      answer: '1% loss (₹20)',
    },
    shortcuts: [
      'CP of m = SP of n ⇒ put SP count n in the denominator: (m−n)/n × 100%.',
      'When profit % numerically equals CP, factor SP = x(100+x)/100 (e.g., SP=56 ⇒ CP=40).',
      'Same CP with +x% and −x% always gives 0% net profit/loss.',
    ],
  },
  'discount-mp-cp': {
    example: {
      problem: 'After giving 20% discount, a trader still earns 25% profit. Find CP : MP.',
      steps: [
        'Apply Golden Ratio: CP / MP = (100 − D%) / (100 + P%).',
        'CP / MP = (100 − 20) / (100 + 25) = 80 / 125.',
        'Reduce by 5: 16 : 25.',
      ],
      answer: '16 : 25',
    },
    shortcuts: [
      'Buy 5 Get 3 Free = 3 free out of 8 total ⇒ 3/8 = 37.5% discount.',
      'Single higher discount (e.g., 30%) beats successive smaller discounts summing to 30% (e.g., 20%+10% = 28%).',
      'CP:MP ratio skips finding SP completely in 90% of SSC discount questions.',
    ],
  },
  'dishonest-dealer': {
    example: {
      problem: 'A dealer claims to sell at CP but uses an 800 g weight instead of 1 kg. Find profit %.',
      steps: [
        'Gain % = [(True Wt − False Wt) / False Wt] × 100.',
        '= [(1000 − 800) / 800] × 100 = (200 / 800) × 100.',
        '= 25%.',
      ],
      answer: '25%',
    },
    shortcuts: [
      'Always divide by the weight ACTUALLY GIVEN (false weight), never by 1000 g.',
      'Chain multiple frauds in one line: (SP/CP) = (Price ratio) × (Wt claimed / Wt given).',
      'Adding free water to milk at CP gives Gain % = (Water / Milk) × 100.',
    ],
  },

  // 03. Simple & Compound Interest
  'simple-interest': {
    example: {
      problem: 'A sum doubles in 8 years at SI. In how many years will it become 5 times?',
      steps: [
        'Use (n₁ − 1) / T₁ = (n₂ − 1) / T₂.',
        '(2 − 1) / 8 = (5 − 1) / T₂ ⇒ 1 / 8 = 4 / T₂.',
        'T₂ = 32 years.',
      ],
      answer: '32 years',
    },
    shortcuts: [
      'Remember SI counts only (n − 1) times interest — doubling means 100% interest.',
      'Total SI % is just (R × T)% — multiply directly without dividing by 100 until the end.',
      'In SI installments, the first year pays 0 interest and the last carries (n−1) years.',
    ],
  },
  'compound-interest': {
    example: {
      problem: 'Find CI on ₹8000 at 10% p.a. for 3 years compounded annually.',
      steps: [
        'Use Pascal ratio 3 : 3 : 1 on successive 10% amounts.',
        '10% of 8000 = 800 · 10% of 800 = 80 · 10% of 80 = 8.',
        'CI = 3(800) + 3(80) + 1(8) = 2400 + 240 + 8 = ₹2648.',
      ],
      answer: '₹2,648',
    },
    shortcuts: [
      'Memorize 10% CI: 2 yrs = 21%, 3 yrs = 33.1%, 4 yrs = 46.41%.',
      'Memorize 5% CI: 2 yrs = 10.25%, 3 yrs = 15.7625%.',
      'Rate fraction 1/k turns P → A in ratio kⁿ : (k+1)ⁿ (fastest for 12.5%, 16.67%, 20%).',
    ],
  },
  'ci-si-difference-installment': {
    example: {
      problem: 'The difference between CI and SI for 2 years at 10% p.a. is ₹65. Find the principal.',
      steps: [
        'Use D₂ = P × (R / 100)².',
        '65 = P × (10 / 100)² = P / 100.',
        'P = 65 × 100 = ₹6,500.',
      ],
      answer: '₹6,500',
    },
    shortcuts: [
      'If 2-yr and 3-yr differences are both given: R% = (D₃/D₂ − 3) × 100 instantly.',
      'For equal 2-yr CI installments at rate r = a/b, scale ratio b:(b+a) & b²:(b+a)² to equalize installment.',
      'CI doubling trick: 2× in 5 yrs ⇒ 8× (2³) in 3 × 5 = 15 yrs.',
    ],
  },

  // 04. Ratio, Average, Mixture & Alligation
  'ratio-proportion': {
    example: {
      problem: 'Find the ratio of the mean proportional of (4, 16) to the third proportional of (4, 16).',
      steps: [
        'Mean proportional = √(4 × 16) = √64 = 8.',
        'Third proportional = 16² / 4 = 256 / 4 = 64.',
        'Ratio = 8 : 64 = 1 : 8.',
      ],
      answer: '1 : 8',
    },
    shortcuts: [
      'Merge A:B and B:C with the Z-pattern (multiply left, cross, right) in 3 seconds.',
      'Use Componendo-Dividendo whenever you see (x + y)/(x − y) = p/q ⇒ x/y = (p+q)/(p−q).',
      'Equal-difference addition trap: if same k is added to both terms, cross-difference stays constant.',
    ],
  },
  'average-formulas': {
    example: {
      problem: 'Average weight of 12 boys increases by 1.5 kg when a 40 kg boy is replaced by a new boy.',
      steps: [
        'Total weight gain = 12 × 1.5 = 18 kg.',
        'New boy’s weight = Old weight + Total gain = 40 + 18 = 58 kg.',
      ],
      answer: '58 kg',
    },
    shortcuts: [
      'Use Assumed Mean / Deviation method: add only signed differences from a round base number.',
      'Average of consecutive odd/even numbers is simply the exact middle number.',
      'For "wrong entry corrected", adjust by (Correct − Wrong) / n.',
    ],
  },
  'mixture-alligation': {
    example: {
      problem: 'From 50 L of pure milk, 5 L is replaced by water twice. How much milk remains?',
      steps: [
        'Apply Final = V × (1 − x/V)ⁿ.',
        'Final = 50 × (1 − 5/50)² = 50 × (9/10)² = 50 × 81/100.',
        '= 40.5 L.',
      ],
      answer: '40.5 litres',
    },
    shortcuts: [
      'Convert repeated removal to ratio: 1 − 5/50 = 9/10 ⇒ after 2 ops, Milk:Total = 81:100.',
      'Alligation gap ratio equals the quantity ratio — solve 2-group % problems without equations.',
      'When adding only water, keep the milk quantity constant across before/after ratios.',
    ],
  },

  // 05. Time & Work, Pipes & Cisterns
  'time-and-work': {
    example: {
      problem: 'A finishes a job in 12 days, B in 18 days. A leaves 3 days before completion. Total days?',
      steps: [
        'Total work = LCM(12, 18) = 36 units ⇒ Eff: A = 3, B = 2 (combined = 5).',
        'Add A’s last 3 days of work: 36 + (3 × 3) = 45 units.',
        'Total time = 45 / (3 + 2) = 9 days.',
      ],
      answer: '9 days',
    },
    shortcuts: [
      'Always use the LCM method instead of fractions (1/12 + 1/18) — zero fraction errors.',
      'Worker leaves k days BEFORE end → ADD their work. Leaves after k days → SUBTRACT their work.',
      'When A takes (x+a) and B takes (x+b) days, together time x = √(ab) directly!',
    ],
  },
  'pipes-and-cisterns': {
    example: {
      problem: 'A pipe fills a tank in 6 hrs. Due to a leak, it takes 8 hrs. In what time does the leak empty it?',
      steps: [
        'Leak empty time = (a × b) / (b − a).',
        '= (6 × 8) / (8 − 6) = 48 / 2 = 24 hours.',
      ],
      answer: '24 hours',
    },
    shortcuts: [
      'Assign negative efficiency (−) to outlet/leak pipes in the exact same LCM grid.',
      'Alternate inlet/outlet: subtract the final inlet’s fill BEFORE dividing by full-cycle net fill.',
      'Doubling a pipe’s diameter quadruples (4×) its flow rate and quarters its filling time.',
    ],
  },

  // 06. Time, Speed, Distance & Boats
  'tsd-core-trains': {
    example: {
      problem: 'Walking at 4 km/h a student is 10 min late; at 6 km/h he is 5 min early. Find distance.',
      steps: [
        'Time difference ΔT = 10 + 5 = 15 min = 1/4 hr.',
        'D = [S₁S₂ / |S₁ − S₂|] × ΔT = [(4 × 6) / 2] × (1/4).',
        'D = 12 / 4 = 3 km.',
      ],
      answer: '3 km',
    },
    shortcuts: [
      'Memorize 5/18 multiples: 18 km/h = 5 m/s, 36 = 10, 54 = 15, 72 = 20, 90 = 25, 108 = 30.',
      'Late + Early → ADD time gaps; Late + Late or Early + Early → SUBTRACT time gaps.',
      'Stoppage formula saves time: (Diff. in avg speeds / Non-stop speed) × 60 min/hr.',
    ],
  },
  'tsd-meeting-circular-races': {
    example: {
      problem: 'After meeting, A and B reach destinations in 9 hrs and 16 hrs. If A = 40 km/h, find B’s speed.',
      steps: [
        'Apply S₁ / S₂ = √(t₂ / t₁).',
        '40 / S₂ = √(16 / 9) = 4 / 3.',
        'S₂ = (40 × 3) / 4 = 30 km/h.',
      ],
      answer: '30 km/h',
    },
    shortcuts: [
      'Meeting time before reaching destinations = √(t₁ × t₂) = √(9×16) = 12 hrs.',
      'Distinct meeting points on a circular track: reduce S₁:S₂ to lowest p:q → Same: |p−q|, Opp: p+q.',
      'In a 1 km race, "A gives B 100 m start" means A runs 1000 m while B runs only 900 m.',
    ],
  },
  'boats-and-streams': {
    example: {
      problem: 'A boat goes 12 km/h downstream and 8 km/h upstream. Find still-water speed and current.',
      steps: [
        'Boat speed B = (D + U) / 2 = (12 + 8) / 2 = 10 km/h.',
        'Stream speed S = (D − U) / 2 = (12 − 8) / 2 = 2 km/h.',
      ],
      answer: 'Boat = 10 km/h, Stream = 2 km/h',
    },
    shortcuts: [
      'If downstream time : upstream time = p : q, then B : S = (q + p) : (q − p) by Componendo-Dividendo.',
      'Equal-distance round trip avg speed is always (B² − S²)/B — strictly less than B.',
      'A boat always moves slower round-trip in a flowing river than in still water.',
    ],
  },

  // 07. Algebra
  'algebraic-identities': {
    example: {
      problem: 'If a + b = 7 and ab = 12, find a³ + b³.',
      steps: [
        'Use a³ + b³ = (a + b)³ − 3ab(a + b).',
        '= 7³ − 3(12)(7) = 343 − 252 = 91.',
      ],
      answer: '91',
    },
    shortcuts: [
      'Value putting: if 1 equation & 2+ variables, set extra variable = 0 (avoid 0/0 or ∞).',
      'Spot a⁴ + a²b² + b⁴ = (a²+ab+b²)(a²−ab+b²) — asked in almost every Tier-2 paper.',
      'Dividing a²−ab+b² directly into a⁴+a²b²+b⁴ instantly gives a²+ab+b².',
    ],
  },
  'conditional-cube-identity': {
    example: {
      problem: 'Find a³ + b³ + c³ − 3abc for a = 98, b = 99, c = 100.',
      steps: [
        'Notice a, b, c are in AP with middle term b = 99 and diff d = 1.',
        'Apply AP shortcut: 9 × b × d² = 9 × 99 × 1².',
        '= 891.',
      ],
      answer: '891',
    },
    shortcuts: [
      'Consecutive numbers / AP (diff = d): skip squaring completely → always 9 × (middle) × d²!',
      'If a²+b²+c²−ab−bc−ca = 0 for real numbers, then immediately a = b = c.',
      'Check if (a−b)+(b−c)+(c−a) = 0 — then sum of cubes = 3(a−b)(b−c)(c−a).',
    ],
  },
  'reciprocal-powers': {
    example: {
      problem: 'If x + 1/x = 3, find x⁵ + 1/x⁵.',
      steps: [
        'x² + 1/x² = 3² − 2 = 7.',
        'x³ + 1/x³ = 3³ − 3(3) = 27 − 9 = 18.',
        'x⁵ + 1/x⁵ = (7 × 18) − 3 = 126 − 3 = 123.',
      ],
      answer: '123',
    },
    shortcuts: [
      'If x + 1/x = 1 → replace x³ = −1 everywhere. If x + 1/x = −1 → replace x³ = +1.',
      'If x + 1/x = √3 → x⁶ = −1, so terms whose exponents differ by 6 cancel to 0!',
      'For x + 1/x = 2, simply plug x = 1; for −2, plug x = −1.',
    ],
  },
  'quadratic-linear-equations': {
    example: {
      problem: 'For what value of k does 2x + 3y = 7 and 6x + ky = 21 have infinitely many solutions?',
      steps: [
        'Condition for infinite solutions: a₁/a₂ = b₁/b₂ = c₁/c₂.',
        '2/6 = 3/k = 7/21 ⇒ 1/3 = 3/k.',
        'k = 9.',
      ],
      answer: 'k = 9',
    },
    shortcuts: [
      'Quickly form sum/product expressions: α² + β² = (α+β)² − 2αβ without finding roots.',
      'Sign rule of ax²+bx+c=0: if a, b, c all +, both roots are negative.',
      'Minimum of ax²+bx+c (a>0) happens at vertex x = −b/(2a) — check in 5 seconds.',
    ],
  },

  // 08. Geometry
  'lines-angles-polygons': {
    example: {
      problem: 'Each interior angle of a regular polygon is 150°. Find its number of diagonals.',
      steps: [
        'Exterior angle = 180° − 150° = 30°.',
        'Sides n = 360° / 30° = 12.',
        'Diagonals = n(n − 3)/2 = (12 × 9) / 2 = 54.',
      ],
      answer: '54',
    },
    shortcuts: [
      'ALWAYS find the exterior angle (180° − Int) first, then n = 360° / Ext — 3× faster!',
      'Regular polygon angle anchors: 5-gon 108°, 6-gon 120°, 8-gon 135°, 10-gon 144°, 12-gon 150°.',
      'If a regular polygon has n sides, Interior − Exterior = 180° − 720°/n.',
    ],
  },
  'triangles-theorems': {
    example: {
      problem: 'In ΔABC, AD bisects ∠A. If AB = 6 cm, AC = 10 cm, and BC = 8 cm, find BD.',
      steps: [
        'By Internal Angle Bisector Theorem: BD / DC = AB / AC = 6 / 10 = 3 / 5.',
        'Total parts = 3 + 5 = 8 parts = 8 cm ⇒ 1 part = 1 cm.',
        'BD = 3 cm.',
      ],
      answer: '3 cm',
    },
    shortcuts: [
      'Memorize Pythagorean triplets: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (11,60,61).',
      'Similarity area rule: if sides are in ratio 2:3, areas are strictly 4:9 (and diff = 5 parts).',
      'Mid-point theorem: segment joining midpoints of 2 sides is ∥ to 3rd and half its length.',
    ],
  },
  'triangle-centers': {
    example: {
      problem: 'In right ΔABC (right at B) with sides 6, 8, 10 cm, find inradius r and circumradius R.',
      steps: [
        'Right Δ inradius: r = (p + b − h) / 2 = (6 + 8 − 10) / 2 = 2 cm.',
        'Right Δ circumradius: R = h / 2 = 10 / 2 = 5 cm.',
      ],
      answer: 'r = 2 cm, R = 5 cm',
    },
    shortcuts: [
      'For ANY equilateral triangle of side a: R = 2r, and R : r : h = 2 : 1 : 3.',
      'Centroid divides every median 2:1; the distance from vertex to G is 2/3 of the median.',
      'In right Δ, distance between H and O is simply the circumradius R = h/2.',
    ],
  },
  'circles-chords-tangents': {
    example: {
      problem: 'Two circles of radii 8 cm and 3 cm have centers 13 cm apart. Find Direct Common Tangent.',
      steps: [
        'DCT = √[d² − (r₁ − r₂)²].',
        '= √[13² − (8 − 3)²] = √(169 − 25) = √144.',
        '= 12 cm.',
      ],
      answer: '12 cm',
    },
    shortcuts: [
      'Spot the triplet inside DCT/TCT: here (5, 12, 13) gives DCT = 12 without squaring!',
      'Angle in a semi-circle is always 90°; tangent is always ⊥ to radius at contact point.',
      'Two tangents from an external point P to a circle are equal: PA = PB and ∠APB + ∠AOB = 180°.',
    ],
  },
  'quadrilaterals-geometry': {
    example: {
      problem: 'A rhombus has diagonals 16 cm and 12 cm. Find its side length and area.',
      steps: [
        'Diagonals bisect at 90°, forming a right Δ with legs 8 and 6.',
        'Side = √(8² + 6²) = 10 cm (3-4-5 triplet ×2).',
        'Area = ½ × 16 × 12 = 96 cm².',
      ],
      answer: 'Side = 10 cm, Area = 96 cm²',
    },
    shortcuts: [
      'Joining midpoints of ANY quadrilateral always forms a parallelogram of half its area.',
      'In a parallelogram, both diagonals together split it into 4 triangles of equal area.',
      'Trapezium mid-segment = average of parallel sides; distance between diag midpoints = half their difference.',
    ],
  },

  // 09. Mensuration (2D & 3D)
  'mensuration-2d-triangles-quads': {
    example: {
      problem: 'Find the area of a regular hexagon of side 4 cm.',
      steps: [
        'Area = (3√3 / 2) × a².',
        '= (3√3 / 2) × 16 = 24√3 cm².',
      ],
      answer: '24√3 cm²',
    },
    shortcuts: [
      'Memorize equilateral Δ anchor for side a = 2: h = √3, Area = √3. Scale Area by (a/2)²!',
      'Isosceles right Δ with hypotenuse h has Area = h² / 4.',
      'If side of a 2D figure increases by x%, area increases by 2x + x²/100%.',
    ],
  },
  'mensuration-2d-circles': {
    example: {
      problem: 'Find the area of a circle whose circumference is 88 cm.',
      steps: [
        'Use r = 7 anchor: C = 44, A = 154.',
        'Here C = 88 = 2 × 44 ⇒ scaling factor k = 2 (r = 14 cm).',
        'Area = k² × 154 = 4 × 154 = 616 cm².',
      ],
      answer: '616 cm²',
    },
    shortcuts: [
      'Master the r = 7 triplet: (r = 7, C = 44, A = 154). For r = 14 → C = 88, A = 616; r = 21 → C = 132, A = 1386.',
      'Semi-circle perimeter is (36/7)r — NOT just πr (don’t forget the diameter 2r!).',
      'Always check divisibility by 11 in MCQ options when π = 22/7 appears without cancellation.',
    ],
  },
  'mensuration-3d-cube-cuboid-cylinder': {
    example: {
      problem: 'The areas of three adjacent faces of a cuboid are 12, 18, and 24 cm². Find its volume.',
      steps: [
        'Use V = √(x × y × z).',
        'V = √(12 × 18 × 24) = √(5184) = 72 cm³.',
      ],
      answer: '72 cm³',
    },
    shortcuts: [
      'Factor inside √(12×18×24) instead of multiplying: √(4×3 × 9×2 × 4×6) = 2×3×2×6 = 72.',
      'If radius of cylinder is doubled & height halved, Volume doubles (2² × ½ = 2×).',
      'Longest rod inside a room = body diagonal √(l² + b² + h²).',
    ],
  },
  'mensuration-3d-cone-sphere-frustum': {
    example: {
      problem: 'A solid sphere of radius 6 cm is melted into cones of r = 3 cm, h = 4 cm. How many cones?',
      steps: [
        'Number = V_sphere / V_cone = [(4/3)πR³] / [(1/3)πr²h] = 4R³ / (r²h).',
        '= (4 × 216) / (9 × 4) = 216 / 9 = 24.',
      ],
      answer: '24 cones',
    },
    shortcuts: [
      'In melting/recasting, cancel π and 1/3 immediately — never plug 22/7 prematurely!',
      'Sphere → Hemisphere ratio: TSA drops from 4πr² to 3πr² (a single cut adds +2πr² total surface).',
      'Frustum volume sanity check: when r = 0 it reduces to cone ⅓πR²h; when r = R it gives cylinder πR²h.',
    ],
  },
  'mensuration-3d-prism-pyramid': {
    example: {
      problem: 'A right prism has an equilateral Δ base of side 6 cm and height 10 cm. Find its volume.',
      steps: [
        'Base area = (√3 / 4) × 6² = 9√3 cm².',
        'Volume = A_base × h = 9√3 × 10 = 90√3 cm³.',
      ],
      answer: '90√3 cm³',
    },
    shortcuts: [
      'Pyramid is always exactly 1/3 the volume of a prism with the same base and height.',
      'Cutting a cone parallel to base into k equal height slices splits volume as 1 : 7 : 19 : 37 (differences of cubes!).',
      'Regular tetrahedron slant height = (√3/2)a; verify F+V−E = 4+4−6 = 2.',
    ],
  },

  // 10. Trigonometry & Heights/Distances
  'trig-values-table': {
    example: {
      problem: 'Evaluate: 2sin²30° + 3tan²60° − cos²45°.',
      steps: [
        'Plug values: sin 30° = ½, tan 60° = √3, cos 45° = 1/√2.',
        '= 2(¼) + 3(3) − (½) = ½ + 9 − ½ = 9.',
      ],
      answer: '9',
    },
    shortcuts: [
      'Hand trick for sin: √(0)/2, √(1)/2, √(2)/2, √(3)/2, √(4)/2 — reverse for cos.',
      'Remember tan 15° = 2 − √3 and tan 75° = 2 + √3 (their product is 1!).',
      'For identity MCQs, try θ = 45° first (or 30°/60° if tan/cot clash or options tie).',
    ],
  },
  'trig-identities-quadrants': {
    example: {
      problem: 'If sec θ + tan θ = 5, find sin θ.',
      steps: [
        'Use conjugate: sec θ − tan θ = 1/5.',
        'Add both: 2 sec θ = 26/5 ⇒ sec θ = 13/5 ⇒ cos θ = 5/13.',
        'From triplet (5, 12, 13): sin θ = 12/13.',
      ],
      answer: '12/13',
    },
    shortcuts: [
      'If sec θ + tan θ = k, then sin θ = (k² − 1)/(k² + 1) and cos θ = 2k/(k² + 1) directly!',
      'At odd multiples of 90° (90°, 270°), ratios flip (sin↔cos, tan↔cot, sec↔cosec).',
      'If tan A · tan B = 1, immediately equate A + B = 90° and solve for the angle.',
    ],
  },
  'trig-compound-multiple': {
    example: {
      problem: 'Find the value of sin 20° · sin 40° · sin 60° · sin 80°.',
      steps: [
        'Apply triplet shortcut to sin 20° · sin(60−20)° · sin(60+20)° = ¼ sin 60°.',
        'Multiply by the remaining sin 60°: ¼ × sin²60° = ¼ × (3/4).',
        '= 3/16.',
      ],
      answer: '3/16',
    },
    shortcuts: [
      'Remember the golden triplet results: sin = ¼sin3θ, cos = ¼cos3θ, tan = tan3θ.',
      'For (1 + tan A)(1 + tan B) = 2 whenever A + B = 45° (huge Tier-2 favorite!).',
      'Always rewrite tan 2A in terms of tan A when options are pure fractions.',
    ],
  },
  'trig-maxima-heights': {
    example: {
      problem: 'Angle of elevation of a tower shifts from 30° to 60° when walking 40 m closer. Find height.',
      steps: [
        'Apply h = d / (cot 30° − cot 60°) = 40 / (√3 − 1/√3).',
        '= 40 / (2/√3) = 20√3 m.',
      ],
      answer: '20√3 m',
    },
    shortcuts: [
      'Golden ratio for 30°→60°: distance moved = 2 units, closer base = 1 unit, height = √3 units ⇒ h = (d/2)√3!',
      'For 45°→60°: memorize d = h(1 − 1/√3) and solve cleanly by rationalizing.',
      'Minimum of a·tan²θ + b·cot²θ is ALWAYS 2√(ab); for a·sec²θ + b·cosec²θ it is (√a + √b)².',
    ],
  },

  // 11. Coordinate Geometry, Stats & Probability
  'coordinate-points-area': {
    example: {
      problem: 'Find the area of the triangle with vertices (1, 2), (4, 6), and (7, 2).',
      steps: [
        'Notice (1, 2) and (7, 2) share y = 2 ⇒ horizontal base = 7 − 1 = 6.',
        'Perpendicular height from (4, 6) to y = 2 is 6 − 2 = 4.',
        'Area = ½ × 6 × 4 = 12 sq. units.',
      ],
      answer: '12 sq. units',
    },
    shortcuts: [
      'Shift one vertex to the origin (0, 0) by subtracting its coords from the others: Area = ½|x₁y₂ − x₂y₁|!',
      'Quickly check collinearity by comparing slopes between pairs instead of computing full area.',
      'Reflection across y = x simply swaps (x, y) → (y, x).',
    ],
  },
  'coordinate-lines-circles': {
    example: {
      problem: 'Find the distance between parallel lines 3x + 4y − 10 = 0 and 3x + 4y + 15 = 0.',
      steps: [
        'Both share (a, b) = (3, 4), so √(a² + b²) = √25 = 5.',
        'd = |c₁ − c₂| / √(a² + b²) = |−10 − 15| / 5 = 25 / 5 = 5 units.',
      ],
      answer: '5 units',
    },
    shortcuts: [
      'Before applying parallel-line distance, make the x and y coefficients IDENTICAL in both lines!',
      'Intercept form x/a + y/b = 1 immediately gives triangle area with axes = ½|a·b|.',
      'Perpendicular line to ax + by + c = 0 is bx − ay + k = 0 (swap coeffs & flip middle sign).',
    ],
  },
  'statistics-tier2': {
    example: {
      problem: 'If Mean = 28 and Median = 30, find the Mode using the empirical relation.',
      steps: [
        'Mode = 3 × Median − 2 × Mean.',
        'Mode = 3(30) − 2(28) = 90 − 56 = 34.',
      ],
      answer: '34',
    },
    shortcuts: [
      'Adding/subtracting a constant k to every observation changes Mean/Median/Mode by k, but Variance & SD stay UNCHANGED.',
      'Multiplying every observation by k scales SD by |k| and Variance by k².',
      'For natural numbers 1 to n, Variance = (n² − 1) / 12 directly.',
    ],
  },
  'pnc-and-probability': {
    example: {
      problem: 'Two fair dice are thrown together. What is the probability of getting a sum of 8?',
      steps: [
        'Total outcomes n(S) = 6 × 6 = 36.',
        'Favourable pairs for sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) ⇒ 5 ways.',
        'P = 5 / 36.',
      ],
      answer: '5/36',
    },
    shortcuts: [
      'Two-dice sum triangle: sums 2..7 have 1,2,3,4,5,6 ways; sums 8..12 mirror back 5,4,3,2,1!',
      'Use Complement for "at least one" problems: P(at least 1) = 1 − P(none).',
      'Cards quick count: 52 total, 26 red/black, 4 of each rank, 12 face cards (J, Q, K).',
    ],
  },

  // Additional Advance Maths cards (Algebra Identities, Mensuration 2D/3D, Trigonometry)
  'algebra-surds-rationalize': {
    example: {
      problem: 'If x = (√5 + √3)/(√5 − √3) and y = 1/x, find x + y.',
      steps: [
        'Use shortcut: (√a+√b)/(√a−√b) + (√a−√b)/(√a+√b) = 2(a + b) / (a − b).',
        'Substitute a = 5, b = 3: 2(5 + 3) / (5 − 3) = 16 / 2.',
        '= 8.',
      ],
      answer: '8',
    },
    shortcuts: [
      'When a − b = 1 (like √7 + √6), its reciprocal is simply √7 − √6 (just flip the sign!).',
      'Spot nested roots √(8 + 2√15): find two numbers multiplying to 15 and adding to 8 → √5 + √3.',
      'Whenever real squares sum to zero (x−2)² + (y+3)² = 0, set EVERY bracket equal to 0 individually.',
    ],
  },
  'mensuration-2d-polygons-inscribed': {
    example: {
      problem: 'A circle is inscribed inside a square of side 14 cm. Find the leaf area formed by two quarter-arcs.',
      steps: [
        'Apply the SSC leaf shortcut: A_leaf = (4/7) × a².',
        '= (4/7) × 14 × 14 = 4 × 2 × 14 = 112 cm².',
      ],
      answer: '112 cm²',
    },
    shortcuts: [
      'Memorize leaf area in a square of side a: (4/7)a² (use π = 22/7; derived from (π/2 − 1)a²).',
      'For ANY square: Circumcircle area : Square area : Incircle area = π : 2 : π/2 = 22 : 14 : 11.',
      'Regular hexagon side a splits into 6 congruent equilateral triangles — great for area ratios.',
    ],
  },
  'mensuration-3d-melting-cutting': {
    example: {
      problem: 'A cone of height 15 cm is cut parallel to its base into 3 equal-height parts. Find their volume ratio.',
      steps: [
        'Top-to-bottom heights are in ratio 1 : 2 : 3 ⇒ cumulative cone volumes = 1³ : 2³ : 3³ = 1 : 8 : 27.',
        'Subtract previous parts: 1 : (8 − 1) : (27 − 8) = 1 : 7 : 19.',
      ],
      answer: '1 : 7 : 19',
    },
    shortcuts: [
      'Memorize the equal-height cone cut sequence: 1 : 7 : 19 : 37 (successive cube differences!).',
      'Cylinder, Cone, and Sphere of same radius (and h = 2r) always share volume ratio 3 : 1 : 2.',
      'Largest cube inside sphere of radius R: body diagonal = 2R ⇒ side a = 2R/√3.',
    ],
  },
  'trig-special-angles-half': {
    example: {
      problem: 'Evaluate (1 + tan 20°)(1 + tan 25°).',
      steps: [
        'Check angle sum: 20° + 25° = 45°.',
        'Apply identity: whenever A + B = 45°, (1 + tan A)(1 + tan B) = 2.',
      ],
      answer: '2',
    },
    shortcuts: [
      'Remember sin 18° = (√5 − 1)/4 ≈ 0.309 and cos 36° = (√5 + 1)/4 ≈ 0.809 (golden ratio siblings!).',
      'When A + B = 45°, instantly answer 2 for (1 + tan A)(1 + tan B) or (cot A − 1)(cot B − 1).',
      'For tan 22.5° = √2 − 1 and cot 22.5° = √2 + 1 (notice their product is 1!).',
    ],
  },
};
