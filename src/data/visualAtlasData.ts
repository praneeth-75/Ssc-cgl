import { ShapeDiagramType } from '../components/ShapeDiagrams';

export interface VisualShapeItem {
  id: string;
  number: string;
  name: string;
  params: string;
  diagram: ShapeDiagramType;
  formulas: string[];
  extras?: string[];
}

export const MENSURATION_2D_VISUALS: VisualShapeItem[] = [
  {
    id: 'm2d-square',
    number: '1',
    name: 'Square',
    params: 'Side = a',
    diagram: 'square',
    formulas: ['Perimeter = 4a', 'Area = a²', 'Diagonal = a√2'],
  },
  {
    id: 'm2d-rectangle',
    number: '2',
    name: 'Rectangle',
    params: 'Length = l, Breadth = b',
    diagram: 'rectangle',
    formulas: ['Perimeter = 2(l + b)', 'Area = l × b', 'Diagonal = √(l² + b²)'],
  },
  {
    id: 'm2d-triangle',
    number: '3',
    name: 'Triangle & Heron’s',
    params: 'Base = b, Height = h, Sides = a, b, c',
    diagram: 'triangle',
    formulas: [
      'Area = ½ × b × h',
      's = (a + b + c) / 2',
      'Area = √[s(s − a)(s − b)(s − c)]',
    ],
    extras: ['Sine Rule: a/sin A = b/sin B = c/sin C = 2R'],
  },
  {
    id: 'm2d-equilateral',
    number: '4',
    name: 'Equilateral Triangle',
    params: 'Side = a',
    diagram: 'equilateral',
    formulas: ['Area = (√3 / 4) a²', 'Height = (√3 / 2) a', 'Perimeter = 3a'],
    extras: ['r = a / (2√3)  ·  R = a / √3  ·  R : r = 2 : 1'],
  },
  {
    id: 'm2d-parallelogram',
    number: '5',
    name: 'Parallelogram',
    params: 'Base = b, Height = h, Side = a',
    diagram: 'parallelogram',
    formulas: ['Area = Base × Height = b × h', 'Perimeter = 2(a + b)', 'Area = a·b·sin θ'],
  },
  {
    id: 'm2d-rhombus',
    number: '6',
    name: 'Rhombus',
    params: 'Diagonals = d₁, d₂, Side = a',
    diagram: 'rhombus',
    formulas: ['Area = ½ × d₁ × d₂', 'Perimeter = 4a', 'Area = a² sin θ'],
    extras: ['d₁² + d₂² = 4a² (diagonals bisect at 90°)'],
  },
  {
    id: 'm2d-trapezium',
    number: '7',
    name: 'Trapezium',
    params: 'Parallel sides = a, b, Height = h',
    diagram: 'trapezium',
    formulas: ['Area = ½ × (a + b) × h', 'Mid-segment = (a + b) / 2'],
  },
  {
    id: 'm2d-circle',
    number: '8',
    name: 'Circle',
    params: 'Radius = r, Diameter = 2r',
    diagram: 'circle',
    formulas: ['Circumference = 2πr', 'Area = πr²', 'π = 22/7 or 3.14'],
    extras: ['Semicircle: A = ½πr², P = (π + 2)r', 'Quadrant: A = ¼πr²'],
  },
  {
    id: 'm2d-sector',
    number: '9',
    name: 'Sector of Circle',
    params: 'Radius = r, Angle = θ (degrees)',
    diagram: 'sector',
    formulas: [
      'Sector Area = (θ / 360°) × πr²',
      'Arc Length = (θ / 360°) × 2πr',
      'Area = ½ × Arc × r',
    ],
    extras: ['Segment Area = (θ/360)πr² − ½r² sin θ'],
  },
  {
    id: 'm2d-semicircle',
    number: '10',
    name: 'Semicircle & Ring',
    params: 'Inner = r, Outer = R',
    diagram: 'annulus',
    formulas: ['Ring Area = π(R² − r²)', 'Semicircle P = (36 / 7) r'],
    extras: ['Leaf in Square (a): (4/7)a²'],
  },
  {
    id: 'm2d-kite',
    number: '11',
    name: 'Kite',
    params: 'Diagonals = d₁, d₂',
    diagram: 'kite',
    formulas: ['Area = ½ × d₁ × d₂'],
    extras: ['Diagonals intersect at 90°'],
  },
  {
    id: 'm2d-polygons',
    number: '12',
    name: 'Regular Pentagon & Hexagon',
    params: 'Side = a',
    diagram: 'pentagon-hexagon',
    formulas: [
      'Pentagon A = 5a² / (4 tan 36°)',
      'Hexagon A = (3√3 / 2) a²',
      'Hexagon P = 6a',
    ],
  },
];

export const MENSURATION_3D_VISUALS: VisualShapeItem[] = [
  {
    id: 'm3d-cube',
    number: '10',
    name: 'Cube',
    params: 'Side = a',
    diagram: 'cube',
    formulas: ['Volume = a³', 'LSA = 4a²', 'TSA = 6a²', 'Diagonal = a√3'],
  },
  {
    id: 'm3d-cuboid',
    number: '11',
    name: 'Cuboid',
    params: 'Length = l, Breadth = b, Height = h',
    diagram: 'cuboid',
    formulas: [
      'Volume = l × b × h',
      'LSA = 2h(l + b)',
      'TSA = 2(lb + bh + lh)',
      'Diagonal = √(l² + b² + h²)',
    ],
  },
  {
    id: 'm3d-cylinder',
    number: '12',
    name: 'Cylinder',
    params: 'Radius = r, Height = h',
    diagram: 'cylinder',
    formulas: ['Volume = πr²h', 'CSA = 2πrh', 'TSA = 2πr(r + h)'],
  },
  {
    id: 'm3d-cone',
    number: '13',
    name: 'Cone',
    params: 'Radius = r, Height = h, Slant = l',
    diagram: 'cone',
    formulas: [
      'l = √(r² + h²)',
      'Volume = ⅓ πr²h',
      'CSA = πrl',
      'TSA = πr(l + r)',
    ],
  },
  {
    id: 'm3d-sphere',
    number: '14',
    name: 'Sphere',
    params: 'Radius = r',
    diagram: 'sphere',
    formulas: ['Volume = (4/3) πr³', 'Surface Area = 4πr²'],
  },
  {
    id: 'm3d-hemisphere',
    number: '15',
    name: 'Hemisphere',
    params: 'Radius = r',
    diagram: 'hemisphere',
    formulas: ['Volume = (2/3) πr³', 'CSA = 2πr²', 'TSA = 3πr²'],
  },
  {
    id: 'm3d-frustum',
    number: '16',
    name: 'Frustum of Cone',
    params: 'Big R, Small r, Height h, Slant l',
    diagram: 'frustum',
    formulas: [
      'l = √[h² + (R − r)²]',
      'Volume = ⅓ πh(R² + r² + Rr)',
      'CSA = πl(R + r)',
      'TSA = πl(R + r) + π(R² + r²)',
    ],
  },
  {
    id: 'm3d-hollow-cylinder',
    number: '17',
    name: 'Hollow Cylinder',
    params: 'Outer R, Inner r, Height h',
    diagram: 'hollow-cylinder',
    formulas: [
      'Volume = π(R² − r²)h',
      'CSA = 2π(R + r)h',
      'TSA = 2π(R + r)(h + R − r)',
    ],
  },
  {
    id: 'm3d-prism',
    number: '18',
    name: 'Right Prism',
    params: 'Base Area A_b, Perimeter P_b, h',
    diagram: 'prism',
    formulas: ['Volume = A_b × h', 'LSA = P_b × h', 'TSA = LSA + 2 A_b'],
  },
  {
    id: 'm3d-pyramid',
    number: '19',
    name: 'Right Pyramid',
    params: 'Base Area A_b, P_b, Height h, Slant l',
    diagram: 'pyramid',
    formulas: ['Volume = ⅓ A_b × h', 'LSA = ½ P_b × l', 'TSA = LSA + A_b'],
  },
  {
    id: 'm3d-tetrahedron',
    number: '20',
    name: 'Regular Tetrahedron',
    params: 'Edge = a',
    diagram: 'tetrahedron',
    formulas: [
      'Volume = a³ / (6√2)',
      'LSA = (3√3 / 4) a²',
      'TSA = √3 a²',
      'Height = √(2/3) a',
    ],
  },
];

export const MENSURATION_TIPS_SUMMARY = {
  ratioTricks: [
    'If radius doubles → Area ×4, Volume ×8',
    'If all dimensions scale by k → Perimeter ×k, Area ×k², Volume ×k³',
    'Same r & h = 2r: Vol(Cylinder : Cone : Sphere) = 3 : 1 : 2',
  ],
  solidConversion: [
    'Melting / Recasting: Volume before = Volume after',
    'Number of small solids N = V_large / V_small',
    'Cancel π and common fractions before multiplying',
  ],
  shortcuts: [
    'Always write down given dimensions & units first',
    'Use π = 22/7 when radius/height is a multiple of 7, else 3.14',
    'Convert cm³ → m³ (÷ 10⁶) or cm³ → litres (÷ 1000) carefully',
    'For Cube/Cuboid walls & open boxes, subtract missing top face',
  ],
  commonMistakes: [
    'Mixing up CSA (curved side only) and TSA (includes bases)',
    'Forgetting slant height l = √(r² + h²) in cone & frustum',
    'Unit conversion errors between mm, cm, m, and litres',
    'Forgetting diameter (2r) in semicircle perimeter (πr + 2r)',
  ],
};

export const GEOMETRY_QUICK_TABLE_ROWS = [
  { shape: 'Square (a)', perimeter: '4a', area: 'a²' },
  { shape: 'Rectangle (l, b)', perimeter: '2(l + b)', area: 'l × b' },
  { shape: 'Triangle (a, b, c)', perimeter: 'a + b + c', area: '√[s(s−a)(s−b)(s−c)]' },
  { shape: 'Parallelogram (b, h)', perimeter: '2(a + b)', area: 'b × h' },
  { shape: 'Rhombus (d₁, d₂)', perimeter: '4a', area: '½ d₁ d₂' },
  { shape: 'Circle (r)', perimeter: '2πr', area: 'πr²' },
  { shape: 'Equilateral Δ (a)', perimeter: '3a', area: '(√3 / 4) a²' },
  { shape: 'Regular Pentagon (a)', perimeter: '5a', area: '5a² / (4 tan 36°)' },
  { shape: 'Regular Hexagon (a)', perimeter: '6a', area: '(3√3 / 2) a²' },
];
