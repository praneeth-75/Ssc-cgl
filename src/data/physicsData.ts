export type PhysicsAccent =
  | 'blue'
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'violet'
  | 'cyan'
  | 'teal';

export interface PhysicsFormulaItem {
  label: string;
  formula: string;
  unit?: string;
  note?: string;
}

export interface PhysicsTableData {
  id: string;
  title: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface PhysicsSection {
  id: string;
  title: string;
  summary?: string;
  bullets: string[];
  highlight?: string;
  pageRef?: number;
}

export interface PhysicsNumerical {
  id: string;
  question: string;
  given?: string;
  steps: string[];
  answer: string;
  pageRef?: number;
}

export interface PhysicsPageImage {
  pageNum: number;
  title: string;
  src: string;
}

export interface PhysicsChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: PhysicsAccent;
  sourcePdf: string;
  keyFormulas: PhysicsFormulaItem[];
  sections: PhysicsSection[];
  tables: PhysicsTableData[];
  solvedNumericals: PhysicsNumerical[];
  examOneLiners: string[];
  pages: PhysicsPageImage[];
}

export const PHYSICS_CHAPTERS: PhysicsChapter[] = [
  {
    id: 'physics-motion',
    number: '01',
    title: 'Motion',
    shortTitle: 'Motion',
    subtitle: 'Distance, displacement, speed, velocity, acceleration, graphs & circular motion',
    accent: 'blue',
    sourcePdf: '/assets/aistudio/1_MOTION_7a860237.pdf',
    keyFormulas: [
      { label: 'Speed', formula: 'S = D / T', unit: 'm/s', note: 'Scalar · SI units adopted 1960' },
      { label: 'Average Speed', formula: 'Total Distance / Total Time', unit: 'm/s', note: 'Used for non-uniform motion' },
      { label: 'km/h ↔ m/s', formula: '1 km/h = 5/18 m/s  |  1 m/s = 18/5 km/h', note: 'Fast SSC conversion' },
      { label: 'Velocity', formula: 'v = Displacement / Time', unit: 'm/s', note: 'Vector (speed + direction)' },
      { label: 'Acceleration', formula: 'a = (v − u) / Δt', unit: 'm/s²', note: 'Negative a = deceleration' },
      { label: '1st Eq. of Motion', formula: 'v = u + at', note: 'Horizontal / rectilinear motion' },
      { label: '2nd Eq. of Motion', formula: 's = ut + ½at²', note: 'Horizontal / rectilinear motion' },
      { label: '3rd Eq. of Motion', formula: 'v² − u² = 2as', note: 'Horizontal / rectilinear motion' },
      { label: 'Free Fall (a = g)', formula: 'v = u + gt  |  h = ut + ½gt²  |  v² − u² = 2gh', note: 'Starting from rest: u = 0' },
      { label: 'Against Gravity (a = −g)', formula: 'v = u − gt  |  h = ut − ½gt²  |  v² − u² = −2gh', note: 'Thrown vertically upwards' },
      { label: 'Centripetal Acceleration', formula: 'a_c = v² / r', unit: 'm/s²', note: 'Directed towards centre' },
      { label: 'Centripetal Force', formula: 'F = mv² / r', unit: 'N', note: 'Keeps body on circular path' },
    ],
    sections: [
      {
        id: 'motion-rest',
        title: 'Motion vs Rest · Distance & Displacement',
        summary: 'Motion is a relative change in position with respect to a fixed reference point (origin).',
        bullets: [
          'Opposite of Motion is Rest — both require a reference point / point of origin.',
          'Distance (Scalar): total path length covered by a body; always positive or zero.',
          'Displacement (Vector): shortest straight-line path between initial and final positions.',
          'Case 1 (50 m straight A → B): Distance = 50 m, Displacement = 50 m.',
          'Case 2 (50 m out and back to start): Distance = 100 m, Displacement = 0.',
        ],
        highlight: 'Odometer measures the total distance travelled by a vehicle.',
        pageRef: 1,
      },
      {
        id: 'motion-types',
        title: 'Types of Motion & Uniform vs Non-Uniform',
        bullets: [
          'Six types of motion: Vibratory, Linear (Rectilinear), Curvilinear, Oscillatory, Circular, and Rotary.',
          'Uniform Motion: equal distance covered in equal intervals of time (straight-line Distance–Time graph).',
          'Non-Uniform Motion: unequal distance in equal time intervals (curved Distance–Time graph).',
          'Speed triangle: S = D / T, D = S × T, T = D / S (SI unit: m/s; SI system established in 1960).',
        ],
        pageRef: 2,
      },
      {
        id: 'motion-scalar-vector',
        title: 'Scalar vs Vector Quantities & Velocity',
        bullets: [
          'Scalar Quantity: only numerical value (magnitude) — e.g., Distance, Speed, Time.',
          'Vector Quantity: numerical value + direction — e.g., Displacement, Velocity, Acceleration.',
          'Velocity = Speed + Direction = Displacement / Time (SI unit: m/s).',
          'Acceleration is the rate of change of velocity; velocity changes even if speed stays constant (e.g., 5 m/s) whenever direction changes.',
        ],
        pageRef: 3,
      },
      {
        id: 'motion-graphs',
        title: 'Motion Graphs & Their Slopes / Areas',
        bullets: [
          'Distance–Time graph: Slope = Speed; Area = Motion.',
          'Displacement–Time graph: Slope = Velocity.',
          'Velocity–Time graph: Slope = Acceleration; Area under the curve = Displacement.',
          'Deceleration (retardation) means reduction in speed (negative acceleration).',
        ],
        highlight: 'V–T graph area directly gives Displacement — frequently tested in SSC.',
        pageRef: 4,
      },
      {
        id: 'motion-utsav',
        title: 'Equations of Motion (“UTSAV” Concept)',
        summary: 'Five variables govern straight-line (rectilinear) motion: u, t, s, a, v.',
        bullets: [
          'u = initial velocity, t = time, s = distance/displacement, a = acceleration, v = final velocity.',
          'Stationary free fall starting from rest: u = 0, a = g (acceleration due to gravity).',
          'Motion against gravity (object thrown upward): a = −g.',
          'Uniform Circular Motion: speed stays constant, direction & velocity change at every point along the tangent; centripetal acceleration (v²/r) points towards the centre.',
        ],
        pageRef: 5,
      },
    ],
    tables: [
      {
        id: 'motion-scalar-vector-tbl',
        title: 'Scalar vs Vector Quantities',
        headers: ['Feature', 'Scalar Quantity', 'Vector Quantity'],
        rows: [
          ['Definition', 'Only numerical value (magnitude)', 'Numerical value + Direction'],
          ['Examples', 'Distance, Speed, Time', 'Displacement, Velocity, Acceleration'],
          ['Can be Zero/Negative?', 'Distance ≥ 0, Speed ≥ 0', 'Can be +, −, or 0'],
        ],
      },
      {
        id: 'motion-graphs-tbl',
        title: 'Quick Graph Decoder',
        headers: ['Graph', 'Slope Gives', 'Area Gives'],
        rows: [
          ['Distance – Time', 'Speed', 'Motion'],
          ['Displacement – Time', 'Velocity', '—'],
          ['Velocity – Time', 'Acceleration', 'Displacement'],
        ],
      },
    ],
    solvedNumericals: [
      {
        id: 'm-num-1',
        question: 'An object travels 16 m in 4 s and then another 16 m in 2 s. Find its Average Speed.',
        steps: [
          'Total Distance = 16 + 16 = 32 m',
          'Total Time = 4 + 2 = 6 s',
          'Average Speed = 32 / 6 = 5.33 m/s',
        ],
        answer: '5.33 m/s',
        pageRef: 2,
      },
      {
        id: 'm-num-2',
        question: 'Usha swims in a 90 m long pool, covering 180 m in 1 minute from one end to the other and back along the same straight path. Find average speed and average velocity.',
        steps: [
          'Time = 1 min = 60 s',
          'Avg. Speed = Total Distance / Time = 180 / 60 = 3 m/s',
          'Net Displacement = 0 m (returns to starting point)',
          'Avg. Velocity = 0 / 60 = 0 m/s',
        ],
        answer: 'Avg. Speed = 3 m/s · Avg. Velocity = 0 m/s',
        pageRef: 3,
      },
      {
        id: 'm-num-3',
        question: 'Starting from rest, Rahul pedals his bicycle to 6 m/s in 30 s, then brakes so velocity drops to 4 m/s in the next 5 s. Find acceleration in both cases.',
        steps: [
          'Case 1: u = 0, v = 6 m/s, t = 30 s → a = (6 − 0) / 30 = 1/5 = 0.2 m/s²',
          'Case 2: u = 6 m/s, v = 4 m/s, t = 5 s → a = (4 − 6) / 5 = −2/5 = −0.4 m/s²',
        ],
        answer: '0.2 m/s² and −0.4 m/s²',
        pageRef: 4,
      },
      {
        id: 'm-num-4',
        question: 'A train starting from rest attains 72 km/h in 5 minutes with uniform acceleration. Find (i) acceleration and (ii) distance travelled.',
        given: 'u = 0, v = 72 km/h = 72 × 5/18 = 20 m/s, t = 5 × 60 = 300 s',
        steps: [
          'a = (v − u) / t = (20 − 0) / 300 = 1/15 m/s²',
          's = ut + ½at² = 0 + ½ × (1/15) × (300)² = 3000 m = 3 km',
        ],
        answer: 'a = 1/15 m/s² · s = 3 km (3000 m)',
        pageRef: 6,
      },
      {
        id: 'm-num-5',
        question: 'A car accelerates uniformly from 18 km/h to 36 km/h in 5 s. Calculate acceleration and distance covered.',
        given: 'u = 18 × 5/18 = 5 m/s, v = 36 × 5/18 = 10 m/s, t = 5 s',
        steps: [
          'a = (10 − 5) / 5 = 5 / 5 = 1 m/s²',
          's = ut + ½at² = 5(5) + ½(1)(5²) = 25 + 12.5 = 37.5 m',
        ],
        answer: 'a = 1 m/s² · s = 37.5 m',
        pageRef: 6,
      },
      {
        id: 'm-num-6',
        question: 'An athlete completes one round of a circular track of diameter 100 m in 20 s. What are the displacements after 1 minute and after 10 s respectively?',
        steps: [
          '1 min = 60 s → 60 / 20 = 3 complete rounds → back at start A → Displacement = 0 m',
          'After 10 s → ½ round → opposite point B → Displacement = diameter = 100 m',
        ],
        answer: '0 m (after 1 min) and 100 m (after 10 s)',
        pageRef: 7,
      },
    ],
    examOneLiners: [
      'When an object returns to its starting point, distance is positive while displacement is zero.',
      'Uniform circular motion is an accelerated motion because velocity direction changes at every point.',
      'Remember: multiply by 5/18 to convert km/h to m/s, and by 18/5 for m/s to km/h.',
      'Slope of Velocity–Time graph gives acceleration; area under V–T graph gives displacement.',
      'Note: PDF page 6 prints acceleration unit as "m/s" in two places — the correct SI unit is m/s².',
    ],
    pages: [
      { pageNum: 1, title: 'Motion, Rest, Distance & Displacement', src: '/assets/physics/ch1/page-1.jpg' },
      { pageNum: 2, title: 'Types of Motion, Uniform/Non-Uniform & Speed', src: '/assets/physics/ch1/page-2.jpg' },
      { pageNum: 3, title: 'Velocity, Scalar vs Vector & Acceleration Intro', src: '/assets/physics/ch1/page-3.jpg' },
      { pageNum: 4, title: 'Acceleration Formula, Bicycle Problem & Graphs', src: '/assets/physics/ch1/page-4.jpg' },
      { pageNum: 5, title: '3 Equations of Motion (UTSAV Concept)', src: '/assets/physics/ch1/page-5.jpg' },
      { pageNum: 6, title: 'Solved Numericals — Train & Car Acceleration', src: '/assets/physics/ch1/page-6.jpg' },
      { pageNum: 7, title: 'Uniform Circular Motion & Centripetal Force', src: '/assets/physics/ch1/page-7.jpg' },
    ],
  },

  {
    id: 'physics-force-laws',
    number: '02',
    title: 'Force and Laws of Motion',
    shortTitle: 'Force & Laws',
    subtitle: 'Balanced/unbalanced forces, friction, inertia, Newton’s 3 laws, impulse & momentum',
    accent: 'indigo',
    sourcePdf: '/assets/aistudio/2_FORCE_AND_LAWS_OF_MOTION_da56d26d.pdf',
    keyFormulas: [
      { label: 'Force (2nd Law)', formula: 'F = m × a = m(v − u) / t', unit: 'N (kg·m/s²)', note: 'F & a vector · m scalar' },
      { label: 'Momentum', formula: 'p = m × v', unit: 'kg·m/s', note: 'Vector quantity' },
      { label: 'Impulse', formula: 'J = F × Δt = m × Δv', unit: 'N·s', note: 'Force for very short duration' },
      { label: 'Torque', formula: 'τ = r × F', unit: 'N·m', note: 'Rotational force' },
      { label: 'Angular Momentum', formula: 'L = r × p', unit: 'kg·m²/s', note: 'Rotational analog of momentum' },
      { label: 'Conservation of Momentum', formula: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', note: 'No external unbalanced force' },
      { label: 'Order of Friction', formula: 'Static > Sliding (Kinetic) > Rolling', note: '1 > 2 > 3' },
    ],
    sections: [
      {
        id: 'force-balanced',
        title: 'Effects of Force · Balanced vs Unbalanced',
        bullets: [
          'Force can: bring a resting body to motion, stop a moving body, speed up/slow down, change direction, or change shape/size.',
          'Balanced Forces: cancel each other out → Net Force (F_net) = 0, Acceleration = 0 (e.g., 10 N vs 10 N).',
          'Unbalanced Forces: do not cancel → F_net ≠ 0 → produces a change in velocity (e.g., 30 N vs 10 N → F_net = 20 N; note PDF page 1 has a small typo writing 30−20=10 N).',
          'SI unit of Force: Newton (N) = kg·m/s².',
        ],
        pageRef: 1,
      },
      {
        id: 'force-types',
        title: 'Contact vs Non-Contact · Conservative vs Non-Conservative',
        bullets: [
          'Contact Forces: Frictional force, Spring force, Muscular force.',
          'Non-Contact Forces: Magnetic force, Gravitational force, Electrostatic force.',
          'Conservative Force: work is independent of path (depends only on initial & final points); work in a closed path = 0. Examples: gravitational, non-contact forces, and spring force (exception among contact forces).',
          'Non-Conservative Force: work depends on path taken (e.g., frictional force).',
          'Fluid Friction (Drag): resists motion of an object moving through a fluid.',
        ],
        highlight: 'Order of Friction: Static (1) > Sliding / Kinetic (2) > Rolling (3).',
        pageRef: 2,
      },
      {
        id: 'force-newton-1-2',
        title: 'Galileo, Newton’s 1st Law (Inertia) & 2nd Law',
        bullets: [
          'Galileo deduced via inclined planes that objects move at constant speed when no force acts. Works: De Motu, and first book La Bilancetta (The Little Balance, 1586).',
          '1st Law (Law of Inertia): a body stays at rest or in uniform motion unless acted on by an external force. Inertia ∝ Mass.',
          'Types of Inertia: Inertia of rest, Inertia of motion, Inertia of direction.',
          'Examples: dry leaves/fruits fall when a tree is shaken; passenger moves forward when a car brakes abruptly.',
          '2nd Law: Force = rate of change of momentum = (mv − mu) / t = ma. Truck (high mass) vs Bullet bike (high velocity).',
          'Torque (τ = r × F): rotational force about an axis. Angular momentum: L = r × p.',
        ],
        pageRef: 3,
      },
      {
        id: 'force-newton-3',
        title: 'Impulse, Newton’s 3rd Law & Conservation of Momentum',
        bullets: [
          'Impulse: large force applied for a very short duration → F·Δt = m·Δv.',
          '3rd Law (Action–Reaction): for every action, there is an equal and opposite reaction (e.g., person stepping off a boat pushes boat back).',
          'Balloon (air goes down → balloon rises) and Rocket (hot gas expelled down → rocket moves up) work on 3rd Law + Conservation of Momentum.',
          'Conservation of Momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (velocity changes, not mass).',
        ],
        pageRef: 5,
      },
    ],
    tables: [
      {
        id: 'force-types-tbl',
        title: 'Classification of Forces',
        headers: ['Category', 'Definition / Rule', 'Examples'],
        rows: [
          ['Contact Force', 'Physical touch required', 'Frictional, Spring, Muscular'],
          ['Non-Contact Force', 'Acts at a distance', 'Magnetic, Gravitational, Electrostatic'],
          ['Conservative Force', 'Path-independent; closed loop W = 0', 'Gravitational, Electrostatic, Spring*'],
          ['Non-Conservative Force', 'Path-dependent work', 'Frictional force, fluid drag'],
        ],
      },
    ],
    solvedNumericals: [
      {
        id: 'f-num-1',
        question: 'A constant force acts on a 5 kg object for 2 s, raising velocity from 3 m/s to 7 m/s. Find the force. If applied for 5 s, what would be the final velocity?',
        steps: [
          'F = m(v − u) / t = 5 × (7 − 3) / 2 = 5 × 4 / 2 = 10 N',
          'For t = 5 s: 10 = 5 × (v − 3) / 5 → 10 = v − 3 → v = 13 m/s',
        ],
        answer: 'F = 10 N · Final velocity = 13 m/s',
        pageRef: 4,
      },
      {
        id: 'f-num-2',
        question: 'A 40 kg girl jumps horizontally at 5 m/s onto a stationary 3 kg cart with frictionless wheels. Find their common velocity.',
        steps: [
          'm_g u₁ + m_c u₂ = (m_g + m_c) × V',
          '40 × 5 + 3 × 0 = (40 + 3) × V',
          '200 = 43 V → V = 200 / 43 ≈ 4.65 m/s',
        ],
        answer: '4.65 m/s',
        pageRef: 6,
      },
    ],
    examOneLiners: [
      'Newton’s 1st Law defines Force & Inertia; 2nd Law measures Force (F = ma); 3rd Law gives direction/pairs.',
      'Spring force is a contact force yet acts as a conservative force — a classic SSC exception.',
      'Static friction > Sliding (kinetic) friction > Rolling friction.',
      'Rocket propulsion obeys both Newton’s 3rd Law and Law of Conservation of Momentum.',
    ],
    pages: [
      { pageNum: 1, title: 'Force, Balanced vs Unbalanced Forces', src: '/assets/physics/ch2/page-1.jpg' },
      { pageNum: 2, title: 'Contact/Non-Contact, Conservative & Friction', src: '/assets/physics/ch2/page-2.jpg' },
      { pageNum: 3, title: 'Galileo, 1st & 2nd Laws, Inertia & Momentum', src: '/assets/physics/ch2/page-3.jpg' },
      { pageNum: 4, title: '2nd Law Numerical, Impulse & 3rd Law', src: '/assets/physics/ch2/page-4.jpg' },
      { pageNum: 5, title: 'Balloon, Rocket & Conservation of Momentum', src: '/assets/physics/ch2/page-5.jpg' },
      { pageNum: 6, title: 'Solved Numerical — Girl & Cart Momentum', src: '/assets/physics/ch2/page-6.jpg' },
    ],
  },

  {
    id: 'physics-gravitation-work',
    number: '03',
    title: 'Gravitation & Work Done',
    shortTitle: 'Gravitation & Work',
    subtitle: 'Kepler’s laws, g, pressure, Pascal/Archimedes/Bernoulli, work, KE/PE, power & one-liners',
    accent: 'emerald',
    sourcePdf: '/assets/aistudio/3_GRAVITATION___WORK_DONE_82d1f56b.pdf',
    keyFormulas: [
      { label: 'Universal Gravitation', formula: 'F = G m₁m₂ / r²', unit: 'N', note: 'G = 6.67 × 10⁻¹¹ N·m²/kg² (Cavendish, 1798)' },
      { label: 'Electrostatic Force', formula: 'F = (1/4πε₀) q₁q₂ / r²', unit: 'N', note: 'Charge unit: Coulomb' },
      { label: 'Kepler’s 3rd Law', formula: 'T² ∝ r³ (or a³)', note: 'Mercury: 88 days · Neptune: 165 yrs' },
      { label: 'Weight & Gravity', formula: 'W = m × g  |  g = GM / R²', unit: 'N', note: 'g ≈ 9.8 m/s² · Moon g = g/6' },
      { label: 'Pressure', formula: 'P = Thrust / Area', unit: 'Pa (N/m²)', note: '1 atm = 1.013 × 10⁵ Pa = 1.013 bar' },
      { label: 'Force CGS Conversion', formula: '1 Newton = 10⁵ Dyne', note: 'High-yield unit conversion' },
      { label: 'Pascal’s Law', formula: 'F₁ / A₁ = F₂ / A₂', note: 'Hydraulic lift principle (1653)' },
      { label: 'Density & R.D.', formula: 'ρ = Mass / Volume  |  R.D. = ρ_sub / ρ_water', unit: 'kg/m³', note: 'Relative density has NO unit' },
      { label: 'Bernoulli’s Principle', formula: 'P + ½ρv² + ρgh = Constant', note: 'Higher fluid speed → lower pressure' },
      { label: 'Work Done', formula: 'W = F · S · cos θ', unit: 'Joule (N·m)', note: 'Scalar · Zero if θ = 90° or S = 0' },
      { label: 'Kinetic Energy', formula: 'KE = ½mv² = p² / (2m)', unit: 'Joule', note: 'Double p → KE becomes 4×' },
      { label: 'Potential Energy', formula: 'PE = mgh', unit: 'Joule', note: 'Stored due to height/position' },
      { label: 'Escape Velocity (Earth)', formula: 'v_e ≈ 11.2 km/s', note: 'Minimum speed to leave Earth' },
      { label: 'Power & Horsepower', formula: 'P = W / t = F × v  |  1 HP = 746 W', unit: 'Watt (J/s)', note: '1 HP = 0.746 kW · 1 kW = 1000 W' },
    ],
    sections: [
      {
        id: 'grav-laws',
        title: 'Universal Gravitation & Kepler’s Laws (1609)',
        bullets: [
          'Both Gravitational and Electrostatic forces are non-contact and conservative (work in closed path = 0).',
          'Universal gravitational constant G = 6.67 × 10⁻¹¹ N·m²/kg², discovered by Henry Cavendish (1798).',
          'Kepler’s 1st Law (Law of Orbits): planets move in elliptical orbits with the Sun at one focus.',
          'Kepler’s 2nd Law (Law of Areas): equal areas swept in equal intervals of time.',
          'Kepler’s 3rd Law (Law of Periods): T² ∝ r³ — Mercury (nearest, 88 days) vs Neptune (farthest, 165 years).',
        ],
        pageRef: 1,
      },
      {
        id: 'grav-mass-weight',
        title: 'Variation of g · Mass vs Weight',
        bullets: [
          'Earth is slightly flattened at the poles → g is HIGHER at poles than at the equator.',
          'Value of g decreases with BOTH altitude (height above Earth) and depth (inside Earth).',
          'Gravity on the Moon = 1/6th of Earth’s gravity.',
          'Weight becomes zero at the centre of the Earth; Mass never becomes zero.',
        ],
        pageRef: 2,
      },
      {
        id: 'grav-fluids',
        title: 'Thrust, Pressure, Pascal, Archimedes & Bernoulli',
        bullets: [
          'Thrust: force acting perpendicular to a surface (Vector, unit: N).',
          'Pressure = Thrust / Area (Scalar, unit: Pascal = N/m² = kg/(m·s²), named after Blaise Pascal).',
          'Fluid pressure increases with depth. Upward force exerted by liquid is Buoyant force (Upthrust).',
          'Pascal’s Law (1653, published 1663): basis of hydraulic lifts and brakes (F₁/A₁ = F₂/A₂).',
          'Archimedes’ Principle (~250 BC): buoyant force = weight of displaced water.',
          'Ice melting in a glass of water keeps the water level SAME.',
          'River water (no salt, lower density) → less buoyant force; Sea water (salt, higher density) → higher buoyant force.',
          'Bernoulli’s Principle: Pressure energy + Kinetic energy + Potential energy = Constant (faster flow → lower pressure).',
        ],
        pageRef: 4,
      },
      {
        id: 'grav-work-energy',
        title: 'Work, Energy, Conservation & Power',
        bullets: [
          'Work = F·S·cos θ (Scalar, SI unit: Joule, named after James Prescott Joule).',
          'Positive work: θ = 0° (force parallel to displacement). Negative work: θ = 180° (antiparallel).',
          'Zero work: displacement = 0 OR θ = 90° (e.g., pushing a wall, carrying load horizontally, centripetal force).',
          'Sun is the biggest source of energy. Falling body converts PE → KE; at max height v=0, KE=0, PE=max; at midpoint (x/2) KE = PE.',
          'Law of Conservation of Energy = 1st Law of Thermodynamics (energy cannot be created or destroyed, only converted).',
          'Electric Bulb converts Electrical → Light + Heat; filament is Tungsten (W, Atomic no. 74, MP ≈ 3422°C).',
        ],
        highlight: 'KE = p² / (2m): if momentum doubles, Kinetic Energy becomes 4 times!',
        pageRef: 6,
      },
    ],
    tables: [
      {
        id: 'grav-mass-weight-tbl',
        title: 'Mass vs Weight',
        headers: ['Property', 'Mass', 'Weight'],
        rows: [
          ['Definition', 'Quantity of matter in a body', 'Gravitational force (W = mg)'],
          ['Quantity Type', 'Scalar', 'Vector'],
          ['Changes with place?', 'Constant everywhere', 'Varies with g (1/6 on Moon)'],
          ['Can be Zero?', 'Never zero', 'Zero at Earth’s centre'],
          ['SI Unit', 'Kilogram (kg)', 'Newton (N)'],
        ],
      },
      {
        id: 'grav-density-tbl',
        title: 'Density of Common Substances (g/mL)',
        caption: 'Source: Chapter 3 class notes density chart (note: 1 g/mL = 1000 kg/m³)',
        headers: ['Substance', 'Density (g/mL)', 'Substance', 'Density (g/mL)'],
        rows: [
          ['Hydrogen', '0.000089', 'Aluminum', '2.70'],
          ['CO₂', '0.0019', 'Iron', '7.86'],
          ['Cork', '0.21', 'Copper', '8.92'],
          ['Oak wood', '0.71', 'Lead', '11.34'],
          ['Ethyl alcohol', '0.79', 'Mercury', '13.59'],
          ['Water', '1.00', 'Gold', '19.30'],
          ['Magnesium', '1.74', 'Table salt', '2.16'],
          ['Sand', '2.32', '—', '—'],
        ],
      },
      {
        id: 'grav-energy-conv-tbl',
        title: 'Energy Conversion Devices (High-Yield SSC)',
        headers: ['Device / Process', 'Energy Conversion'],
        rows: [
          ['Dynamo / Generator', 'Mechanical → Electrical'],
          ['Electric Motor', 'Electrical → Mechanical'],
          ['Microphone', 'Sound → Electrical'],
          ['Loudspeaker', 'Electrical → Sound'],
          ['Photosynthesis', 'Light → Chemical'],
          ['Battery / Cell', 'Chemical → Electrical'],
          ['Electric Bulb', 'Electrical → Light + Heat'],
        ],
      },
    ],
    solvedNumericals: [
      {
        id: 'g-num-1',
        question: 'If the momentum of a body is doubled (keeping mass constant), what happens to its Kinetic Energy?',
        steps: [
          'KE = p² / (2m)',
          'New momentum p′ = 2p → KE′ = (2p)² / (2m) = 4 × [p² / (2m)] = 4 × KE',
        ],
        answer: 'Kinetic Energy becomes 4 times',
        pageRef: 6,
      },
      {
        id: 'g-num-2',
        question: 'A body of mass 60 kg is taken from Earth to the Moon. What happens to its mass and weight?',
        steps: [
          'Mass is constant everywhere → stays 60 kg',
          'Weight on Earth ≈ 60 × 9.8 = 588 N',
          'Weight on Moon = (1/6) × 588 = 98 N',
        ],
        answer: 'Mass stays 60 kg · Weight becomes 1/6th (98 N)',
        pageRef: 8,
      },
    ],
    examOneLiners: [
      'Galileo first proved that all objects fall with the same acceleration (g) in a vacuum.',
      'At half the maximum height (x/2) of a falling body, Kinetic Energy equals Potential Energy (KE = PE).',
      'An apple taken to a mountain top weighs slightly LESS because g decreases with altitude.',
      'Free fall, lifting a weight, and an army parade are examples of rectilinear motion.',
      'Oscillatory motion moves to-and-fro along the same path; Periodic motion repeats at equal time intervals.',
      'Note: PDF page 8 writes "mass 60 N" in one MCQ — mass is always measured in kg while weight is in Newton (N).',
    ],
    pages: [
      { pageNum: 1, title: 'Gravitation, Electrostatic & Kepler’s Laws', src: '/assets/physics/ch3/page-1.jpg' },
      { pageNum: 2, title: 'Mass vs Weight & Variation in g', src: '/assets/physics/ch3/page-2.jpg' },
      { pageNum: 3, title: 'Thrust, Pressure, Buoyancy & Pascal’s Law', src: '/assets/physics/ch3/page-3.jpg' },
      { pageNum: 4, title: 'Archimedes’ Principle, Density & Bernoulli', src: '/assets/physics/ch3/page-4.jpg' },
      { pageNum: 5, title: 'Work Done (+/−/0) & Density Reference Table', src: '/assets/physics/ch3/page-5.jpg' },
      { pageNum: 6, title: 'Kinetic Energy, Momentum Relation & PE', src: '/assets/physics/ch3/page-6.jpg' },
      { pageNum: 7, title: 'Escape Velocity, Energy Conversion & Power', src: '/assets/physics/ch3/page-7.jpg' },
      { pageNum: 8, title: 'Horsepower, Bulb Filament & SSC One-Liners', src: '/assets/physics/ch3/page-8.jpg' },
    ],
  },

  {
    id: 'physics-sound',
    number: '04',
    title: 'Sound',
    shortTitle: 'Sound',
    subtitle: 'Longitudinal vs transverse waves, pitch, loudness, Mach number, echo, ultrasound & SONAR',
    accent: 'amber',
    sourcePdf: '/assets/aistudio/4_SOUND_d56f0f14.pdf',
    keyFormulas: [
      { label: 'Frequency', formula: 'ν = 1 / T', unit: 'Hz (s⁻¹)', note: 'Determines pitch (shrillness)' },
      { label: 'Audible Range (Humans)', formula: '20 Hz – 20,000 Hz', note: '<20 Hz Infrasonic · >20 kHz Ultrasonic' },
      { label: 'Loudness Unit', formula: 'dB (decibel)', note: 'Safe limit 0–130 dB (>130 dB = noise)' },
      { label: 'Mach Number', formula: 'Mach = Body Speed / Sound Speed', note: 'In the same medium' },
      { label: 'Speed Order', formula: 'Solid > Liquid > Gas', note: 'Air (25°C) = 346 m/s · Light = 3×10⁸ m/s' },
      { label: 'Min Echo Distance', formula: '17.2 m', note: 'Distinct reflected sound delay' },
    ],
    sections: [
      {
        id: 'sound-propagation',
        title: 'Production, Mechanical Waves & Longitudinal Motion',
        bullets: [
          'Sound is a form of energy produced by vibrating objects (e.g., vocal cords).',
          'Mechanical wave: REQUIRES a medium to propagate (e.g., sound waves). Non-mechanical wave: NO medium needed (e.g., light waves).',
          'Longitudinal waves: particles vibrate PARALLEL to wave direction (sound/pressure waves). Consists of Compression (particles close, density↑, pressure↑) and Rarefaction (particles far apart).',
          'Transverse waves: particles vibrate PERPENDICULAR to wave direction (Crest, Trough, Wavelength, Amplitude, Cycle).',
          'In wave propagation, particles only oscillate about their mean position — they do not travel forward.',
        ],
        pageRef: 2,
      },
      {
        id: 'sound-characteristics',
        title: 'Frequency, Pitch, Amplitude, Loudness & Timbre',
        bullets: [
          'Frequency (ν = 1/T, unit: s⁻¹ or Hertz) determines PITCH. Girls have higher pitch/shrillness because vocal cords vibrate faster.',
          'Amplitude (max displacement from mean position) determines LOUDNESS (unit: decibel, dB). Limit 0–130 dB; above 130 dB is noise.',
          'Timbre: quality of sound (distinguishes instruments). Note: sound that is a mixture of several frequencies.',
          'Classic SSC comparison: Mosquito → high frequency, high pitch; Lion → high amplitude, high loudness.',
        ],
        highlight: 'Mosquito: frequency↑ pitch↑  ·  Lion: amplitude↑ loudness↑',
        pageRef: 4,
      },
      {
        id: 'sound-mach-echo',
        title: 'Audible Range, Mach Number, Echo & Reverberation',
        bullets: [
          'Infrasonic: < 20 Hz (heard by some animals). Audible: 20 Hz – 20,000 Hz. Ultrasonic: > 20,000 Hz.',
          'Subsonic (Mach < 1) · Transonic (0.8–1.2) · Supersonic (> 1 to ≤ 5) · Hypersonic (> 5).',
          'Echo: distinct reflection of sound arriving with delay — minimum distance required is 17.2 m.',
          'Reverberation: repeated reflection of sound (used in megaphone, horn, stethoscope).',
        ],
        pageRef: 5,
      },
      {
        id: 'sound-ultrasound-sonar',
        title: 'Applications of Ultrasound & SONAR',
        bullets: [
          'Ultrasound has very high penetrating power; naturally produced by bats and dolphins.',
          'Medical uses: monitoring fetus growth (banned for gender determination), detecting/breaking kidney stones, scanning internal organs.',
          'SONAR (Sound Navigation and Ranging): detects and locates underwater objects by sending sound waves and measuring reflected echoes.',
        ],
        pageRef: 6,
      },
    ],
    tables: [
      {
        id: 'sound-speed-tbl',
        title: 'Speed of Sound in Different Media at 25°C',
        headers: ['State', 'Substance', 'Speed (m/s)'],
        rows: [
          ['Solids', 'Aluminium', '6420'],
          ['Solids', 'Nickel', '6040'],
          ['Solids', 'Steel', '5960'],
          ['Solids', 'Iron', '5950'],
          ['Solids', 'Brass', '4700'],
          ['Solids', 'Glass (Flint)', '3980'],
          ['Liquids', 'Water (Sea)', '1531'],
          ['Liquids', 'Water (Distilled)', '1498'],
          ['Liquids', 'Ethanol', '1207'],
          ['Liquids', 'Methanol', '1103'],
          ['Gases', 'Hydrogen', '1284'],
          ['Gases', 'Helium', '965'],
          ['Gases', 'Air', '346'],
          ['Gases', 'Oxygen', '316'],
          ['Gases', 'Sulphur dioxide', '213'],
        ],
      },
    ],
    solvedNumericals: [],
    examOneLiners: [
      'Sound cannot travel through a vacuum because it is a mechanical longitudinal wave.',
      'Speed of sound is fastest in Aluminium (6420 m/s among listed solids) and slowest in gases like SO₂ (213 m/s).',
      'Minimum reflecting surface distance for hearing a distinct echo in air is 17.2 m.',
      'SONAR stands for Sound Navigation and Ranging.',
      'Stethoscope works on the principle of multiple/repeated reflection of sound.',
    ],
    pages: [
      { pageNum: 1, title: 'Sound Production, Mechanical vs Non-Mechanical', src: '/assets/physics/ch4/page-1.jpg' },
      { pageNum: 2, title: 'Longitudinal vs Transverse Waves', src: '/assets/physics/ch4/page-2.jpg' },
      { pageNum: 3, title: 'Density Variations, Frequency & Amplitude', src: '/assets/physics/ch4/page-3.jpg' },
      { pageNum: 4, title: 'Waveforms, Pitch vs Loudness & Timbre', src: '/assets/physics/ch4/page-4.jpg' },
      { pageNum: 5, title: 'Audible Range, Mach No, Speed Table & Echo', src: '/assets/physics/ch4/page-5.jpg' },
      { pageNum: 6, title: 'Reverberation, Ultrasound & SONAR', src: '/assets/physics/ch4/page-6.jpg' },
    ],
  },

  {
    id: 'physics-optics',
    number: '05',
    title: 'Reflection & Refraction',
    shortTitle: 'Reflection & Refraction',
    subtitle: 'Plane/spherical mirrors, sign convention, Snell’s law, refractive index, lenses & power',
    accent: 'rose',
    sourcePdf: '/assets/aistudio/5_REFLECTION_AND_REFRACTION_95fd8939.pdf',
    keyFormulas: [
      { label: 'Laws of Reflection', formula: '∠i = ∠r', note: 'Incident, reflected & normal in same plane' },
      { label: 'Focal Length & Radius', formula: 'f = R / 2  |  C = 2F', note: 'Spherical mirrors' },
      { label: 'Mirror Formula', formula: '1/v + 1/u = 1/f', note: 'Concave f: −ve · Convex f: +ve · u: always −ve' },
      { label: 'Mirror Magnification', formula: 'm = h_i / h_o = −v / u', note: '−ve = real & inverted · +ve = virtual & erect' },
      { label: 'Snell’s Law', formula: 'sin i / sin r = μ = n₂ / n₁', note: 'No bending at θ = 90° (normal)' },
      { label: 'Refractive Index', formula: 'n = c / v  |  n_QP = v_P / v_Q', note: 'c = 3 × 10⁸ m/s · Diamond = 2.42 (max)' },
      { label: 'Lens Formula', formula: '1/f = 1/v − 1/u', note: 'Convex f: +ve · Concave f: −ve' },
      { label: 'Lens Magnification', formula: 'm = h_i / h_o = v / u', note: 'Note +v/u (opposite sign to mirror)' },
      { label: 'Power of Lens', formula: 'P = 1 / f (in m) = 100 / f (in cm)', unit: 'Dioptre (D = m⁻¹)', note: 'Convex: +D · Concave: −D' },
    ],
    sections: [
      {
        id: 'opt-nature-mirrors',
        title: 'Nature of Light, Reflection & Plane Mirror',
        bullets: [
          'Light has dual nature (wave + particle); it is a transverse EM wave that travels in vacuum and can be polarised.',
          'Young’s Double Slit Experiment proved wave nature; Photoelectric Effect first observed by Heinrich Rudolf Hertz (1887).',
          'Albert Einstein (1905) explained the photoelectric effect using photons (particle nature) — awarded the 1921 Nobel Prize.',
          'Plane Mirror image: same size, image distance = object distance, virtual & erect, laterally inverted (L ↔ R).',
          'Real image: forms on screen, inverted, same side. Virtual image: cannot be caught on screen, erect.',
        ],
        pageRef: 2,
      },
      {
        id: 'opt-uses',
        title: 'Uses of Concave & Convex Mirrors',
        bullets: [
          'Concave Mirror (Converging): shaving mirrors, torchlight/headlights, solar furnace, dentist mirror (object kept between P & F for magnified virtual image).',
          'Convex Mirror (Diverging): vehicle rear-view mirrors (wide field of view, erect diminished image), ATM security, sunglasses, streetlight reflectors.',
          'Sign Convention: object distance u is ALWAYS negative; Concave focal length f is −ve; Convex f is +ve.',
        ],
        pageRef: 6,
      },
      {
        id: 'opt-refraction',
        title: 'Refraction of Light & Glass Slab',
        bullets: [
          'Rarer → Denser medium (e.g., air → water/glass): light bends TOWARDS the normal (∠i > ∠r).',
          'Denser → Rarer medium (e.g., glass → air): light bends AWAY from the normal (∠i < ∠r).',
          'Same density medium OR incidence at 90° (perpendicular): NO refraction/bending occurs.',
          'Rectangular glass slab causes lateral displacement with angle of incidence equal to angle of emergence (∠i = ∠e).',
        ],
        pageRef: 8,
      },
      {
        id: 'opt-lenses',
        title: 'Spherical Lenses, Power & Diffraction',
        bullets: [
          'Convex lens (bulged centre, narrow edges) = Converging (mirrors behaviour of Concave mirror). Used for hypermetropia, magnifying glass, camera.',
          'Concave lens (narrow centre, wider edges) = Diverging (mirrors behaviour of Convex mirror). Used for myopia.',
          'Power of a Lens P = 1/f (m), SI unit: Dioptre (D = m⁻¹). Positive for convex, negative for concave. For combined lenses: P = P₁ + P₂ + P₃.',
          'Diffraction: bending of light waves around the sharp edges/corners of an obstacle.',
        ],
        pageRef: 12,
      },
    ],
    tables: [
      {
        id: 'opt-concave-mirror-tbl',
        title: 'Image Formation — Concave Mirror (6 Cases)',
        headers: ['Object Position', 'Image Position', 'Nature & Size'],
        rows: [
          ['At infinity (∞)', 'At Focus (F)', 'Real, inverted, extremely diminished'],
          ['Beyond C', 'Between C and F', 'Real, inverted, diminished'],
          ['At C', 'At C', 'Real, inverted, same size'],
          ['Between C and F', 'Beyond C', 'Real, inverted, enlarged'],
          ['At F', 'At infinity (∞)', 'Real, inverted, highly enlarged'],
          ['Between P and F', 'Behind mirror', 'Virtual, erect, magnified'],
        ],
      },
      {
        id: 'opt-convex-mirror-tbl',
        title: 'Image Formation — Convex Mirror (2 Cases)',
        headers: ['Object Position', 'Image Position', 'Nature & Size'],
        rows: [
          ['At infinity (∞)', 'At F behind mirror', 'Virtual, erect, point-sized'],
          ['Between ∞ and P', 'Between P & F behind mirror', 'Virtual, erect, diminished'],
        ],
      },
      {
        id: 'opt-ri-tbl',
        title: 'Absolute Refractive Index of Common Media',
        caption: 'Diamond (2.42) is the optically densest listed medium',
        headers: ['Material Medium', 'n', 'Material Medium', 'n'],
        rows: [
          ['Air', '1.0003', 'Crown glass', '1.52'],
          ['Ice', '1.31', 'Canada Balsam', '1.53'],
          ['Water', '1.33', 'Rock salt', '1.54'],
          ['Alcohol', '1.36', 'Carbon disulphide', '1.63'],
          ['Kerosene', '1.44', 'Dense flint glass', '1.65'],
          ['Fused quartz', '1.46', 'Ruby', '1.71'],
          ['Turpentine oil', '1.47', 'Sapphire', '1.77'],
          ['Benzene', '1.50', 'Diamond', '2.42'],
        ],
      },
      {
        id: 'opt-convex-lens-tbl',
        title: 'Image Formation — Convex Lens & Concave Lens',
        headers: ['Lens & Object Position', 'Image Position', 'Nature & Size'],
        rows: [
          ['Convex: At ∞', 'At F (other side)', 'Real, inverted, point-sized'],
          ['Convex: Beyond 2F', 'Between F & 2F', 'Real, inverted, diminished'],
          ['Convex: At 2F', 'At 2F', 'Real, inverted, same size'],
          ['Convex: Between F & 2F', 'Beyond 2F', 'Real, inverted, enlarged'],
          ['Convex: At F', 'At ∞', 'Real, inverted, highly enlarged'],
          ['Convex: Between F & O', 'Same side as object', 'Virtual, erect, enlarged'],
          ['Concave: At ∞', 'At F (same side)', 'Virtual, erect, point-sized'],
          ['Concave: Between ∞ & O', 'Between F & O', 'Virtual, erect, diminished'],
        ],
      },
    ],
    solvedNumericals: [
      {
        id: 'o-num-1',
        question: 'A 4 cm object is placed 25 cm in front of a concave mirror of focal length 15 cm. Find screen position and image height.',
        given: 'h_o = +4 cm, u = −25 cm, f = −15 cm',
        steps: [
          '1/v = 1/f − 1/u = (−1/15) − (−1/25) = (−5 + 3)/75 = −2/75',
          'v = −37.5 cm (real image in front of mirror)',
          'm = −v/u = −(−37.5)/(−25) = −1.5 → h_i = −1.5 × 4 = −6 cm',
        ],
        answer: 'v = −37.5 cm · h_i = −6 cm (real, inverted, enlarged)',
        pageRef: 6,
      },
      {
        id: 'o-num-2',
        question: 'A concave lens has focal length 15 cm and forms an image 10 cm from the lens. How far is the object placed? Find magnification.',
        given: 'f = −15 cm, v = −10 cm',
        steps: [
          '1/u = 1/v − 1/f = (−1/10) − (−1/15) = (−3 + 2)/30 = −1/30 → u = −30 cm',
          'm = v / u = (−10) / (−30) = +1/3 (+0.33)',
        ],
        answer: 'u = −30 cm · m = +1/3 (virtual, erect, diminished)',
        pageRef: 12,
      },
      {
        id: 'o-num-3',
        question: 'Find the combined power of 3 lenses: convex (5 cm), concave (10 cm), and convex (2 cm).',
        steps: [
          'P₁ = +100/5 = +20 D,  P₂ = −100/10 = −10 D,  P₃ = +100/2 = +50 D',
          'P_total = 20 − 10 + 50 = +60 D',
        ],
        answer: '+60 D',
        pageRef: 13,
      },
      {
        id: 'o-num-4',
        question: 'A 2 m tall object stands 10 m from a convex mirror of focal length 5 m. Find image position and height.',
        given: 'u = −10 m, f = +5 m, h_o = 2 m',
        steps: [
          '1/v = 1/f − 1/u = 1/5 + 1/10 = 3/10 → v = 10/3 m (≈ 3.33 m)',
          'm = −v/u = −(10/3)/(−10) = 1/3 → h_i = 2 × (1/3) = 2/3 m',
        ],
        answer: 'v = 10/3 m · h_i = 2/3 m (virtual, erect)',
        pageRef: 13,
      },
    ],
    examOneLiners: [
      'A concave mirror gives a magnified virtual image only when the object is between P and F (dentist/shaving mirror).',
      'Refractive index of Diamond is 2.42 — highest among standard optical media.',
      'No refraction occurs when a ray strikes the boundary perpendicularly (angle of incidence = 0° to normal / 90° to surface).',
      'Einstein won the 1921 Nobel Prize for explaining the Photoelectric Effect (not Relativity).',
    ],
    pages: [
      { pageNum: 1, title: 'Nature of Light, Laws of Reflection & Mirror Types', src: '/assets/physics/ch5/page-1.jpg' },
      { pageNum: 2, title: 'Photons, Spoon Analogy & Spherical Mirror Terms', src: '/assets/physics/ch5/page-2.jpg' },
      { pageNum: 3, title: 'Real/Virtual Images & Plane Mirror Properties', src: '/assets/physics/ch5/page-3.jpg' },
      { pageNum: 4, title: 'Concave Mirror Ray Diagrams (6 Cases)', src: '/assets/physics/ch5/page-4.jpg' },
      { pageNum: 5, title: 'Convex Mirror, Sign Convention & Mirror Formula', src: '/assets/physics/ch5/page-5.jpg' },
      { pageNum: 6, title: 'Mirror Numerical & Concave/Convex Uses', src: '/assets/physics/ch5/page-6.jpg' },
      { pageNum: 7, title: 'Refraction of Light — Rarer to Denser', src: '/assets/physics/ch5/page-7.jpg' },
      { pageNum: 8, title: 'Denser to Rarer, Snell’s Law & Glass Slab', src: '/assets/physics/ch5/page-8.jpg' },
      { pageNum: 9, title: 'Refractive Index Table & Spherical Lens Types', src: '/assets/physics/ch5/page-9.jpg' },
      { pageNum: 10, title: 'Converging/Diverging Lenses & Convex Cases (a–b)', src: '/assets/physics/ch5/page-10.jpg' },
      { pageNum: 11, title: 'Convex (c–f), Concave Lens Cases & Lens Formula', src: '/assets/physics/ch5/page-11.jpg' },
      { pageNum: 12, title: 'Lens Numerical & Power of Lens (Dioptre)', src: '/assets/physics/ch5/page-12.jpg' },
      { pageNum: 13, title: 'Diffraction & Combined Power / Mirror Problems', src: '/assets/physics/ch5/page-13.jpg' },
    ],
  },

  {
    id: 'physics-human-eye',
    number: '06',
    title: 'Human Eye & Vision',
    shortTitle: 'Human Eye',
    subtitle: 'Eye anatomy, defects, prism dispersion, EM spectrum, atmospheric refraction, scattering & TIR',
    accent: 'violet',
    sourcePdf: '/assets/aistudio/6_HUMAN_EYE_AND_VISION_c0d1fd30.pdf',
    keyFormulas: [
      { label: 'Normal Vision Range', formula: 'Near = 25 cm  |  Far = ∞', note: 'Least distance of distinct vision = 25 cm' },
      { label: 'Photon Energy', formula: 'E = hf = hc / λ', unit: 'Joule', note: 'h = Planck’s constant' },
      { label: 'Visible Frequency', formula: '4 × 10¹⁴ – 7 × 10¹⁴ Hz', note: 'Between IR and UV' },
      { label: 'Wavelength Units', formula: '1 nm=10⁻⁹ m · 1 μm=10⁻⁶ m · 1 Å=10⁻¹⁰ m · 1 pm=10⁻¹² m', note: 'Common SSC conversions' },
      { label: 'Sunrise/Sunset Shift', formula: '+2 min early + 2 min late = +4 min', note: 'Due to atmospheric refraction' },
      { label: 'Rainbow Formation', formula: '2 Refractions + 1 Internal Reflection', note: 'Always opposite to the Sun' },
    ],
    sections: [
      {
        id: 'eye-anatomy',
        title: 'Human Eye Parts & Accommodation',
        bullets: [
          'Cornea: outermost transparent bulge; refracts light entering the eye; the part used in eye donation.',
          'Aqueous humour: nourishes the cornea and maintains eye pressure.',
          'Iris: dark muscular structure controlling pupil size and eye colour. Pupil regulates amount of light entering.',
          'Eye Lens: focuses light onto the Retina. Retina converts optical → electrical energy (Cones = colour, Rods = light intensity).',
          'Blind Spot: junction where optic nerve meets retina — no image forms here. Brain perceives the image via optic nerve.',
          'Colour blindness: hereditary lack of cone cells (tested by Ishihara plates).',
          'Power of Accommodation: ciliary muscles alter focal length of lens (near point = 25 cm, far point = ∞).',
        ],
        pageRef: 2,
      },
      {
        id: 'eye-defects',
        title: 'Vision Defects & Eye Disorders',
        bullets: [
          'Myopia (Nearsightedness): far objects unclear; image forms IN FRONT of retina (f↓, P↑). Corrected by Concave (−ve) lens.',
          'Hypermetropia (Farsightedness): near objects unclear; image forms BEHIND retina (often age 40+). Corrected by Convex (+ve) lens.',
          'Presbyopia (age 50+): lens loses flexibility/hardens. Corrected by Bifocal lens (Concave top + Convex bottom).',
          'Glaucoma: hereditary, high intraocular pressure damages peripheral vision (not curable). Tonometer measures eye pressure.',
          'Trachoma: bacterial eye infection. Cataract: cloudy lens due to protein breakdown/clumping.',
        ],
        pageRef: 3,
      },
      {
        id: 'eye-dispersion-em',
        title: 'Prism Dispersion (VIBGYOR) & EM Spectrum',
        bullets: [
          'Higher wavelength → lesser deviation. Red: max λ, max speed, least deviation, least refractive index.',
          'Violet: min λ, least speed, max deviation, max refractive index.',
          'EM Spectrum mnemonic: "Rich Man in Victor Uses X Gold" (Radio → Micro → Infrared → Visible → UV → X-ray → Gamma).',
          'Moving left → right across EM spectrum: wavelength λ decreases, frequency f increases, Energy increases.',
          'Rainbow forms opposite to the Sun via dispersion (2 refractions + 1 internal reflection inside raindrops).',
        ],
        highlight: 'Mnemonic: "Rich Man in Victor Uses X Gold" — Radio to Gamma.',
        pageRef: 5,
      },
      {
        id: 'eye-atmospheric-tir',
        title: 'Atmospheric Refraction, Scattering & Total Internal Reflection',
        bullets: [
          'Atmospheric Refraction: causes twinkling of stars (apparent vs actual position) and advance sunrise + delayed sunset (+4 min extra daylight).',
          'Rayleigh Scattering: blue sky (shorter λ scatters most; sky looks BLACK without atmosphere). Sunrise/sunset Sun appears RED because longer path scatters blue away.',
          'Tyndall Effect: scattering of light beam by colloidal particles.',
          'Danger signs are RED because red has maximum wavelength and scatters the least (visible from farthest distance).',
          'Total Internal Reflection (TIR) conditions: (1) Denser → Rarer medium, (2) angle of incidence > critical angle.',
          'TIR examples: Inferior Mirage in deserts, Optical Fibers (telecom, medicine, data storage, industry).',
        ],
        pageRef: 9,
      },
    ],
    tables: [
      {
        id: 'eye-defects-tbl',
        title: 'Eye Defects Summary',
        headers: ['Defect', 'Unclear Vision', 'Image Forms', 'Correction Lens'],
        rows: [
          ['Myopia', 'Far objects', 'In front of retina', 'Concave (−ve)'],
          ['Hypermetropia', 'Near objects', 'Behind retina', 'Convex (+ve)'],
          ['Presbyopia', 'Both near & far (50+)', 'Hardened lens', 'Bifocal (Concave top + Convex bottom)'],
        ],
      },
      {
        id: 'eye-em-tbl',
        title: 'Electromagnetic Spectrum & Discoverers',
        headers: ['Wave Type', 'Discoverer', 'Year / Period'],
        rows: [
          ['Radio waves', 'Heinrich Hertz', '1880s'],
          ['Microwaves', 'Percy Spencer', '1942'],
          ['Infrared (IR)', 'William Herschel', '1800'],
          ['Visible light', '4×10¹⁴ – 7×10¹⁴ Hz', 'VIBGYOR'],
          ['Ultraviolet (UV)', 'Johann Wilhelm Ritter', '1801'],
          ['X-rays', 'Wilhelm Röntgen', '1901 (Nobel)'],
          ['Gamma rays', 'Paul Villard', '1900'],
        ],
      },
    ],
    solvedNumericals: [],
    examOneLiners: [
      'Cornea is the part donated during eye donation; Tonometer measures intraocular pressure.',
      'Rods detect light intensity (dim light); Cones detect colour.',
      'Sky appears black to astronauts because there is no atmosphere to scatter sunlight.',
      'Optical fibers transmit data using Total Internal Reflection (TIR).',
      'Total extra daylight per day from atmospheric refraction = 2 min (sunrise) + 2 min (sunset) = 4 min.',
    ],
    pages: [
      { pageNum: 1, title: 'Eye Anatomy — Cornea, Iris, Pupil & Aqueous Humour', src: '/assets/physics/ch6/page-1.jpg' },
      { pageNum: 2, title: 'Retina, Rods/Cones, Accommodation & Myopia', src: '/assets/physics/ch6/page-2.jpg' },
      { pageNum: 3, title: 'Hypermetropia, Presbyopia, Glaucoma & Cataract', src: '/assets/physics/ch6/page-3.jpg' },
      { pageNum: 4, title: 'Refraction by Prism & VIBGYOR Dispersion', src: '/assets/physics/ch6/page-4.jpg' },
      { pageNum: 5, title: 'EM Spectrum Discoverers, Units & Rainbow', src: '/assets/physics/ch6/page-5.jpg' },
      { pageNum: 6, title: 'Atmospheric Refraction — Stars & Sunrise/Sunset', src: '/assets/physics/ch6/page-6.jpg' },
      { pageNum: 7, title: 'Rayleigh Scattering — Blue Sky & Red Sun', src: '/assets/physics/ch6/page-7.jpg' },
      { pageNum: 8, title: 'Tyndall Effect & Why Danger Signs Are Red', src: '/assets/physics/ch6/page-8.jpg' },
      { pageNum: 9, title: 'Total Internal Reflection — Mirage & Optical Fibers', src: '/assets/physics/ch6/page-9.jpg' },
    ],
  },

  {
    id: 'physics-electricity',
    number: '07',
    title: 'Electricity',
    shortTitle: 'Electricity',
    subtitle: 'Current, Ohm’s law, resistivity, series/parallel circuits, Joule heating, power & Kirchhoff',
    accent: 'cyan',
    sourcePdf: '/assets/aistudio/7_ELECTRICITY_3b9832d9.pdf',
    keyFormulas: [
      { label: 'Electric Current', formula: 'I = q / t  |  q = n·e⁻', unit: 'Ampere (A)', note: '1 e⁻ = 1.6×10⁻¹⁹ C · 1 C ≈ 6.25×10¹⁸ e⁻' },
      { label: 'Potential Difference', formula: 'V = W / q', unit: 'Volt (V = J/C)', note: 'Measured by Voltmeter' },
      { label: 'Ohm’s Law (1827)', formula: 'V = I × R', unit: 'Ohm (Ω)', note: 'Slope of V–I graph = Resistance R' },
      { label: 'Resistance & Resistivity', formula: 'R = ρ L / A', unit: 'ρ in Ω·m', note: 'R ∝ L, R ∝ 1/A, T↑ → R↑ (metals)' },
      { label: 'Series Resistors', formula: 'R_eq = R₁ + R₂ + R₃', note: 'Same I · Different V' },
      { label: 'Parallel Resistors', formula: '1/R_eq = 1/R₁ + 1/R₂ + 1/R₃', note: 'Same V · Different I · R_parallel < R_series' },
      { label: 'Joule Heating', formula: 'H = VIt = I²Rt', unit: 'Joule', note: 'Heating effect (James P. Joule)' },
      { label: 'Electric Power', formula: 'P = VI = I²R = V²/R', unit: 'Watt (W)', note: 'Commercial: 1 kWh = 1 unit = 3.6×10⁶ J' },
      { label: 'Wheatstone Bridge', formula: 'P / Q = R / S', note: 'Balanced condition measures unknown R' },
      { label: 'Kirchhoff’s Laws', formula: 'KCL: I_in = I_out  |  KVL: ΣV = 0', note: 'Junction current & closed loop voltage' },
    ],
    sections: [
      {
        id: 'elec-basics',
        title: 'Charge, Current, Voltage & Ohm’s Law',
        bullets: [
          'Like charges repel, unlike charges attract. SI unit of charge: Coulomb (C).',
          'Current (I = q/t, SI: Ampere) is measured by an Ammeter (connected in series).',
          'Potential Difference (V = W/q, SI: Volt) is measured by a Voltmeter (connected in parallel).',
          'Ohm’s Law (Georg Simon Ohm, 1827): V ∝ I at constant temperature → V = IR.',
          'Factors affecting resistance R: Length (R ∝ L), Cross-section area (R ∝ 1/A), Temperature (T↑ → R↑), Material nature.',
          'Resistivity (ρ) is a material constant with SI unit Ω·m. (Note: PDF page 2 shows a stray "mho/ohm⁻¹" — mho/siemen is conductance, NOT resistivity.)',
        ],
        pageRef: 2,
      },
      {
        id: 'elec-materials-circuits',
        title: 'Conductors, Alloys, Insulators & Circuits',
        bullets: [
          'Conductors (free electrons, metals): Silver is best conductor (lowest ρ = 1.60×10⁻⁸ Ω·m), followed by Copper (1.62×10⁻⁸ Ω·m).',
          'Semiconductors (e.g., Silicon, metalloids): conductivity between conductors and insulators.',
          'Alloys (Constantan, Manganin, Nichrome) have HIGHER resistivity than their constituent metals — ideal for heating coils.',
          'Series: same current I, different voltage V, R_eq increases. Parallel: same voltage V, different current I, R_eq decreases (domestic wiring uses parallel).',
        ],
        highlight: 'Alloys have higher resistivity than constituent metals (e.g., Nichrome = Ni + Cr + Mn + Fe).',
        pageRef: 3,
      },
      {
        id: 'elec-heating-domestic',
        title: 'Heating Effect, Applications & Domestic Supply',
        bullets: [
          'Heater coils use Nichrome (Ni + Cr); Bulb filament uses Tungsten (W, high MP); Fuse has LOW melting point to melt on overcurrent.',
          'Wheatstone Bridge (P/Q = R/S) accurately measures an unknown resistance.',
          'Commercial energy unit: 1 unit = 1 kWh = 3.6 × 10⁶ Joules.',
          'Indian domestic AC supply: 220 V, 50 Hz.',
          'Wire colours: Live = Red / Brown (high V, 220 V), Neutral = Black / Blue (0 V), Earth / Ground = Green / Yellow.',
        ],
        pageRef: 6,
      },
    ],
    tables: [
      {
        id: 'elec-resistivity-tbl',
        title: 'Resistivity of Materials (Ω·m)',
        headers: ['Type', 'Material', 'Resistivity (Ω·m)'],
        rows: [
          ['Conductors', 'Silver', '1.60 × 10⁻⁸'],
          ['Conductors', 'Copper', '1.62 × 10⁻⁸'],
          ['Conductors', 'Aluminium', '2.63 × 10⁻⁸'],
          ['Conductors', 'Tungsten', '5.20 × 10⁻⁸'],
          ['Conductors', 'Nickel', '6.84 × 10⁻⁸'],
          ['Conductors', 'Iron', '10.0 × 10⁻⁸'],
          ['Conductors', 'Chromium', '12.9 × 10⁻⁸'],
          ['Conductors', 'Mercury', '94.0 × 10⁻⁸'],
          ['Conductors', 'Manganese', '1.84 × 10⁻⁶'],
          ['Alloys', 'Constantan (Cu + Ni)', '49 × 10⁻⁶'],
          ['Alloys', 'Manganin (Cu + Mn + Ni)', '44 × 10⁻⁶'],
          ['Alloys', 'Nichrome (Ni + Cr + Mn + Fe)', '100 × 10⁻⁶'],
          ['Insulators', 'Glass', '10¹⁰ – 10¹⁴'],
          ['Insulators', 'Hard rubber', '10¹³ – 10¹⁶'],
          ['Insulators', 'Ebonite', '10¹⁵ – 10¹⁷'],
          ['Insulators', 'Diamond', '10¹² – 10¹³'],
          ['Insulators', 'Paper (dry)', '10¹²'],
        ],
      },
    ],
    solvedNumericals: [
      {
        id: 'e-num-1',
        question: '20 Ω and 4 Ω resistors are connected across a 6 V battery. Find total resistance and current in (a) Series and (b) Parallel.',
        steps: [
          'Series: R_eq = 20 + 4 = 24 Ω → I = V/R = 6 / 24 = 0.25 A',
          'Parallel: R_eq = (20×4)/(20+4) = 80/24 = 10/3 Ω → I = 6 / (10/3) = 1.8 A',
        ],
        answer: 'Series: 24 Ω, 0.25 A · Parallel: 10/3 Ω, 1.8 A',
        pageRef: 4,
      },
      {
        id: 'e-num-2',
        question: '5 Ω, 10 Ω, and 30 Ω resistors are connected in parallel across a 12 V battery. Find total current.',
        steps: [
          'Branch currents: I₁ = 12/5 = 2.4 A, I₂ = 12/10 = 1.2 A, I₃ = 12/30 = 0.4 A',
          'Total I = 2.4 + 1.2 + 0.4 = 4.0 A (check: R_eq = 3 Ω → I = 12/3 = 4 A)',
        ],
        answer: '4.0 A (R_eq = 3 Ω)',
        pageRef: 4,
      },
      {
        id: 'e-num-3',
        question: 'A 1200 W toaster runs 30 minutes daily for 30 days. At ₹4 per unit, calculate the electricity bill.',
        steps: [
          'Power = 1200 / 1000 = 1.2 kW',
          'Daily time = 30 / 60 = 0.5 hr → Total time = 0.5 × 30 = 15 hr',
          'Energy = 1.2 × 15 = 18 kWh (units)',
          'Cost = 18 × ₹4 = ₹72',
        ],
        answer: '18 units · ₹72',
        pageRef: 6,
      },
    ],
    examOneLiners: [
      '1 kilowatt-hour (1 kWh = 1 commercial unit) = 3.6 × 10⁶ Joules.',
      'Silver is the best electrical conductor; Nichrome is preferred for heating elements.',
      'Fuse wire has high resistance and low melting point.',
      'Indian household AC runs at 220 V and 50 Hz.',
      'Earth wire (Green/Yellow) protects users from electric shock by grounding leakage current.',
    ],
    pages: [
      { pageNum: 1, title: 'Charge, Electric Current & Potential Difference', src: '/assets/physics/ch7/page-1.jpg' },
      { pageNum: 2, title: 'Ohm’s Law, Resistance Factors & Resistivity', src: '/assets/physics/ch7/page-2.jpg' },
      { pageNum: 3, title: 'Resistivity Table, Materials & Series/Parallel', src: '/assets/physics/ch7/page-3.jpg' },
      { pageNum: 4, title: 'Solved Numericals — Series & Parallel Circuits', src: '/assets/physics/ch7/page-4.jpg' },
      { pageNum: 5, title: 'Joule Heating, Wheatstone Bridge & Applications', src: '/assets/physics/ch7/page-5.jpg' },
      { pageNum: 6, title: 'Power, kWh, Wires, Kirchhoff & Bill Numerical', src: '/assets/physics/ch7/page-6.jpg' },
    ],
  },

  {
    id: 'physics-magnetism',
    number: '08',
    title: 'Magnetic Effect of Electric Current',
    shortTitle: 'Magnetic Effect',
    subtitle: 'Ørsted, field lines, Right-Hand Thumb & Fleming’s rules, solenoid, Faraday induction & AC/DC',
    accent: 'teal',
    sourcePdf: '/assets/aistudio/8_MAGNETIC_EFFECT_OF_ELECTRIC_CURRENT_34bd3242.pdf',
    keyFormulas: [
      { label: 'Straight Wire Field', formula: 'B ∝ I  and  B ∝ 1 / r', note: 'Concentric circles around conductor' },
      { label: 'Force on Charge', formula: 'F = q v B sin θ', unit: 'N', note: 'Max at θ=90° · Zero at 0° or 180°' },
      { label: 'Force on Conductor', formula: 'F = B I L sin θ', unit: 'N', note: 'Basis of Electric Motor' },
      { label: 'Indian AC Frequency', formula: '50 Hz (reverses every 1/100 s)', note: '100 reversals per second' },
      { label: 'AC → DC Conversion', formula: 'Rectifier', note: 'Key SSC device question' },
    ],
    sections: [
      {
        id: 'mag-orsted-lines',
        title: 'Ørsted Discovery (1820) & Magnetic Field Lines',
        bullets: [
          'Hans Christian Ørsted (1820) discovered electric current produces a magnetic field (deflected compass needle; reversing current reverses deflection).',
          'Heating effect of current: James Joule (1840).',
          'Magnet shapes: Horseshoe, U-shaped, Bar, Cylindrical, Needle, Circular, Ring, Rod, Oval. Like poles repel, unlike attract.',
          'Magnetic field lines (vector): emerge from North and enter South OUTSIDE magnet (forming closed loops inside).',
          'Two magnetic field lines NEVER intersect (else two directions would exist at one point). Closer lines = stronger magnetic field.',
        ],
        pageRef: 2,
      },
      {
        id: 'mag-rules',
        title: 'Right-Hand Thumb, Screw & Clock-Face Rules',
        bullets: [
          'Straight conductor: concentric circles around wire; field B ∝ current I and B ∝ 1/distance r.',
          'Maxwell’s Right-Hand Thumb Rule: Thumb = Current direction, Curled fingers = Magnetic field direction (current upward → anticlockwise; downward → clockwise).',
          'Clock-Face Rule: South pole = Clockwise current · North pole = Anticlockwise current.',
          'Ampère’s Law: line integral of B around a closed loop is proportional to enclosed current.',
          'Circular Loop: magnetic field increases with more turns, higher current, and smaller radius; field is uniform & parallel at centre.',
        ],
        pageRef: 4,
      },
      {
        id: 'mag-solenoid',
        title: 'Solenoid & Electromagnet',
        bullets: [
          'Solenoid behaves like a bar magnet when current flows; reversing current reverses N/S polarity.',
          'Inside a solenoid, the magnetic field is MAXIMUM and UNIFORM (parallel lines); outside it is practically zero.',
          'Electromagnet: temporary magnet created by wrapping current-carrying coils around a soft iron core.',
        ],
        pageRef: 5,
      },
      {
        id: 'mag-fleming-faraday',
        title: 'Fleming’s Left & Right-Hand Rules · Induction',
        bullets: [
          'Force on current-carrying conductor: F = qvB sin θ (max at θ = 90°, zero at θ = 0° or 180°).',
          'Fleming’s Left-Hand Rule → Electric MOTOR (Elec → Mech): Thumb = Force/Motion (F), Forefinger = Magnetic Field (B), Middle finger = Current (I).',
          'Electromagnetic Induction (Michael Faraday, 1831): relative motion between coil & magnet induces current (detected by galvanometer).',
          'Fleming’s Right-Hand Rule → Electric GENERATOR / Dynamo (Mech → Elec): Thumb = Motion/Thrust, Forefinger = Field, Middle finger = Induced Current.',
        ],
        highlight: 'Left Hand = Motor (F-B-I)  ·  Right Hand = Generator (Induced Current)',
        pageRef: 7,
      },
      {
        id: 'mag-ac-dc',
        title: 'Short Circuit, AC vs DC & Rectifier',
        bullets: [
          'Short Circuit: when damaged insulation causes Live (Red, 220 V) and Neutral (Black, 0 V — PDF page 8 prints a minor typo "6V") wires to touch directly, creating a sudden current surge.',
          'AC (Alternating Current): reverses direction periodically (in India: every 1/100 s at 50 Hz). Preferred for long-distance transmission.',
          'DC (Direct Current): flows in one direction continuously (batteries, solar cells).',
          'Rectifier: device used to convert AC → DC.',
        ],
        pageRef: 8,
      },
    ],
    tables: [
      {
        id: 'mag-fleming-tbl',
        title: 'Fleming’s Rules Quick Comparison',
        headers: ['Rule', 'Used In', 'Conversion', 'Thumb', 'Forefinger', 'Middle Finger'],
        rows: [
          ['Left-Hand Rule', 'Electric Motor', 'Electrical → Mechanical', 'Force (F)', 'Field (B)', 'Current (I)'],
          ['Right-Hand Rule', 'Generator / Dynamo', 'Mechanical → Electrical', 'Motion / Thrust', 'Field (B)', 'Induced Current'],
        ],
      },
    ],
    solvedNumericals: [],
    examOneLiners: [
      'Hans Christian Ørsted discovered electromagnetism in 1820; Michael Faraday discovered electromagnetic induction in 1831.',
      'Magnetic field lines never intersect and always form closed continuous loops.',
      'Magnetic field inside a long current-carrying solenoid is maximum and uniform.',
      'Rectifier converts AC to DC; Inverter converts DC to AC.',
      'Indian AC (50 Hz) changes direction 100 times every second (once every 1/100 s).',
    ],
    pages: [
      { pageNum: 1, title: 'Ørsted Experiment (1820) & Joule (1840)', src: '/assets/physics/ch8/page-1.jpg' },
      { pageNum: 2, title: 'Magnet Shapes & Magnetic Field Line Properties', src: '/assets/physics/ch8/page-2.jpg' },
      { pageNum: 3, title: 'Straight Conductor & Right-Hand Thumb Rule', src: '/assets/physics/ch8/page-3.jpg' },
      { pageNum: 4, title: 'Screw Rule, Clock-Face Rule, Ampère & Loop', src: '/assets/physics/ch8/page-4.jpg' },
      { pageNum: 5, title: 'Solenoid & Electromagnet (Soft Iron Core)', src: '/assets/physics/ch8/page-5.jpg' },
      { pageNum: 6, title: 'Force Formula & Fleming’s Left-Hand Rule (Motor)', src: '/assets/physics/ch8/page-6.jpg' },
      { pageNum: 7, title: 'Faraday Induction & Fleming’s Right-Hand Rule', src: '/assets/physics/ch8/page-7.jpg' },
      { pageNum: 8, title: 'Short Circuit, AC vs DC & Rectifier', src: '/assets/physics/ch8/page-8.jpg' },
    ],
  },
];

export const PHYSICS_TOTAL_PAGES = PHYSICS_CHAPTERS.reduce(
  (sum, ch) => sum + ch.pages.length,
  0
);
