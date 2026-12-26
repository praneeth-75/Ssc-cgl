import { AlertTriangle, CheckCircle2, Info, Repeat2, Scale } from 'lucide-react';
import {
  GEOMETRY_QUICK_TABLE_ROWS,
  MENSURATION_2D_VISUALS,
  MENSURATION_3D_VISUALS,
  MENSURATION_TIPS_SUMMARY,
  VisualShapeItem,
} from '../data/visualAtlasData';
import { ShapeDiagram } from './ShapeDiagrams';

interface VisualShapeGridProps {
  items: VisualShapeItem[];
  searchQuery: string;
  heading: string;
  subheading: string;
}

function ShapeCard({ item }: { item: VisualShapeItem }) {
  return (
    <div className="print-card flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
          <span className="mr-1.5 font-mono text-xs text-blue-700 dark:text-blue-400">
            {item.number}.
          </span>
          {item.name}
        </h4>
      </div>
      <p className="mb-2.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        {item.params}
      </p>

      <div className="flex flex-1 flex-col items-center gap-3 sm:flex-row sm:items-center">
        {/* Crisp 2D / Shaded 3D Diagram */}
        <div className="flex shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50/80 p-2 dark:border-slate-800/80 dark:bg-slate-950/60">
          <ShapeDiagram type={item.diagram} className="h-[88px] w-[104px]" />
        </div>

        {/* Formula Box (inspired by the red-framed academic chart boxes) */}
        <div className="print-formula-box w-full flex-1 rounded-lg border border-rose-200/90 bg-rose-50/35 px-3 py-2 dark:border-rose-500/30 dark:bg-rose-950/15">
          <ul className="space-y-1">
            {item.formulas.map((f, i) => (
              <li
                key={`${item.id}-f-${i}`}
                className="math-expr text-[12px] font-semibold leading-snug text-slate-900 dark:text-slate-100"
              >
                {f}
              </li>
            ))}
          </ul>
          {item.extras && item.extras.length > 0 && (
            <div className="mt-2 space-y-0.5 border-t border-rose-200/60 pt-1.5 dark:border-rose-500/20">
              {item.extras.map((ex, i) => (
                <p
                  key={`${item.id}-ex-${i}`}
                  className="math-expr text-[10.5px] leading-snug text-slate-600 dark:text-slate-300"
                >
                  {ex}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function VisualShapeGrid({
  items,
  searchQuery,
  heading,
  subheading,
}: VisualShapeGridProps) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = q
    ? items.filter((item) =>
        `${item.name} ${item.params} ${item.formulas.join(' ')} ${(item.extras ?? []).join(' ')}`
          .toLowerCase()
          .includes(q)
      )
    : items;

  if (filtered.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {heading}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subheading}</p>
      </div>
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <ShapeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function Mensuration2DVisuals({ searchQuery }: { searchQuery: string }) {
  return (
    <VisualShapeGrid
      items={MENSURATION_2D_VISUALS}
      searchQuery={searchQuery}
      heading="Illustrated 2D Shapes & Formulas"
      subheading="Square, rectangle, triangle, Heron’s, equilateral, parallelogram, rhombus, trapezium, circle, sector, kite & regular polygons"
    />
  );
}

export function Mensuration3DVisuals({ searchQuery }: { searchQuery: string }) {
  const q = searchQuery.trim().toLowerCase();
  const showSummary =
    !q ||
    'ratio trick conversion melting common mistake shortcut csa tsa slant π unit'
      .toLowerCase()
      .includes(q) ||
    MENSURATION_TIPS_SUMMARY.commonMistakes.some((m) => m.toLowerCase().includes(q)) ||
    MENSURATION_TIPS_SUMMARY.ratioTricks.some((m) => m.toLowerCase().includes(q));

  return (
    <div>
      <VisualShapeGrid
        items={MENSURATION_3D_VISUALS}
        searchQuery={searchQuery}
        heading="Illustrated 3D Solids (Shaded Diagrams)"
        subheading="Cube, cuboid, cylinder, cone, sphere, hemisphere, frustum, hollow cylinder, prism, pyramid & tetrahedron"
      />

      {showSummary && (
        <div className="print-card mb-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-3.5 dark:border-blue-500/30 dark:bg-blue-950/20">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-blue-900 dark:text-blue-200">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Important Ratio Tricks</span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {MENSURATION_TIPS_SUMMARY.ratioTricks.map((t, i) => (
                <li key={i}>• {t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3.5 dark:border-indigo-500/30 dark:bg-indigo-950/20">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-indigo-900 dark:text-indigo-200">
              <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Conversion of Solids</span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {MENSURATION_TIPS_SUMMARY.solidConversion.map((t, i) => (
                <li key={i}>• {t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/20">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Important Shortcuts</span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {MENSURATION_TIPS_SUMMARY.shortcuts.map((t, i) => (
                <li key={i}>✓ {t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-3.5 dark:border-rose-500/30 dark:bg-rose-950/20">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-rose-900 dark:text-rose-200">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Common Mistakes</span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {MENSURATION_TIPS_SUMMARY.commonMistakes.map((t, i) => (
                <li key={i}>× {t}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export function GeometryVisualOverview({ searchQuery }: { searchQuery: string }) {
  const q = searchQuery.trim().toLowerCase();
  if (
    q &&
    !'basic concepts segment ray line straight vertically opposite pythagoras polygon triangle quick revision pentagon hexagon circle chord tangent coordinate'
      .includes(q) &&
    !GEOMETRY_QUICK_TABLE_ROWS.some((r) =>
      `${r.shape} ${r.perimeter} ${r.area}`.toLowerCase().includes(q)
    )
  ) {
    return null;
  }

  return (
    <div className="mb-6 space-y-4">
      {/* Row 1: Illustrated Core Geometry Visual Panels */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4">
        <div className="print-card rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-1.5 text-xs font-bold text-blue-800 dark:text-blue-300">
            Basic Concepts
          </h4>
          <ul className="space-y-1 text-[11.5px] leading-snug text-slate-700 dark:text-slate-300">
            <li>• <strong>Segment:</strong> 2 endpoints · <strong>Ray:</strong> 1 endpoint</li>
            <li>• <strong>Line:</strong> Infinite both directions</li>
            <li>• Straight line angle sum = <strong>180°</strong></li>
            <li>• Vertically opposite angles are <strong>equal</strong></li>
            <li>• Sum of angles in a triangle = <strong>180°</strong></li>
            <li>• Exterior angles of polygon = <strong>360°</strong></li>
          </ul>
        </div>

        <div className="print-card flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Right Triangle &amp; Pythagoras
          </h4>
          <div className="flex items-center gap-3">
            <ShapeDiagram type="right-triangle" className="h-[78px] w-[96px] shrink-0" />
            <div className="math-expr space-y-1 text-[11.5px] text-slate-800 dark:text-slate-100">
              <div className="font-bold">c² = a² + b²</div>
              <div>Area = ½ b × h</div>
              <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
                ∠A + ∠B + ∠C = 180°
              </div>
            </div>
          </div>
        </div>

        <div className="print-card flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
            Regular Polygons (n = 3..6)
          </h4>
          <div className="flex flex-col items-center">
            <ShapeDiagram type="polygons-row" className="h-[58px] w-full max-w-[230px]" />
            <p className="math-expr mt-1 text-center text-[10.5px] text-slate-600 dark:text-slate-300">
              Ext = 360°/n · Int = (n−2)180°/n
            </p>
          </div>
        </div>

        <div className="print-card flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-1.5 text-xs font-bold text-rose-800 dark:text-rose-300">
            Circle &amp; Tangent / Coord.
          </h4>
          <div className="flex items-center justify-around gap-2">
            <ShapeDiagram type="chord-tangent" className="h-[74px] w-[92px]" />
            <ShapeDiagram type="coordinate-axes" className="h-[74px] w-[90px]" />
          </div>
        </div>
      </div>

      {/* Row 2: Quick Revision Table (matching Poster 2 #10) */}
      <div className="print-card overflow-hidden rounded-xl border border-amber-200/90 bg-white dark:border-amber-500/30 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2 bg-amber-50 px-4 py-2.5 dark:bg-amber-950/35">
          <h4 className="font-display text-xs font-bold text-amber-950 dark:text-amber-200">
            Geometry &amp; Mensuration Quick Revision Table
          </h4>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 dark:text-amber-300">
            <Info className="h-3 w-3" aria-hidden="true" />
            <span>Perimeter &amp; Area</span>
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-amber-100 bg-amber-50/40 dark:border-slate-800 dark:bg-slate-950/40">
                <th className="px-3.5 py-2 font-semibold text-slate-700 dark:text-slate-300">Shape</th>
                <th className="px-3.5 py-2 font-semibold text-slate-700 dark:text-slate-300">Perimeter</th>
                <th className="px-3.5 py-2 font-semibold text-slate-700 dark:text-slate-300">Area</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {GEOMETRY_QUICK_TABLE_ROWS.map((row, idx) => (
                <tr
                  key={row.shape}
                  className={idx % 2 === 1 ? 'bg-slate-50/55 dark:bg-slate-950/35' : ''}
                >
                  <td className="px-3.5 py-1.5 font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
                    {row.shape}
                  </td>
                  <td className="math-expr px-3.5 py-1.5 text-slate-700 whitespace-nowrap dark:text-slate-300">
                    {row.perimeter}
                  </td>
                  <td className="math-expr px-3.5 py-1.5 font-semibold text-blue-700 whitespace-nowrap dark:text-blue-400">
                    {row.area}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
