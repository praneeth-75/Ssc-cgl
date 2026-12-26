export type ShapeDiagramType =
  | 'square'
  | 'rectangle'
  | 'triangle'
  | 'equilateral'
  | 'right-triangle'
  | 'parallelogram'
  | 'rhombus'
  | 'trapezium'
  | 'kite'
  | 'circle'
  | 'semicircle'
  | 'sector'
  | 'annulus'
  | 'pentagon-hexagon'
  | 'polygons-row'
  | 'cube'
  | 'cuboid'
  | 'cylinder'
  | 'hollow-cylinder'
  | 'cone'
  | 'sphere'
  | 'hemisphere'
  | 'frustum'
  | 'prism'
  | 'pyramid'
  | 'tetrahedron'
  | 'chord-tangent'
  | 'coordinate-axes';

interface ShapeDiagramProps {
  type: ShapeDiagramType;
  className?: string;
}

export function ShapeDiagram({ type, className = 'h-24 w-28' }: ShapeDiagramProps) {
  const stroke = 'stroke-slate-700 dark:stroke-slate-200';
  const hidden = 'stroke-slate-400/80 dark:stroke-slate-500';
  const label = 'fill-slate-800 dark:fill-slate-100';
  const accent = 'fill-blue-600 dark:fill-blue-400';

  switch (type) {
    case 'square':
      return (
        <svg viewBox="0 0 110 96" className={className} aria-hidden="true">
          <rect x="26" y="16" width="58" height="58" rx="1" className="fill-sky-100 dark:fill-sky-500/20 stroke-sky-700 dark:stroke-sky-300" strokeWidth="1.6" />
          <line x1="26" y1="74" x2="84" y2="16" className="stroke-rose-500/85 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <rect x="26" y="66" width="8" height="8" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="1" />
          <text x="55" y="88" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="92" y="49" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="48" y="40" fontSize="9.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">d</text>
        </svg>
      );

    case 'rectangle':
      return (
        <svg viewBox="0 0 124 92" className={className} aria-hidden="true">
          <rect x="16" y="20" width="86" height="48" rx="1" className="fill-indigo-100 dark:fill-indigo-500/20 stroke-indigo-700 dark:stroke-indigo-300" strokeWidth="1.6" />
          <line x1="16" y1="68" x2="102" y2="20" className="stroke-rose-500/85 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <rect x="16" y="60" width="8" height="8" fill="none" className="stroke-indigo-700 dark:stroke-indigo-300" strokeWidth="1" />
          <text x="59" y="82" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>l</text>
          <text x="110" y="47" fontSize="11" fontWeight="700" className={label}>b</text>
          <text x="54" y="39" fontSize="9.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">d</text>
        </svg>
      );

    case 'triangle':
      return (
        <svg viewBox="0 0 124 96" className={className} aria-hidden="true">
          <polygon points="62,12 18,74 106,74" className="fill-amber-100/90 dark:fill-amber-500/20 stroke-amber-700 dark:stroke-amber-300" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="62" y1="12" x2="62" y2="74" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <rect x="62" y="67" width="7" height="7" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1" />
          <text x="62" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" className={label}>c / b</text>
          <text x="33" y="42" fontSize="10" fontWeight="700" className={label}>a</text>
          <text x="87" y="42" fontSize="10" fontWeight="700" className={label}>b</text>
          <text x="67" y="49" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">h</text>
          <text x="62" y="10" textAnchor="middle" fontSize="9" fontWeight="700" className={accent}>A</text>
          <text x="11" y="79" fontSize="9" fontWeight="700" className={accent}>B</text>
          <text x="110" y="79" fontSize="9" fontWeight="700" className={accent}>C</text>
        </svg>
      );

    case 'equilateral':
      return (
        <svg viewBox="0 0 116 96" className={className} aria-hidden="true">
          <polygon points="58,14 20,76 96,76" className="fill-emerald-100/90 dark:fill-emerald-500/20 stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="58" y1="14" x2="58" y2="76" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <text x="58" y="89" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="31" y="46" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="80" y="46" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="63" y="54" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">h</text>
        </svg>
      );

    case 'right-triangle':
      return (
        <svg viewBox="0 0 118 96" className={className} aria-hidden="true">
          <polygon points="26,14 26,74 96,74" className="fill-blue-100/90 dark:fill-blue-500/20 stroke-blue-700 dark:stroke-blue-300" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="26" y="64" width="10" height="10" fill="none" className="stroke-blue-700 dark:stroke-blue-300" strokeWidth="1.2" />
          <text x="15" y="48" fontSize="10.5" fontWeight="700" className={label}>a</text>
          <text x="61" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" className={label}>b</text>
          <text x="66" y="40" fontSize="10.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">c</text>
          <text x="22" y="12" fontSize="9" fontWeight="700" className={accent}>A</text>
          <text x="16" y="79" fontSize="9" fontWeight="700" className={accent}>B</text>
          <text x="100" y="79" fontSize="9" fontWeight="700" className={accent}>C</text>
        </svg>
      );

    case 'parallelogram':
      return (
        <svg viewBox="0 0 126 92" className={className} aria-hidden="true">
          <polygon points="34,20 108,20 88,68 14,68" className="fill-violet-100/90 dark:fill-violet-500/20 stroke-violet-700 dark:stroke-violet-300" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="34" y1="20" x2="34" y2="68" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <rect x="34" y="61" width="7" height="7" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1" />
          <text x="51" y="82" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>b</text>
          <text x="39" y="48" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">h</text>
          <text x="18" y="44" fontSize="10" fontWeight="700" className={label}>a</text>
        </svg>
      );

    case 'rhombus':
      return (
        <svg viewBox="0 0 124 94" className={className} aria-hidden="true">
          <polygon points="62,12 108,46 62,80 16,46" className="fill-pink-100/90 dark:fill-pink-500/20 stroke-pink-700 dark:stroke-pink-300" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="62" y1="12" x2="62" y2="80" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="16" y1="46" x2="108" y2="46" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="66" y="34" fontSize="9.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">d₁</text>
          <text x="80" y="56" fontSize="9.5" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">d₂</text>
          <text x="90" y="27" fontSize="10" fontWeight="700" className={label}>a</text>
        </svg>
      );

    case 'trapezium':
      return (
        <svg viewBox="0 0 126 94" className={className} aria-hidden="true">
          <polygon points="38,20 88,20 108,70 18,70" className="fill-teal-100/90 dark:fill-teal-500/20 stroke-teal-700 dark:stroke-teal-300" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="38" y1="20" x2="38" y2="70" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <rect x="38" y="63" width="7" height="7" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1" />
          <text x="63" y="14" textAnchor="middle" fontSize="10.5" fontWeight="700" className={label}>a</text>
          <text x="63" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" className={label}>b</text>
          <text x="43" y="49" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">h</text>
        </svg>
      );

    case 'kite':
      return (
        <svg viewBox="0 0 112 96" className={className} aria-hidden="true">
          <polygon points="56,10 88,36 56,84 24,36" className="fill-orange-100/90 dark:fill-orange-500/20 stroke-orange-700 dark:stroke-orange-300" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="56" y1="10" x2="56" y2="84" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="24" y1="36" x2="88" y2="36" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.1" strokeDasharray="3 2" />
          <text x="61" y="62" fontSize="9.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">d₁</text>
          <text x="36" y="32" fontSize="9.5" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">d₂</text>
        </svg>
      );

    case 'circle':
      return (
        <svg viewBox="0 0 108 96" className={className} aria-hidden="true">
          <circle cx="54" cy="48" r="34" className="fill-cyan-100/90 dark:fill-cyan-500/20 stroke-cyan-700 dark:stroke-cyan-300" strokeWidth="1.6" />
          <line x1="54" y1="48" x2="88" y2="48" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.5" />
          <circle cx="54" cy="48" r="2.5" className="fill-slate-900 dark:fill-white" />
          <text x="45" y="44" fontSize="9.5" fontWeight="700" className={label}>O</text>
          <text x="71" y="43" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
        </svg>
      );

    case 'semicircle':
      return (
        <svg viewBox="0 0 112 88" className={className} aria-hidden="true">
          <path d="M18,60 A38,38 0 0,1 94,60 Z" className="fill-sky-100/90 dark:fill-sky-500/20 stroke-sky-700 dark:stroke-sky-300" strokeWidth="1.6" />
          <circle cx="56" cy="60" r="2.3" className="fill-slate-900 dark:fill-white" />
          <line x1="56" y1="60" x2="94" y2="60" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.5" />
          <text x="75" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
          <text x="56" y="76" textAnchor="middle" fontSize="9.5" fontWeight="600" className={label}>d = 2r</text>
        </svg>
      );

    case 'sector':
      return (
        <svg viewBox="0 0 108 96" className={className} aria-hidden="true">
          <circle cx="54" cy="48" r="34" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
          <path d="M54,48 L54,14 A34,34 0 0,1 86,58 Z" className="fill-amber-200/90 dark:fill-amber-500/35 stroke-amber-700 dark:stroke-amber-300" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M54,36 A12,12 0 0,1 65.5,51" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" />
          <circle cx="54" cy="48" r="2.2" className="fill-slate-900 dark:fill-white" />
          <text x="63" y="42" fontSize="10" fontWeight="700" className="fill-rose-700 dark:fill-rose-300">θ</text>
          <text x="72" y="61" fontSize="9.5" fontWeight="700" className={label}>r</text>
          <text x="80" y="25" fontSize="9" fontWeight="700" className="fill-amber-800 dark:fill-amber-300">arc</text>
        </svg>
      );

    case 'annulus':
      return (
        <svg viewBox="0 0 108 96" className={className} aria-hidden="true">
          <circle cx="54" cy="48" r="34" className="fill-purple-200/80 dark:fill-purple-500/30 stroke-purple-700 dark:stroke-purple-300" strokeWidth="1.5" />
          <circle cx="54" cy="48" r="19" className="fill-white dark:fill-slate-900 stroke-purple-700 dark:stroke-purple-300" strokeWidth="1.4" />
          <line x1="54" y1="48" x2="73" y2="48" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.3" />
          <line x1="54" y1="48" x2="54" y2="14" className="stroke-blue-700 dark:stroke-blue-300" strokeWidth="1.3" />
          <text x="63" y="45" fontSize="9.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
          <text x="45" y="30" fontSize="9.5" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">R</text>
        </svg>
      );

    case 'pentagon-hexagon':
      return (
        <svg viewBox="0 0 144 88" className={className} aria-hidden="true">
          <polygon points="36,16 62,35 52,66 20,66 10,35" className="fill-amber-100 dark:fill-amber-500/20 stroke-amber-700 dark:stroke-amber-300" strokeWidth="1.5" strokeLinejoin="round" />
          <text x="36" y="81" textAnchor="middle" fontSize="9" fontWeight="700" className={label}>n=5 (a)</text>
          <polygon points="104,16 126,29 126,53 104,66 82,53 82,29" className="fill-emerald-100 dark:fill-emerald-500/20 stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="1.5" strokeLinejoin="round" />
          <text x="104" y="81" textAnchor="middle" fontSize="9" fontWeight="700" className={label}>n=6 (a)</text>
        </svg>
      );

    case 'polygons-row':
      return (
        <svg viewBox="0 0 260 66" className={className} aria-hidden="true">
          <polygon points="32,12 12,46 52,46" className="fill-sky-100 dark:fill-sky-500/20 stroke-sky-700 dark:stroke-sky-300" strokeWidth="1.5" />
          <text x="32" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className={label}>n = 3</text>
          <rect x="78" y="14" width="32" height="32" className="fill-indigo-100 dark:fill-indigo-500/20 stroke-indigo-700 dark:stroke-indigo-300" strokeWidth="1.5" />
          <text x="94" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className={label}>n = 4</text>
          <polygon points="158,12 178,26 170,46 146,46 138,26" className="fill-amber-100 dark:fill-amber-500/20 stroke-amber-700 dark:stroke-amber-300" strokeWidth="1.5" />
          <text x="158" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className={label}>n = 5</text>
          <polygon points="222,12 240,21 240,39 222,48 204,39 204,21" className="fill-emerald-100 dark:fill-emerald-500/20 stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="1.5" />
          <text x="222" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className={label}>n = 6</text>
        </svg>
      );

    // ===== 3D SHADED ISOMETRIC SOLIDS =====
    case 'cube':
      return (
        <svg viewBox="0 0 116 104" className={className} aria-hidden="true">
          {/* Top face */}
          <polygon points="24,34 46,16 94,16 72,34" className="fill-sky-200 dark:fill-sky-500/35 stroke-sky-800 dark:stroke-sky-200" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Front face */}
          <polygon points="24,34 72,34 72,82 24,82" className="fill-sky-100 dark:fill-sky-600/25 stroke-sky-800 dark:stroke-sky-200" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Side shaded face */}
          <polygon points="72,34 94,16 94,64 72,82" className="fill-sky-300/90 dark:fill-sky-700/45 stroke-sky-800 dark:stroke-sky-200" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Hidden inner edges */}
          <line x1="46" y1="16" x2="46" y2="64" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="46" y1="64" x2="24" y2="82" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="46" y1="64" x2="94" y2="64" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          {/* Space diagonal */}
          <line x1="24" y1="82" x2="94" y2="16" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="48" y="96" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="14" y="61" fontSize="11" fontWeight="700" className={label}>a</text>
          <text x="88" y="79" fontSize="10" fontWeight="700" className={label}>a</text>
        </svg>
      );

    case 'cuboid':
      return (
        <svg viewBox="0 0 132 100" className={className} aria-hidden="true">
          <polygon points="18,36 42,18 112,18 88,36" className="fill-indigo-200 dark:fill-indigo-500/35 stroke-indigo-800 dark:stroke-indigo-200" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="18,36 88,36 88,78 18,78" className="fill-indigo-100 dark:fill-indigo-600/25 stroke-indigo-800 dark:stroke-indigo-200" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="88,36 112,18 112,60 88,78" className="fill-indigo-300/90 dark:fill-indigo-700/45 stroke-indigo-800 dark:stroke-indigo-200" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="42" y1="18" x2="42" y2="60" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="42" y1="60" x2="18" y2="78" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="42" y1="60" x2="112" y2="60" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="18" y1="78" x2="112" y2="18" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="53" y="92" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>l</text>
          <text x="106" y="74" fontSize="10.5" fontWeight="700" className={label}>b</text>
          <text x="9" y="61" fontSize="10.5" fontWeight="700" className={label}>h</text>
        </svg>
      );

    case 'cylinder':
      return (
        <svg viewBox="0 0 112 104" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cyl-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0.28" />
              <stop offset="32%" stopColor="#ccfbf1" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <path d="M26,24 L26,76 A28,10 0 0,0 82,76 L82,24 Z" fill="url(#cyl-grad)" className="stroke-teal-800 dark:stroke-teal-200" strokeWidth="1.4" />
          <ellipse cx="54" cy="24" rx="28" ry="10" className="fill-teal-100 dark:fill-teal-400/35 stroke-teal-800 dark:stroke-teal-200" strokeWidth="1.4" />
          <path d="M26,76 A28,10 0 0,1 82,76" fill="none" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="54" y1="24" x2="82" y2="24" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.4" />
          <circle cx="54" cy="24" r="2" className="fill-slate-900 dark:fill-white" />
          <text x="68" y="21" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
          <text x="90" y="54" fontSize="11" fontWeight="700" className={label}>h</text>
        </svg>
      );

    case 'hollow-cylinder':
      return (
        <svg viewBox="0 0 116 104" className={className} aria-hidden="true">
          <path d="M24,24 L24,76 A32,11 0 0,0 88,76 L88,24 Z" className="fill-cyan-200/75 dark:fill-cyan-600/30 stroke-cyan-800 dark:stroke-cyan-200" strokeWidth="1.4" />
          <ellipse cx="56" cy="24" rx="32" ry="11" className="fill-cyan-100 dark:fill-cyan-500/35 stroke-cyan-800 dark:stroke-cyan-200" strokeWidth="1.4" />
          <ellipse cx="56" cy="24" rx="16" ry="5.5" className="fill-slate-200 dark:fill-slate-800 stroke-cyan-800 dark:stroke-cyan-200" strokeWidth="1.2" />
          <line x1="40" y1="24" x2="40" y2="74" className={hidden} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
          <line x1="72" y1="24" x2="72" y2="74" className={hidden} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
          <line x1="56" y1="24" x2="72" y2="24" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" />
          <text x="64" y="21" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
          <text x="80" y="21" fontSize="8.5" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">R</text>
          <text x="95" y="54" fontSize="10.5" fontWeight="700" className={label}>h</text>
        </svg>
      );

    case 'cone':
      return (
        <svg viewBox="0 0 116 104" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="cone-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.18" />
              <stop offset="38%" stopColor="#fef3c7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#b45309" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <path d="M56,12 L24,78 A32,10 0 0,0 88,78 Z" fill="url(#cone-grad)" className="stroke-amber-800 dark:stroke-amber-200" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M24,78 A32,10 0 0,1 88,78" fill="none" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="56" y1="12" x2="56" y2="78" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="56" y1="78" x2="88" y2="78" className="stroke-blue-700 dark:stroke-blue-300" strokeWidth="1.3" />
          <text x="50" y="52" fontSize="10.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">h</text>
          <text x="72" y="75" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">r</text>
          <text x="80" y="45" fontSize="11" fontWeight="700" className={label}>l</text>
        </svg>
      );

    case 'sphere':
      return (
        <svg viewBox="0 0 112 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="sphere-grad" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#fbcfe8" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#be185d" stopOpacity="0.58" />
            </radialGradient>
          </defs>
          <circle cx="56" cy="50" r="35" fill="url(#sphere-grad)" className="stroke-rose-800 dark:stroke-rose-200" strokeWidth="1.5" />
          <ellipse cx="56" cy="50" rx="35" ry="10" fill="none" className="stroke-rose-700/75 dark:stroke-rose-200/70" strokeWidth="1.1" />
          <path d="M21,50 A35,10 0 0,1 91,50" fill="none" className={hidden} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <line x1="56" y1="50" x2="91" y2="50" className="stroke-slate-900 dark:stroke-white" strokeWidth="1.4" />
          <circle cx="56" cy="50" r="2.2" className="fill-slate-900 dark:fill-white" />
          <text x="74" y="45" textAnchor="middle" fontSize="11" fontWeight="700" className={label}>r</text>
        </svg>
      );

    case 'hemisphere':
      return (
        <svg viewBox="0 0 116 94" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="hemi-grad" cx="36%" cy="52%" r="65%">
              <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.52" />
            </radialGradient>
          </defs>
          <path d="M20,38 A38,38 0 0,0 96,38 Z" fill="url(#hemi-grad)" className="stroke-violet-800 dark:stroke-violet-200" strokeWidth="1.5" />
          <ellipse cx="58" cy="38" rx="38" ry="11" className="fill-violet-100 dark:fill-violet-400/35 stroke-violet-800 dark:stroke-violet-200" strokeWidth="1.4" />
          <line x1="58" y1="38" x2="96" y2="38" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.4" />
          <circle cx="58" cy="38" r="2.2" className="fill-slate-900 dark:fill-white" />
          <text x="78" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
        </svg>
      );

    case 'frustum':
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="frus-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.22" />
              <stop offset="40%" stopColor="#d1fae5" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <path d="M38,24 L20,76 A38,11 0 0,0 96,76 L78,24 Z" fill="url(#frus-grad)" className="stroke-emerald-800 dark:stroke-emerald-200" strokeWidth="1.4" />
          <ellipse cx="58" cy="24" rx="20" ry="7" className="fill-emerald-100 dark:fill-emerald-400/35 stroke-emerald-800 dark:stroke-emerald-200" strokeWidth="1.4" />
          <path d="M20,76 A38,11 0 0,1 96,76" fill="none" className={hidden} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <line x1="58" y1="24" x2="78" y2="24" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.2" />
          <line x1="58" y1="76" x2="96" y2="76" className="stroke-blue-700 dark:stroke-blue-300" strokeWidth="1.2" />
          <line x1="58" y1="24" x2="58" y2="76" className={hidden} strokeWidth="1" strokeDasharray="3 2" />
          <text x="68" y="21" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">r</text>
          <text x="77" y="73" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">R</text>
          <text x="51" y="54" fontSize="10" fontWeight="700" className={label}>h</text>
          <text x="93" y="48" fontSize="10" fontWeight="700" className={label}>l</text>
        </svg>
      );

    case 'prism':
      return (
        <svg viewBox="0 0 116 104" className={className} aria-hidden="true">
          <polygon points="30,32 76,32 54,14" className="fill-blue-200 dark:fill-blue-500/35 stroke-blue-800 dark:stroke-blue-200" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="30,32 76,32 76,80 30,80" className="fill-blue-100 dark:fill-blue-600/25 stroke-blue-800 dark:stroke-blue-200" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="54" y1="14" x2="54" y2="62" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="54" y1="62" x2="30" y2="80" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="54" y1="62" x2="76" y2="80" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <text x="85" y="58" fontSize="10.5" fontWeight="700" className={label}>h</text>
        </svg>
      );

    case 'pyramid':
      return (
        <svg viewBox="0 0 116 102" className={className} aria-hidden="true">
          <polygon points="56,12 22,74 72,84" className="fill-orange-100 dark:fill-orange-500/25 stroke-orange-800 dark:stroke-orange-200" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="56,12 72,84 96,64" className="fill-orange-300/80 dark:fill-orange-600/40 stroke-orange-800 dark:stroke-orange-200" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="56" y1="12" x2="46" y2="56" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="22" y1="74" x2="46" y2="56" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="96" y1="64" x2="46" y2="56" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="56" y1="12" x2="58" y2="70" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.1" strokeDasharray="3 2" />
          <text x="61" y="50" fontSize="10" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">h</text>
          <text x="84" y="42" fontSize="10" fontWeight="700" className={label}>l</text>
        </svg>
      );

    case 'tetrahedron':
      return (
        <svg viewBox="0 0 116 100" className={className} aria-hidden="true">
          <polygon points="58,12 20,76 68,84" className="fill-fuchsia-100 dark:fill-fuchsia-500/25 stroke-fuchsia-800 dark:stroke-fuchsia-200" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="58,12 68,84 96,62" className="fill-fuchsia-300/75 dark:fill-fuchsia-600/40 stroke-fuchsia-800 dark:stroke-fuchsia-200" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="20" y1="76" x2="96" y2="62" className={hidden} strokeWidth="1" strokeDasharray="3 2.5" />
          <text x="34" y="46" fontSize="10.5" fontWeight="700" className={label}>a</text>
          <text x="42" y="92" fontSize="10" fontWeight="700" className={label}>a</text>
        </svg>
      );

    case 'chord-tangent':
      return (
        <svg viewBox="0 0 124 96" className={className} aria-hidden="true">
          <circle cx="52" cy="46" r="30" className="fill-sky-100/70 dark:fill-sky-500/15 stroke-sky-700 dark:stroke-sky-300" strokeWidth="1.5" />
          <line x1="18" y1="76" x2="108" y2="76" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="1.5" />
          <circle cx="52" cy="76" r="2.2" className="fill-rose-600 dark:fill-rose-400" />
          <line x1="52" y1="46" x2="52" y2="76" className={hidden} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="28" y1="28" x2="78" y2="60" className={stroke} strokeWidth="1.3" />
          <text x="45" y="64" fontSize="9.5" fontWeight="700" className={label}>r</text>
          <text x="90" y="71" fontSize="9" fontWeight="700" className="fill-rose-600 dark:fill-rose-300">T</text>
        </svg>
      );

    case 'coordinate-axes':
      return (
        <svg viewBox="0 0 116 96" className={className} aria-hidden="true">
          <line x1="16" y1="74" x2="104" y2="74" className={stroke} strokeWidth="1.4" />
          <line x1="28" y1="12" x2="28" y2="86" className={stroke} strokeWidth="1.4" />
          <line x1="42" y1="62" x2="88" y2="26" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.6" />
          <circle cx="42" cy="62" r="2.5" className="fill-rose-600 dark:fill-rose-400" />
          <circle cx="88" cy="26" r="2.5" className="fill-rose-600 dark:fill-rose-400" />
          <circle cx="65" cy="44" r="2.2" className="fill-emerald-600 dark:fill-emerald-400" />
          <text x="106" y="77" fontSize="9" fontWeight="700" className={label}>x</text>
          <text x="25" y="10" textAnchor="middle" fontSize="9" fontWeight="700" className={label}>y</text>
          <text x="69" y="52" fontSize="8.5" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-300">M</text>
        </svg>
      );
  }
}
