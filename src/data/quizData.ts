import { CategoryId } from './types';

export type QuizMode = 'mixed' | 'application' | 'recall';

export type QuizCategory =
  | Exclude<CategoryId, 'all'>
  | 'english'
  | 'reasoning'
  | 'gs';

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  type: 'application' | 'recall';
  prompt: string;
  expression?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  trick: string;
}

export const QUIZ_BANK: QuizQuestion[] = [
  // ===== SPEED BASICS =====
  {
    id: 'sb-r-1',
    category: 'speed',
    type: 'recall',
    prompt: 'What is the exact percentage equivalent of 1/7?',
    options: ['12.5%', '14.28% (14 2/7%)', '16.67% (16 2/3%)', '11.11% (11 1/9%)'],
    correctIndex: 1,
    explanation: '1/7 × 100 = 14 2/7% ≈ 14.28%.',
    trick: 'Notice the repeating digits 14-28-57: 1/7 = 14.28%, 2/7 = 28.57%, 3/7 = 42.85%.',
  },
  {
    id: 'sb-r-2',
    category: 'speed',
    type: 'recall',
    prompt: 'Which formula gives the sum of cubes of the first n natural numbers (Σn³)?',
    options: ['n(n+1)/2', 'n(n+1)(2n+1)/6', '[n(n+1)/2]²', 'n²(n+1)/2'],
    correctIndex: 2,
    explanation: '1³ + 2³ + … + n³ equals the square of the sum of the first n natural numbers: [n(n+1)/2]².',
    trick: 'Check with n = 3: 1 + 8 + 27 = 36 = [3×4/2]².',
  },
  {
    id: 'sb-r-3',
    category: 'speed',
    type: 'recall',
    prompt: 'To check divisibility by 72, which pair of co-prime factors should you test?',
    options: ['6 and 12', '8 and 9', '4 and 18', '3 and 24'],
    correctIndex: 1,
    explanation: '72 = 8 × 9 and gcd(8, 9) = 1. Non-coprime pairs like (6, 12) can give false positives.',
    trick: 'Always split composite divisors into co-prime factors: 72→(8,9), 88→(8,11), 99→(9,11).',
  },
  {
    id: 'sb-r-4',
    category: 'speed',
    type: 'recall',
    prompt: 'What is the sum of an infinite Geometric Progression with |r| < 1?',
    options: ['a / (1 + r)', 'a / (1 − r)', 'a(1 − r) / r', 'a / (r − 1)'],
    correctIndex: 1,
    explanation: 'As n → ∞, rⁿ → 0 when |r| < 1, so S∞ = a / (1 − r).',
    trick: 'For 0.333… = 0.3 + 0.03 + …, S∞ = 0.3 / (1 − 0.1) = 1/3.',
  },
  {
    id: 'sb-a-1',
    category: 'speed',
    type: 'application',
    prompt: 'Find 37.5% of 480 + 16.67% of 180.',
    options: ['200', '210', '225', '240'],
    correctIndex: 1,
    explanation: '37.5% = 3/8 ⇒ (3/8)×480 = 180. 16.67% = 1/6 ⇒ (1/6)×180 = 30. Total = 210.',
    trick: 'Converting to fractions eliminates all decimal multiplication.',
  },
  {
    id: 'sb-a-2',
    category: 'speed',
    type: 'application',
    prompt: 'How many trailing zeroes are there in 100! ?',
    options: ['20', '22', '24', '25'],
    correctIndex: 2,
    explanation: '⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24 trailing zeroes.',
    trick: 'Keep dividing by 5 until the quotient drops below 5, then add all quotients.',
  },
  {
    id: 'sb-a-3',
    category: 'speed',
    type: 'application',
    prompt: 'What is the remainder when 2^30 is divided by 7?',
    options: ['1', '2', '4', '6'],
    correctIndex: 0,
    explanation: '2³ = 8 ≡ 1 (mod 7). Therefore 2^30 = (2³)^10 ≡ 1^10 = 1 (mod 7).',
    trick: 'Group exponents into powers that leave remainder ±1.',
  },
  {
    id: 'sb-a-4',
    category: 'speed',
    type: 'application',
    prompt: 'How many total positive factors does 120 have?',
    options: ['12', '14', '16', '18'],
    correctIndex: 2,
    explanation: '120 = 2³ × 3¹ × 5¹ ⇒ Total factors = (3+1)(1+1)(1+1) = 4 × 2 × 2 = 16.',
    trick: 'Add 1 to each prime exponent and multiply.',
  },
  {
    id: 'sb-a-5',
    category: 'speed',
    type: 'application',
    prompt: 'HCF and LCM of two numbers are 6 and 180. If one number is 30, find the other.',
    options: ['24', '36', '42', '48'],
    correctIndex: 1,
    explanation: 'HCF × LCM = a × b ⇒ 6 × 180 = 30 × b ⇒ b = 36.',
    trick: 'Divide 180 by 30 first (= 6), then multiply 6 × 6 = 36.',
  },
  {
    id: 'sb-a-6',
    category: 'speed',
    type: 'application',
    prompt: 'Find the sum of the first 15 odd natural numbers.',
    options: ['196', '210', '225', '240'],
    correctIndex: 2,
    explanation: 'Sum of the first n odd numbers = n² = 15² = 225.',
    trick: 'No AP formula needed — just square the count of terms!',
  },
  {
    id: 'sb-r-5',
    category: 'speed',
    type: 'recall',
    prompt: 'What is the value of 37² ?',
    options: ['1296', '1369', '1444', '1521'],
    correctIndex: 1,
    explanation: '37² = 1369 (remember: 36² = 1296, 37² = 1369, 38² = 1444, 39² = 1521).',
    trick: 'Near 50 trick: (50 − 13)² = (25 − 13) | 13² = 12 | 169 = 1369.',
  },
  {
    id: 'sb-r-6',
    category: 'speed',
    type: 'recall',
    prompt: 'What is the value of 27³ ?',
    options: ['17576', '19683', '21952', '24389'],
    correctIndex: 1,
    explanation: '27³ = (3³)³ = 3⁹ = 19,683.',
    trick: 'Check unit digit: 7³ ends in 3 — only 19,683 ends in 3!',
  },
  {
    id: 'sb-r-7',
    category: 'speed',
    type: 'recall',
    prompt: 'What is the percentage equivalent of 1/24 ?',
    options: ['4.16%', '4.50%', '5.26%', '6.25%'],
    correctIndex: 0,
    explanation: '1/24 = (1/12) ÷ 2 = 8.33% ÷ 2 = 4.16% (exact 4 1/6%).',
    trick: 'Halve 1/12 (8.33%) to get 1/24 (4.16%) instantly.',
  },
  {
    id: 'sb-r-8',
    category: 'speed',
    type: 'recall',
    prompt: 'What is the percentage equivalent of 5/7 ?',
    options: ['57.14%', '66.66%', '71.42%', '85.71%'],
    correctIndex: 2,
    explanation: '5/7 = 5 × 14.28% = 71.42% (exact 71 3/7%).',
    trick: 'Use the 1/7 multiples: 1/7=14.28, 4/7=57.14, 5/7=71.42, 6/7=85.71%.',
  },

  // ===== ARITHMETIC =====
  {
    id: 'ar-r-1',
    category: 'arithmetic',
    type: 'recall',
    prompt: 'What is the Golden Ratio relating Cost Price (CP) and Marked Price (MP)?',
    options: [
      'CP/MP = (100 + P%) / (100 − D%)',
      'CP/MP = (100 − D%) / (100 + P%)',
      'CP/MP = (100 + D%) / (100 − P%)',
      'CP/MP = (100 − P%) / (100 + D%)',
    ],
    correctIndex: 1,
    explanation: 'Equating SP from both sides gives CP(100+P%) = MP(100−D%), so CP/MP = (100−D%)/(100+P%).',
    trick: 'CP is smaller than MP, so the minus term (100 − D%) stays on top with CP.',
  },
  {
    id: 'ar-r-2',
    category: 'arithmetic',
    type: 'recall',
    prompt: 'What is the difference between CI and SI for 2 years at rate R% on principal P?',
    options: ['P(R/100)', 'P(R/100)²', 'P(R/100)² × 3', '2PR/100'],
    correctIndex: 1,
    explanation: 'In 2 years, the extra interest in CI is simply interest on the 1st year’s interest: P(R/100)².',
    trick: 'For 3 years, just multiply D₂ by (3 + R/100).',
  },
  {
    id: 'ar-r-3',
    category: 'arithmetic',
    type: 'recall',
    prompt: 'If A takes (x + a) days and B takes (x + b) days, while together they take x days, what is x?',
    options: ['(a + b)/2', '2ab/(a + b)', '√(ab)', 'a + b'],
    correctIndex: 2,
    explanation: 'Simplifying 1/(x+a) + 1/(x+b) = 1/x directly yields x² = ab ⇒ x = √(ab).',
    trick: 'One of the fastest SSC CGL shortcuts: x = √(extra days of A × extra days of B).',
  },
  {
    id: 'ar-r-4',
    category: 'arithmetic',
    type: 'recall',
    prompt: 'If a boat travels equal distances downstream (B+S) and upstream (B−S), its average speed is:',
    options: ['B', '(B² − S²) / B', '(B² + S²) / B', '2B² / S'],
    correctIndex: 1,
    explanation: 'Harmonic mean of (B+S) and (B−S) = 2(B+S)(B−S) / [(B+S)+(B−S)] = (B² − S²) / B.',
    trick: 'Average speed in a river round trip is ALWAYS slightly less than still-water speed B.',
  },
  {
    id: 'ar-a-1',
    category: 'arithmetic',
    type: 'application',
    prompt: 'A shopkeeper buys 3 Get 1 Free. What is the effective discount %?',
    options: ['20%', '25%', '33.33%', '30%'],
    correctIndex: 1,
    explanation: 'Discount % = Free / Total = 1 / (3 + 1) × 100 = 25%.',
    trick: 'Always put (Paid + Free) in the denominator, never just Paid.',
  },
  {
    id: 'ar-a-2',
    category: 'arithmetic',
    type: 'application',
    prompt: 'At what CI rate does a sum double in 4 yrs become 8 times?',
    expression: '2× → 4 yrs  ⇒  8× → ? yrs',
    options: ['8 yrs', '12 yrs', '16 yrs', '20 yrs'],
    correctIndex: 1,
    explanation: '8 = 2³. Under CI, nᵏ times takes k × t years ⇒ 3 × 4 = 12 years.',
    trick: 'Convert the target multiplier into a power of the first multiplier.',
  },
  {
    id: 'ar-a-3',
    category: 'arithmetic',
    type: 'application',
    prompt: 'Two successive discounts of 20% and 10% are equal to a single discount of:',
    options: ['28%', '29%', '30%', '32%'],
    correctIndex: 0,
    explanation: 'D_eq = 20 + 10 − (20 × 10)/100 = 30 − 2 = 28%.',
    trick: 'Successive discounts always yield slightly less than their simple sum.',
  },
  {
    id: 'ar-a-4',
    category: 'arithmetic',
    type: 'application',
    prompt: 'Find the third proportional to 9 and 15.',
    options: ['20', '22.5', '25', '27'],
    correctIndex: 2,
    explanation: 'Third proportional = b² / a = 15² / 9 = 225 / 9 = 25.',
    trick: 'Spot the ratio: 9 → 15 is ×(5/3), so 15 × (5/3) = 25.',
  },
  {
    id: 'ar-a-5',
    category: 'arithmetic',
    type: 'application',
    prompt: 'Pipe A fills a tank in 10 hrs; with a leak it takes 15 hrs. Leak alone empties it in:',
    options: ['20 hrs', '25 hrs', '30 hrs', '35 hrs'],
    correctIndex: 2,
    explanation: 'Leak time = (a × b) / (b − a) = (10 × 15) / (15 − 10) = 150 / 5 = 30 hrs.',
    trick: 'Product divided by difference gives leak empty time in 2 seconds.',
  },
  {
    id: 'ar-a-6',
    category: 'arithmetic',
    type: 'application',
    prompt: 'Without stoppages a bus goes at 60 km/h; with stoppages at 45 km/h. Stoppage min per hour?',
    options: ['12 min', '15 min', '18 min', '20 min'],
    correctIndex: 1,
    explanation: 'Stoppage/hr = [(60 − 45) / 60] × 60 = 15 minutes.',
    trick: 'When non-stop speed is 60 km/h, the minute stoppage simply equals the speed drop!',
  },
  {
    id: 'ar-a-7',
    category: 'arithmetic',
    type: 'application',
    prompt: 'A boat moves 15 km/h downstream and 9 km/h upstream. Find the speed of the stream.',
    options: ['2 km/h', '3 km/h', '4 km/h', '6 km/h'],
    correctIndex: 1,
    explanation: 'Stream speed S = (D − U) / 2 = (15 − 9) / 2 = 3 km/h.',
    trick: 'Add and halve for boat (12); subtract and halve for stream (3).',
  },
  {
    id: 'ar-a-8',
    category: 'arithmetic',
    type: 'application',
    prompt: 'A dishonest trader claims CP but uses 800 g instead of 1000 g. What is his profit %?',
    options: ['20%', '22.5%', '25%', '30%'],
    correctIndex: 2,
    explanation: 'Profit % = (1000 − 800) / 800 × 100 = 200 / 800 × 100 = 25%.',
    trick: 'Always divide by the false weight (800), not 1000.',
  },

  // ===== ADVANCE MATHS =====
  {
    id: 'ad-r-1',
    category: 'advance',
    type: 'recall',
    prompt: 'Which expression equals the distance between centers for a Direct Common Tangent (DCT)?',
    options: [
      '√[d² − (r₁ + r₂)²]',
      '√[d² − (r₁ − r₂)²]',
      '√[d² + (r₁ − r₂)²]',
      '2√(r₁ + r₂)',
    ],
    correctIndex: 1,
    explanation: 'DCT uses the difference of radii: √[d² − (r₁ − r₂)²]. TCT uses the sum.',
    trick: 'Think: D for Direct → D for Difference; TCT is always shorter than DCT.',
  },
  {
    id: 'ad-r-2',
    category: 'advance',
    type: 'recall',
    prompt: 'What is the empirical relation connecting Mean, Median, and Mode?',
    options: [
      'Mode = 2 Median − 3 Mean',
      'Mode = 3 Median − 2 Mean',
      'Median = 3 Mode − 2 Mean',
      'Mean = 3 Median − 2 Mode',
    ],
    correctIndex: 1,
    explanation: 'For moderately skewed distributions, Mode = 3 × Median − 2 × Mean.',
    trick: 'Memory cue: "3 Medians minus 2 Means = Mode" (3 letters vs 2, alphabetical M-ed before M-ea).',
  },
  {
    id: 'ad-r-3',
    category: 'advance',
    type: 'recall',
    prompt: 'What is the minimum value of a·sec²θ + b·cosec²θ (for a, b > 0)?',
    options: ['2√(ab)', '(√a + √b)²', 'a + b', '√(a² + b²)'],
    correctIndex: 1,
    explanation: 'Rewrite as a + b + a·tan²θ + b·cot²θ ≥ a + b + 2√(ab) = (√a + √b)².',
    trick: 'For tan²/cot² min is 2√(ab); for sec²/cosec² add (a+b) to get (√a+√b)².',
  },
  {
    id: 'ad-r-4',
    category: 'advance',
    type: 'recall',
    prompt: 'What is Euler’s polyhedron formula for Faces (F), Vertices (V), and Edges (E)?',
    options: ['F + E − V = 2', 'F + V − E = 2', 'V + E − F = 2', 'F + V + E = 2'],
    correctIndex: 1,
    explanation: 'For any convex polyhedron, F + V − E = 2.',
    trick: 'Verify with a cube: 6 faces + 8 vertices − 12 edges = 2.',
  },
  {
    id: 'ad-a-1',
    category: 'advance',
    type: 'application',
    prompt: 'If x + 1/x = 4, find the value of x³ + 1/x³.',
    options: ['48', '52', '56', '64'],
    correctIndex: 1,
    explanation: 'x³ + 1/x³ = k³ − 3k = 4³ − 3(4) = 64 − 12 = 52.',
    trick: 'From + to +, subtract 3k; from − to −, add 3k.',
  },
  {
    id: 'ad-a-2',
    category: 'advance',
    type: 'application',
    prompt: 'Find the number of diagonals in a regular octagon (8 sides).',
    options: ['16', '20', '24', '28'],
    correctIndex: 1,
    explanation: 'D = n(n − 3) / 2 = (8 × 5) / 2 = 20.',
    trick: 'Subtract 3 (itself + 2 adjacent vertices), multiply by n, halve.',
  },
  {
    id: 'ad-a-3',
    category: 'advance',
    type: 'application',
    prompt: 'A right triangle has sides 5 cm, 12 cm, and 13 cm. Find its inradius (r).',
    options: ['1.5 cm', '2 cm', '2.5 cm', '3 cm'],
    correctIndex: 1,
    explanation: 'For right Δ: r = (p + b − h) / 2 = (5 + 12 − 13) / 2 = 4 / 2 = 2 cm.',
    trick: 'Circumradius is just h/2 = 6.5 cm; inradius is (p + b − h)/2 = 2 cm.',
  },
  {
    id: 'ad-a-4',
    category: 'advance',
    type: 'application',
    prompt: 'Find the maximum value of 3 sin θ + 4 cos θ.',
    options: ['4', '5', '7', '12'],
    correctIndex: 1,
    explanation: 'Max of a·sinθ + b·cosθ = √(a² + b²) = √(3² + 4²) = 5.',
    trick: 'Always check for a Pythagorean triplet (3, 4, 5)!',
  },
  {
    id: 'ad-a-5',
    category: 'advance',
    type: 'application',
    prompt: 'Two fair dice are rolled. What is the probability that the sum is 7?',
    options: ['1/9', '1/6', '5/36', '7/36'],
    correctIndex: 1,
    explanation: 'Favourable pairs = 6: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1). P = 6/36 = 1/6.',
    trick: 'Sum 7 is the peak of the two-dice triangle with 6 ways out of 36.',
  },
  {
    id: 'ad-a-6',
    category: 'advance',
    type: 'application',
    prompt: 'Find the area of a circle whose radius is 14 cm (use π = 22/7).',
    options: ['308 cm²', '462 cm²', '616 cm²', '770 cm²'],
    correctIndex: 2,
    explanation: 'Anchor r = 7 ⇒ A = 154. Here r = 14 (k = 2), so A = 4 × 154 = 616 cm².',
    trick: 'Scaling radius by 2 always multiplies area by 4.',
  },
  {
    id: 'ad-a-7',
    category: 'advance',
    type: 'application',
    prompt: 'Evaluate a³ + b³ + c³ − 3abc when a = 24, b = 25, c = 26.',
    options: ['216', '225', '250', '275'],
    correctIndex: 1,
    explanation: 'a, b, c are in AP with middle term b = 25 and d = 1 ⇒ 9 × b × d² = 9 × 25 × 1 = 225.',
    trick: 'Never cube 24, 25, 26! Use 9 × middle × d².',
  },
  {
    id: 'ad-a-8',
    category: 'advance',
    type: 'application',
    prompt: 'If Mean = 20 and Mode = 26, find the Median.',
    options: ['21', '22', '23', '24'],
    correctIndex: 1,
    explanation: '3 × Median = Mode + 2 × Mean = 26 + 40 = 66 ⇒ Median = 22.',
    trick: 'Median always sits 1/3 of the way from Mean toward Mode.',
  },

  // ===== ENGLISH =====
  {
    id: 'en-r-1',
    category: 'english',
    type: 'recall',
    prompt: 'Which preposition follows Latin comparatives like "senior", "junior", "superior", and "prefer"?',
    options: ['than', 'from', 'to', 'with'],
    correctIndex: 2,
    explanation: 'Adjectives ending in -ior and the verb "prefer" always take "to" (never "than").',
    trick: 'Remember: senior TO, junior TO, prefer tea TO coffee.',
  },
  {
    id: 'en-a-1',
    category: 'english',
    type: 'application',
    prompt: 'Choose the correct verb: "Neither the teacher nor the students ___ present."',
    options: ['is', 'was', 'were', 'has been'],
    correctIndex: 2,
    explanation: 'With "Neither…nor", the verb agrees with the nearest subject ("the students" = plural → were).',
    trick: 'Contrast with "along with / as well as", which matches the FIRST subject.',
  },
  {
    id: 'en-r-2',
    category: 'english',
    type: 'recall',
    prompt: 'One-word substitution: "A remedy for all diseases."',
    options: ['Placebo', 'Panacea', 'Antibiotic', 'Antidote'],
    correctIndex: 1,
    explanation: 'Panacea comes from "pan" (all) — a universal cure for all ailments.',
    trick: '"Pan-" always signals "all" (Pan-India, Pandemic, Panacea).',
  },
  {
    id: 'en-a-2',
    category: 'english',
    type: 'application',
    prompt: 'What does the idiom "Spill the beans" mean?',
    options: ['Waste food', 'Start a fight', 'Reveal a secret', 'Give up easily'],
    correctIndex: 2,
    explanation: '"Spill the beans" means disclosing confidential or surprise information.',
    trick: 'Eliminate literal meanings — idioms are always figurative.',
  },
  {
    id: 'en-r-3',
    category: 'english',
    type: 'recall',
    prompt: 'One-word substitution: "One who studies election trends by means of opinion polls."',
    options: ['Numismatist', 'Psephologist', 'Philatelist', 'Speleologist'],
    correctIndex: 1,
    explanation: 'Psephology is the statistical study of elections and voting trends (Greek "psephos" = pebble used to vote).',
    trick: 'Psephologist = elections · Numismatist = coins · Philatelist = stamps · Speleologist = caves.',
  },
  {
    id: 'en-r-4',
    category: 'english',
    type: 'recall',
    prompt: 'One-word substitution: "A drug or substance that induces sleep."',
    options: ['Soporific', 'Narcotic', 'Placebo', 'Hallucinogen'],
    correctIndex: 0,
    explanation: 'Soporific comes from Latin "sopor" (deep sleep) and refers to anything that produces sleep.',
    trick: 'Connect "Soporific" with "Sleep" — both start with S and P sounds.',
  },
  {
    id: 'en-a-3',
    category: 'english',
    type: 'application',
    prompt: 'What does the idiom "Beat around the bush" mean?',
    options: ['Search thoroughly', 'Avoid getting to the main point', 'Work very hard', 'End a quarrel'],
    correctIndex: 1,
    explanation: '"Beat around the bush" means speaking indirectly to avoid addressing the real issue.',
    trick: 'Opposite idiom: "Cut to the chase" / "Call a spade a spade".',
  },
  {
    id: 'en-a-4',
    category: 'english',
    type: 'application',
    prompt: 'What does the idiom "A damp squib" mean?',
    options: ['An unexpected victory', 'A complete failure / disappointment', 'A secret enemy', 'A sudden shock'],
    correctIndex: 1,
    explanation: 'A squib is a small firework; if it is damp, it fails to explode — hence a disappointing flop.',
    trick: 'Think of a wet firecracker that fizzles out on Diwali!',
  },
  {
    id: 'en-a-5',
    category: 'english',
    type: 'application',
    prompt: 'Choose the correct phrasal verb: "The match was ___ due to heavy rain."',
    options: ['called on', 'called off', 'put off', 'carried off'],
    correctIndex: 1,
    explanation: '"Call off" means to cancel completely. "Put off" means to postpone to a later time.',
    trick: 'Call OFF = cancel · Put OFF = postpone · Call ON = visit a person.',
  },
  {
    id: 'en-a-6',
    category: 'english',
    type: 'application',
    prompt: 'Fill in the blank: "A quiet environment is conducive ___ focused study."',
    options: ['for', 'with', 'to', 'of'],
    correctIndex: 2,
    explanation: 'The adjective "conducive" always takes the fixed preposition "to".',
    trick: 'Harmful/Beneficial/Conducive/Detrimental/Injurious all take TO.',
  },
  {
    id: 'en-a-7',
    category: 'english',
    type: 'application',
    prompt: 'Fill in the blank: "Please refrain ___ talking during the examination."',
    options: ['of', 'to', 'with', 'from'],
    correctIndex: 3,
    explanation: 'Prevention/avoidance verbs (refrain, abstain, desist, deter, prohibit) take "from" + V-ing.',
    trick: 'STOP/KEEP AWAY family always takes FROM (+ gerund).',
  },
  {
    id: 'en-r-5',
    category: 'english',
    type: 'recall',
    prompt: 'Choose the CORRECTLY spelled word (ultra-repeated SSC CGL trap):',
    options: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'],
    correctIndex: 2,
    explanation: '"Accommodate" has BOTH double "c" and double "m" (Ac-com-mo-date).',
    trick: 'Large room to accommodate = two C-beds and two M-pillows: A-CC-O-MM-O-DATE.',
  },
  {
    id: 'en-r-6',
    category: 'english',
    type: 'recall',
    prompt: 'Choose the CORRECTLY spelled word:',
    options: ['Vaccum', 'Vacuum', 'Vacume', 'Vaccuum'],
    correctIndex: 1,
    explanation: '"Vacuum" has one "c" and double "u" (V-a-c-u-u-m).',
    trick: 'Only ONE C, TWO U’s: think of two empty U-shaped bowls in space.',
  },
  {
    id: 'en-a-8',
    category: 'english',
    type: 'application',
    prompt: 'Choose the right homonym: "We found some ___ parish records from the 16th century."',
    options: ['Extinct', 'Extant', 'Extent', 'Extension'],
    correctIndex: 1,
    explanation: '"Extant" means still existing/surviving. "Extinct" means wiped out/no longer existing.',
    trick: 'ExtAnt = Alive today · ExtInct = In the grave · ExtEnt = range/degree.',
  },

  // ===== REASONING =====
  {
    id: 're-a-1',
    category: 'reasoning',
    type: 'application',
    prompt: 'Find the angle between clock hands at 4:20.',
    expression: 'θ = |30H − (11/2)M|',
    options: ['0°', '10°', '15°', '20°'],
    correctIndex: 1,
    explanation: 'θ = |30(4) − 5.5(20)| = |120 − 110| = 10°.',
    trick: '1:5 ratio clock shortcut (4:20, 5:25): angle is simply M / 2 = 20 / 2 = 10°!',
  },
  {
    id: 're-a-2',
    category: 'reasoning',
    type: 'application',
    prompt: 'If 14th from left and 19th from right in a single row, how many total students?',
    options: ['31', '32', '33', '34'],
    correctIndex: 1,
    explanation: 'Total = Left + Right − 1 = 14 + 19 − 1 = 32.',
    trick: 'Always subtract 1 so the person is not counted twice.',
  },
  {
    id: 're-a-3',
    category: 'reasoning',
    type: 'application',
    prompt: 'Find the next number: 0, 6, 24, 60, 120, ?',
    options: ['180', '196', '210', '216'],
    correctIndex: 2,
    explanation: 'Pattern is n³ − n: 6³ − 6 = 216 − 6 = 210.',
    trick: 'Memorize 0, 6, 24, 60, 120, 210 (classic SSC series favorite).',
  },
  {
    id: 're-r-1',
    category: 'reasoning',
    type: 'recall',
    prompt: 'In opposite alphabet pairing (A↔Z), what is the opposite letter of G (7)?',
    options: ['S (19)', 'T (20)', 'U (21)', 'R (18)'],
    correctIndex: 1,
    explanation: 'Opposite rank = 27 − 7 = 20, which is T (mnemonic: GT Road).',
    trick: 'Left rank + Right rank ALWAYS equals 27.',
  },

  // ===== GENERAL STUDIES =====
  {
    id: 'gs-r-1',
    category: 'gs',
    type: 'recall',
    prompt: 'Which Constitutional Article abolishes Untouchability?',
    options: ['Article 14', 'Article 16', 'Article 17', 'Article 21A'],
    correctIndex: 2,
    explanation: 'Article 17 under Right to Equality abolishes Untouchability in any form.',
    trick: 'Art. 17 = Untouchability · Art. 18 = Titles · Art. 21A = Education.',
  },
  {
    id: 'gs-r-2',
    category: 'gs',
    type: 'recall',
    prompt: 'Which Indian river crosses the Tropic of Cancer twice?',
    options: ['Narmada', 'Tapi', 'Mahi', 'Chambal'],
    correctIndex: 2,
    explanation: 'The Mahi River crosses the Tropic of Cancer twice while flowing westward.',
    trick: 'West-flowing mnemonic: NaMaSTe (Narmada, Mahi, Sabarmati, Tapi).',
  },
  {
    id: 'gs-r-3',
    category: 'gs',
    type: 'recall',
    prompt: 'Which metals make up the alloy Bronze?',
    options: ['Cu + Zn', 'Cu + Sn', 'Pb + Sn', 'Fe + Cr'],
    correctIndex: 1,
    explanation: 'Bronze is Copper (Cu) + Tin (Sn). Brass is Copper (Cu) + Zinc (Zn).',
    trick: '"BRAS-Z" has Zinc; Bronze has Tin (Sn).',
  },
  {
    id: 'gs-r-4',
    category: 'gs',
    type: 'recall',
    prompt: 'Deficiency of Vitamin C causes which disease?',
    options: ['Rickets', 'Beriberi', 'Scurvy', 'Night blindness'],
    correctIndex: 2,
    explanation: 'Vitamin C (Ascorbic Acid) deficiency leads to Scurvy (bleeding gums).',
    trick: 'Fat-soluble = KEDA · Water-soluble = B & C.',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateTableQuestion(index: number, mode: QuizMode): QuizQuestion {
  // Bias slightly toward harder SSC CGL tables (12–19) while covering 2–20
  const pool = [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 12, 13, 14, 16, 17, 18, 19];
  const a = pool[Math.floor(Math.random() * pool.length)];
  const b = Math.floor(Math.random() * 18) + 3; // 3..20
  const answer = a * b;

  const isMissingFactor = mode === 'application' ? true : mode === 'recall' ? false : Math.random() > 0.5;

  if (isMissingFactor) {
    const wrongSet = new Set<number>();
    while (wrongSet.size < 3) {
      const delta = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1);
      const candidate = b + delta;
      if (candidate > 0 && candidate !== b) wrongSet.add(candidate);
    }
    const rawOptions = shuffle([b, ...Array.from(wrongSet)]);
    return {
      id: `tbl-q-${index}-${a}-${b}-miss`,
      category: 'tables',
      type: 'application',
      prompt: `Solve for the missing multiplier in Table of ${a}:`,
      expression: `${a} × ? = ${answer}`,
      options: rawOptions.map(String),
      correctIndex: rawOptions.indexOf(b),
      explanation: `${answer} ÷ ${a} = ${b}, because ${a} × ${b} = ${answer}.`,
      trick: `Split cleanly: ${a} × 10 = ${a * 10}, remaining ${answer - a * 10} ÷ ${a} = ${b - 10}.`,
    };
  }

  const wrongSet = new Set<number>();
  const offsets = [a, -a, 10, -10, a + 2, -(a - 2), 2, -2, 6, -6];
  let guard = 0;
  while (wrongSet.size < 3 && guard < 40) {
    guard++;
    const off = offsets[Math.floor(Math.random() * offsets.length)];
    const candidate = answer + off;
    if (candidate > 0 && candidate !== answer) wrongSet.add(candidate);
  }
  const rawOptions = shuffle([answer, ...Array.from(wrongSet)]);
  return {
    id: `tbl-q-${index}-${a}-${b}`,
    category: 'tables',
    type: 'recall',
    prompt: `Quick-fire recall from Table of ${a}:`,
    expression: `${a} × ${b} = ?`,
    options: rawOptions.map(String),
    correctIndex: rawOptions.indexOf(answer),
    explanation: `${a} × ${b} = ${answer}.`,
    trick:
      b > 10
        ? `Break down: (${a} × 10) + (${a} × ${b - 10}) = ${a * 10} + ${a * (b - 10)} = ${answer}.`
        : `Round & adjust: close to ${a} × ${b + 1} = ${a * (b + 1)}.`,
  };
}

export function buildQuizSession(
  category: CategoryId | 'english' | 'reasoning' | 'gs',
  mode: QuizMode,
  count: number
): QuizQuestion[] {
  if (category === 'tables') {
    const generated: QuizQuestion[] = [];
    for (let i = 0; i < count; i++) {
      generated.push(generateTableQuestion(i, mode));
    }
    return generated;
  }

  let pool = QUIZ_BANK.filter((q) =>
    category === 'all' ? true : q.category === category
  );

  if (mode !== 'mixed') {
    pool = pool.filter((q) => q.type === mode);
  }

  const selected = shuffle(pool);

  // When playing "All" in mixed/recall/application, blend in 2 fresh table questions if count >= 5
  if (category === 'all' && count >= 5) {
    const tableBonus = count >= 10 ? 3 : 2;
    const base = selected.slice(0, Math.max(0, count - tableBonus));
    const extras: QuizQuestion[] = [];
    for (let i = 0; i < tableBonus; i++) {
      extras.push(generateTableQuestion(i, mode));
    }
    return shuffle([...base, ...extras]);
  }

  return selected.slice(0, count);
}
