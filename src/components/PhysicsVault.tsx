import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Flame,
  Image as ImageIcon,
  Layers,
  Magnet,
  Maximize2,
  Orbit,
  Radio,
  SearchX,
  Sparkles,
  Volume2,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PHYSICS_CHAPTERS,
  PHYSICS_TOTAL_PAGES,
  PhysicsAccent,
  PhysicsChapter,
  PhysicsPageImage,
} from '../data/physicsData';

interface PhysicsVaultProps {
  searchQuery: string;
  onClearSearch: () => void;
}

type ChapterViewMode = 'combined' | 'images' | 'revision';

const DONE_STORAGE_KEY = 'praneeth-physics-done-v1';

const ACCENT_STYLES: Record<
  PhysicsAccent,
  {
    bg: string;
    bgActive: string;
    text: string;
    border: string;
    soft: string;
    bar: string;
  }
> = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    bgActive: 'bg-blue-700 text-white dark:bg-blue-600',
    text: 'text-blue-700 dark:text-blue-400',
    border: 'border-blue-200 dark:border-blue-500/35',
    soft: 'bg-blue-50/70 border-blue-200/80 dark:bg-blue-950/30 dark:border-blue-500/25',
    bar: 'from-blue-600 to-sky-500',
  },
  indigo: {
    bg: 'bg-indigo-50 dark:bg-indigo-500/10',
    bgActive: 'bg-indigo-700 text-white dark:bg-indigo-600',
    text: 'text-indigo-700 dark:text-indigo-400',
    border: 'border-indigo-200 dark:border-indigo-500/35',
    soft: 'bg-indigo-50/70 border-indigo-200/80 dark:bg-indigo-950/30 dark:border-indigo-500/25',
    bar: 'from-indigo-600 to-violet-500',
  },
  emerald: {
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    bgActive: 'bg-emerald-700 text-white dark:bg-emerald-600',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-500/35',
    soft: 'bg-emerald-50/70 border-emerald-200/80 dark:bg-emerald-950/30 dark:border-emerald-500/25',
    bar: 'from-emerald-600 to-teal-500',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-500/10',
    bgActive: 'bg-amber-600 text-white dark:bg-amber-500',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-500/35',
    soft: 'bg-amber-50/70 border-amber-200/80 dark:bg-amber-950/30 dark:border-amber-500/25',
    bar: 'from-amber-500 to-orange-500',
  },
  rose: {
    bg: 'bg-rose-50 dark:bg-rose-500/10',
    bgActive: 'bg-rose-700 text-white dark:bg-rose-600',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-200 dark:border-rose-500/35',
    soft: 'bg-rose-50/70 border-rose-200/80 dark:bg-rose-950/30 dark:border-rose-500/25',
    bar: 'from-rose-600 to-pink-500',
  },
  violet: {
    bg: 'bg-violet-50 dark:bg-violet-500/10',
    bgActive: 'bg-violet-700 text-white dark:bg-violet-600',
    text: 'text-violet-700 dark:text-violet-400',
    border: 'border-violet-200 dark:border-violet-500/35',
    soft: 'bg-violet-50/70 border-violet-200/80 dark:bg-violet-950/30 dark:border-violet-500/25',
    bar: 'from-violet-600 to-purple-500',
  },
  cyan: {
    bg: 'bg-cyan-50 dark:bg-cyan-500/10',
    bgActive: 'bg-cyan-700 text-white dark:bg-cyan-600',
    text: 'text-cyan-700 dark:text-cyan-400',
    border: 'border-cyan-200 dark:border-cyan-500/35',
    soft: 'bg-cyan-50/70 border-cyan-200/80 dark:bg-cyan-950/30 dark:border-cyan-500/25',
    bar: 'from-cyan-600 to-sky-500',
  },
  teal: {
    bg: 'bg-teal-50 dark:bg-teal-500/10',
    bgActive: 'bg-teal-700 text-white dark:bg-teal-600',
    text: 'text-teal-700 dark:text-teal-400',
    border: 'border-teal-200 dark:border-teal-500/35',
    soft: 'bg-teal-50/70 border-teal-200/80 dark:bg-teal-950/30 dark:border-teal-500/25',
    bar: 'from-teal-600 to-emerald-500',
  },
};

function ChapterIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'physics-motion':
      return <Radio className={className} aria-hidden="true" />;
    case 'physics-force-laws':
      return <Flame className={className} aria-hidden="true" />;
    case 'physics-gravitation-work':
      return <Orbit className={className} aria-hidden="true" />;
    case 'physics-sound':
      return <Volume2 className={className} aria-hidden="true" />;
    case 'physics-optics':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'physics-human-eye':
      return <Eye className={className} aria-hidden="true" />;
    case 'physics-electricity':
      return <Zap className={className} aria-hidden="true" />;
    case 'physics-magnetism':
      return <Magnet className={className} aria-hidden="true" />;
    default:
      return <Atom className={className} aria-hidden="true" />;
  }
}

function chapterMatchesQuery(ch: PhysicsChapter, q: string): boolean {
  if (!q) return true;
  const hay = [
    ch.number,
    ch.title,
    ch.subtitle,
    ...ch.keyFormulas.flatMap((f) => [f.label, f.formula, f.unit ?? '', f.note ?? '']),
    ...ch.sections.flatMap((s) => [s.title, s.summary ?? '', s.highlight ?? '', ...s.bullets]),
    ...ch.tables.flatMap((t) => [t.title, t.caption ?? '', ...t.headers, ...t.rows.flat()]),
    ...ch.solvedNumericals.flatMap((n) => [n.question, n.given ?? '', ...n.steps, n.answer]),
    ...ch.examOneLiners,
    ...ch.pages.map((p) => p.title),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

interface LightboxState {
  chapter: PhysicsChapter;
  pageIndex: number;
}

export function PhysicsVault({ searchQuery, onClearSearch }: PhysicsVaultProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<string>(PHYSICS_CHAPTERS[0].id);
  const [viewMode, setViewMode] = useState<ChapterViewMode>('combined');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(DONE_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DONE_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  const toggleCompleted = useCallback((chapterId: string) => {
    setCompletedIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingChapters = useMemo(
    () => PHYSICS_CHAPTERS.filter((ch) => chapterMatchesQuery(ch, normalizedQuery)),
    [normalizedQuery]
  );

  // Automatically pick first matching chapter when search hides the active chapter
  useEffect(() => {
    if (
      normalizedQuery &&
      matchingChapters.length > 0 &&
      !matchingChapters.some((ch) => ch.id === selectedChapterId)
    ) {
      setSelectedChapterId(matchingChapters[0].id);
    }
  }, [matchingChapters, normalizedQuery, selectedChapterId]);

  const activeChapter = useMemo(
    () =>
      matchingChapters.find((ch) => ch.id === selectedChapterId) ??
      matchingChapters[0] ??
      PHYSICS_CHAPTERS[0],
    [matchingChapters, selectedChapterId]
  );

  const accent = ACCENT_STYLES[activeChapter.accent];
  const activeIdx = PHYSICS_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = activeIdx > 0 ? PHYSICS_CHAPTERS[activeIdx - 1] : null;
  const nextChapter =
    activeIdx < PHYSICS_CHAPTERS.length - 1 ? PHYSICS_CHAPTERS[activeIdx + 1] : null;

  const openLightbox = useCallback((chapter: PhysicsChapter, pageNum: number) => {
    const idx = Math.max(
      0,
      chapter.pages.findIndex((p) => p.pageNum === pageNum)
    );
    setIsZoomed(false);
    setLightbox({ chapter, pageIndex: idx });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    setIsZoomed(false);
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setIsZoomed(false);
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.chapter.pages.length;
      return {
        ...prev,
        pageIndex: (prev.pageIndex + delta + total) % total,
      };
    });
  }, []);

  // Keyboard shortcuts for Lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox, closeLightbox, stepLightbox]);

  const completedCount = completedIds.length;
  const completionPct = Math.round((completedCount / PHYSICS_CHAPTERS.length) * 100);

  const activePageByNum = (num?: number): PhysicsPageImage | undefined =>
    num ? activeChapter.pages.find((p) => p.pageNum === num) : undefined;

  if (normalizedQuery && matchingChapters.length === 0) {
    return (
      <div className="no-print animate-page-in flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
        <SearchX className="mb-3 h-10 w-10 text-slate-400 dark:text-slate-500" aria-hidden="true" />
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          No Physics chapters matched &ldquo;{searchQuery.trim()}&rdquo;
        </h2>
        <p className="mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Try keywords like Ohm, Kepler, myopia, Snell, solenoid, momentum, echo, or Newton.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-5 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Clear search
        </button>
      </div>
    );
  }

  return (
    <div className="animate-page-in space-y-6">
      {/* Top Overview Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-indigo-600 text-white shadow-sm">
              <Atom className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl dark:text-white">
                SSC CGL Physics — Complete Class Notes
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
                8 separate chapters · {PHYSICS_TOTAL_PAGES} illustrated note pages with zoomable diagrams, formulas, tables &amp; solved numericals
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 md:w-64">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Chapters Revised
              </span>
              <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                {completedCount} / {PHYSICS_CHAPTERS.length} ({completionPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="progress-sheen h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* 8 Separate Chapter Selector Cards */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {PHYSICS_CHAPTERS.map((ch) => {
            const chAccent = ACCENT_STYLES[ch.accent];
            const isActive = ch.id === activeChapter.id;
            const isDone = completedIds.includes(ch.id);
            const isMatch = !normalizedQuery || matchingChapters.some((m) => m.id === ch.id);

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSelectedChapterId(ch.id);
                  if (typeof window !== 'undefined' && window.innerWidth < 768) {
                    document
                      .getElementById('physics-active-chapter')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`group relative flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-all duration-150 ${
                  isActive
                    ? `${chAccent.bgActive} border-transparent shadow-sm`
                    : isMatch
                      ? 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-slate-700'
                      : 'border-slate-100 bg-slate-50/40 text-slate-400 opacity-50 dark:border-slate-800/60 dark:bg-slate-950/20'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isActive ? 'text-white/90' : chAccent.text
                    }`}
                  >
                    CH {ch.number}
                  </span>
                  {isDone ? (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        isActive ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                      aria-label="Revised"
                    />
                  ) : (
                    <ChapterIcon
                      id={ch.id}
                      className={`h-3.5 w-3.5 ${isActive ? 'text-white/85' : 'text-slate-400'}`}
                    />
                  )}
                </div>
                <span
                  className={`mt-1.5 line-clamp-2 text-xs leading-snug font-bold ${
                    isActive ? 'text-white' : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {ch.shortTitle}
                </span>
                <span
                  className={`mt-1 font-mono text-[10px] ${
                    isActive ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {ch.pages.length} pages
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Chapter Content Card */}
      <article
        key={activeChapter.id}
        id="physics-active-chapter"
        className="animate-grammar-pop scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Top Accent Strip */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${accent.bar}`} />

        {/* Chapter Header + Controls */}
        <div className="border-b border-slate-100 p-5 sm:p-6 dark:border-slate-800">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-3.5">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${accent.bg} ${accent.text}`}
              >
                <ChapterIcon id={activeChapter.id} className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`font-mono text-xs font-extrabold ${accent.text}`}>
                    CHAPTER {activeChapter.number}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {activeChapter.pages.length} illustrated PDF pages
                  </span>
                </div>
                <h3 className="mt-0.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                  {activeChapter.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                  {activeChapter.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleCompleted(activeChapter.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  completedIds.includes(activeChapter.id)
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {completedIds.includes(activeChapter.id) ? 'Marked Revised' : 'Mark Revised'}
              </button>

              <a
                href={activeChapter.sourcePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Original PDF
              </a>
            </div>
          </div>

          {/* View Mode Segmented Control */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'combined', label: 'Notes + Diagrams', icon: BookOpen },
                {
                  id: 'images',
                  label: `Class Note Images (${activeChapter.pages.length})`,
                  icon: ImageIcon,
                },
                { id: 'revision', label: 'Quick Formulas & Tables', icon: Layers },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const isModeActive = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isModeActive
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* BODY: Class Note Images Gallery Mode */}
        {viewMode === 'images' && (
          <div className="p-5 sm:p-6">
            <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
              Click any page to open full-screen zoom viewer. Use ← / → arrow keys to flip pages.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeChapter.pages.map((page) => (
                <button
                  key={page.src}
                  type="button"
                  onClick={() => openLightbox(activeChapter, page.pageNum)}
                  className="card-hover-lift group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left transition-all hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-white">
                    <img
                      src={page.src}
                      alt={`${activeChapter.title} — Page ${page.pageNum}: ${page.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-slate-900/80 px-2 py-1 text-[11px] font-semibold text-white opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Zoom
                    </span>
                  </div>
                  <div className="border-t border-slate-200 px-3.5 py-2.5 dark:border-slate-800">
                    <p className={`font-mono text-[10px] font-bold ${accent.text}`}>
                      PAGE {page.pageNum} OF {activeChapter.pages.length}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
                      {page.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* BODY: Combined Notes + Diagrams OR Quick Revision */}
        {viewMode !== 'images' && (
          <div className="space-y-8 p-5 sm:p-6">
            {/* Key Formulas Strip */}
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Calculator className={`h-4 w-4 ${accent.text}`} aria-hidden="true" />
                <h4 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                  Key Formulas &amp; Core Relations
                </h4>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activeChapter.keyFormulas.map((item) => (
                  <div
                    key={`${activeChapter.id}-${item.label}`}
                    className={`rounded-xl border p-3.5 ${accent.soft}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                        {item.label}
                      </span>
                      {item.unit && (
                        <span className={`font-mono text-[10px] font-bold ${accent.text}`}>
                          {item.unit}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 font-mono text-sm font-bold text-slate-900 dark:text-white">
                      {item.formula}
                    </p>
                    {item.note && (
                      <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                        {item.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Detailed Concept Sections (with linked PDF Diagram preview) */}
            {viewMode === 'combined' && (
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className={`h-4 w-4 ${accent.text}`} aria-hidden="true" />
                  <h4 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                    Structured Chapter Notes
                  </h4>
                </div>
                <div className="space-y-4">
                  {activeChapter.sections.map((sec) => {
                    const refPage = activePageByNum(sec.pageRef);
                    return (
                      <div
                        key={sec.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/40"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h5 className="text-sm font-bold text-slate-900 sm:text-[15px] dark:text-white">
                                {sec.title}
                              </h5>
                              {refPage && (
                                <button
                                  type="button"
                                  onClick={() => openLightbox(activeChapter, refPage.pageNum)}
                                  className={`cursor-pointer font-mono text-[11px] font-semibold hover:underline ${accent.text}`}
                                >
                                  View diagram (P.{refPage.pageNum}) →
                                </button>
                              )}
                            </div>
                            {sec.summary && (
                              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                                {sec.summary}
                              </p>
                            )}
                            <ul className="mt-3 space-y-2">
                              {sec.bullets.map((b, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200"
                                >
                                  <span
                                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br ${accent.bar}`}
                                    aria-hidden="true"
                                  />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                            {sec.highlight && (
                              <div
                                className={`mt-3 rounded-lg border px-3 py-2 text-xs font-semibold ${accent.soft} text-slate-900 dark:text-slate-100`}
                              >
                                {sec.highlight}
                              </div>
                            )}
                          </div>

                          {refPage && (
                            <button
                              type="button"
                              onClick={() => openLightbox(activeChapter, refPage.pageNum)}
                              title={`Zoom Page ${refPage.pageNum}: ${refPage.title}`}
                              className="group relative flex w-full shrink-0 cursor-pointer flex-col overflow-hidden rounded-lg border border-slate-200 bg-white lg:w-44 dark:border-slate-700"
                            >
                              <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                                <img
                                  src={refPage.src}
                                  alt={refPage.title}
                                  loading="lazy"
                                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                                <span>Page {refPage.pageNum}</span>
                                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                              </div>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Comparison & Reference Tables */}
            {activeChapter.tables.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className={`h-4 w-4 ${accent.text}`} aria-hidden="true" />
                  <h4 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                    Reference Tables
                  </h4>
                </div>
                <div className="space-y-4">
                  {activeChapter.tables.map((tbl) => (
                    <div
                      key={tbl.id}
                      className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                    >
                      <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
                        <h5 className="text-xs font-bold text-slate-900 sm:text-[13px] dark:text-white">
                          {tbl.title}
                        </h5>
                        {tbl.caption && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {tbl.caption}
                          </p>
                        )}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[460px] text-left text-xs">
                          <thead className="bg-slate-100/70 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                            <tr>
                              {tbl.headers.map((h) => (
                                <th key={h} className="px-4 py-2.5 whitespace-nowrap">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {tbl.rows.map((row, ri) => (
                              <tr
                                key={ri}
                                className="transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/30"
                              >
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-4 py-2.5 ${
                                      ci === 0
                                        ? 'font-semibold text-slate-900 dark:text-slate-100'
                                        : 'text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Solved Numericals */}
            {viewMode === 'combined' && activeChapter.solvedNumericals.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calculator className={`h-4 w-4 ${accent.text}`} aria-hidden="true" />
                  <h4 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                    Solved Numericals (From Class Notes)
                  </h4>
                </div>
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {activeChapter.solvedNumericals.map((num, idx) => (
                    <div
                      key={num.id}
                      className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`font-mono text-[11px] font-bold ${accent.text}`}>
                          EXAMPLE {idx + 1}
                        </span>
                        {num.pageRef && (
                          <button
                            type="button"
                            onClick={() => openLightbox(activeChapter, num.pageRef!)}
                            className="cursor-pointer font-mono text-[10px] font-semibold text-slate-500 hover:text-blue-700 hover:underline dark:text-slate-400"
                          >
                            See P.{num.pageRef}
                          </button>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed font-semibold text-slate-900 sm:text-[13px] dark:text-slate-100">
                        {num.question}
                      </p>
                      {num.given && (
                        <p className="mt-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                          Given: {num.given}
                        </p>
                      )}
                      <ol className="mt-2.5 space-y-1 border-l-2 border-slate-200 pl-3 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300">
                        {num.steps.map((st, si) => (
                          <li key={si} className="font-mono text-[11px] leading-relaxed">
                            {st}
                          </li>
                        ))}
                      </ol>
                      <div className="mt-auto pt-3">
                        <div className="rounded-lg bg-emerald-50 px-3 py-1.5 font-mono text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                          Answer: {num.answer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Exam One-Liners */}
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className={`h-4 w-4 ${accent.text}`} aria-hidden="true" />
                <h4 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                  High-Yield SSC One-Liners
                </h4>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activeChapter.examOneLiners.map((line, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200"
                  >
                    <span className={`font-mono text-[11px] font-bold ${accent.text}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Full Chapter Original Diagram Strip */}
            {viewMode === 'combined' && (
              <section className="border-t border-slate-100 pt-6 dark:border-slate-800">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ImageIcon className={`h-4 w-4 ${accent.text}`} aria-hidden="true" />
                    <h4 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                      All {activeChapter.pages.length} Original Class Note Pages
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewMode('images')}
                    className={`cursor-pointer text-xs font-semibold hover:underline ${accent.text}`}
                  >
                    Expand gallery →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {activeChapter.pages.map((page) => (
                    <button
                      key={page.src}
                      type="button"
                      onClick={() => openLightbox(activeChapter, page.pageNum)}
                      className="card-hover-lift group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-all hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950"
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                        <img
                          src={page.src}
                          alt={`Page ${page.pageNum}: ${page.title}`}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="border-t border-slate-200 px-2.5 py-1.5 dark:border-slate-800">
                        <p className={`font-mono text-[10px] font-bold ${accent.text}`}>
                          P.{page.pageNum}
                        </p>
                        <p className="line-clamp-1 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                          {page.title}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Prev / Next Chapter Footer Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/50">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => {
                setSelectedChapterId(prevChapter.id);
                document
                  .getElementById('physics-active-chapter')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Ch {prevChapter.number}: {prevChapter.shortTitle}
            </button>
          ) : (
            <span />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => {
                setSelectedChapterId(nextChapter.id);
                document
                  .getElementById('physics-active-chapter')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Ch {nextChapter.number}: {nextChapter.shortTitle}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              All 8 chapters covered!
            </span>
          )}
        </div>
      </article>

      {/* Full-Screen Zoomable Image Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Physics class note viewer"
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-bold text-sky-400">
                CH {lightbox.chapter.number} · {lightbox.chapter.title} · PAGE{' '}
                {lightbox.chapter.pages[lightbox.pageIndex].pageNum} /{' '}
                {lightbox.chapter.pages.length}
              </p>
              <p className="truncate text-sm font-semibold text-white">
                {lightbox.chapter.pages[lightbox.pageIndex].title}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Fit
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom
                  </>
                )}
              </button>
              <a
                href={lightbox.chapter.sourcePdf}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 sm:inline-flex"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                PDF
              </a>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close viewer"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image Stage */}
          <div
            className={`relative flex flex-1 items-center justify-center ${
              isZoomed ? 'overflow-auto p-4' : 'overflow-hidden p-3 sm:p-6'
            }`}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <img
              src={lightbox.chapter.pages[lightbox.pageIndex].src}
              alt={lightbox.chapter.pages[lightbox.pageIndex].title}
              onClick={() => setIsZoomed((z) => !z)}
              className={`animate-modal-pop rounded-lg bg-white shadow-2xl transition-all duration-200 ${
                isZoomed
                  ? 'max-w-none w-[160vw] sm:w-[1200px] cursor-zoom-out'
                  : 'max-h-full max-w-full cursor-zoom-in object-contain'
              }`}
            />

            {lightbox.chapter.pages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous page"
                  className="fixed top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/85 text-white shadow-lg ring-1 ring-white/15 hover:bg-slate-800 sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next page"
                  className="fixed top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-900/85 text-white shadow-lg ring-1 ring-white/15 hover:bg-slate-800 sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div
            className="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto border-t border-white/10 px-4 py-2.5 sm:justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.chapter.pages.map((p, idx) => (
              <button
                key={p.src}
                type="button"
                onClick={() => {
                  setIsZoomed(false);
                  setLightbox({ ...lightbox, pageIndex: idx });
                }}
                className={`flex h-12 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded border-2 transition-all ${
                  idx === lightbox.pageIndex
                    ? 'border-sky-400 scale-105'
                    : 'border-white/20 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={p.src}
                  alt={`Page ${p.pageNum}`}
                  className="h-full w-full bg-white object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
