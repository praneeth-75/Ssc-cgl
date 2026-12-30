import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  SearchX,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { NOUN_MCQS, NOUN_RULES } from '../data/grammar/nounsData';
import {
  PHRASAL_VERB_LESSONS,
  PHRASAL_VERB_MCQS,
  ROOT_WORD_FAMILIES,
  ROOT_WORD_MCQS,
} from '../data/grammar/phrasalAndRootsData';
import {
  PRONOUN_CASE_MATRIX,
  PRONOUN_MCQS,
  PRONOUN_RULES,
} from '../data/grammar/pronounsData';
import {
  ADDITION_MCQS,
  ADDITION_RULES,
  QUESTION_TAG_MCQS,
  QUESTION_TAG_RULES,
} from '../data/grammar/questionTagsData';
import { SSC_EXTRA_MCQS, SSC_EXTRA_RULES } from '../data/grammar/sscExtrasData';
import {
  TENSE_MASTER_TABLE,
  TENSE_MCQS,
  TENSE_RULES,
} from '../data/grammar/tensesData';
import type {
  GrammarExample,
  GrammarPracticeMCQ,
  GrammarRuleCard,
  GrammarTopicId,
} from '../data/grammar/types';
import { VERB_FORMS, VERB_MCQS, VERB_RULES } from '../data/grammar/verbsData';

interface GrammarVaultProps {
  searchQuery: string;
  onClearSearch: () => void;
}

const GRAMMAR_STORAGE_KEY = 'ssc-cgl-grammar-mastered-v1';

const ALL_RULES: GrammarRuleCard[] = [
  ...NOUN_RULES,
  ...PRONOUN_RULES,
  ...VERB_RULES,
  ...TENSE_RULES,
  ...QUESTION_TAG_RULES,
  ...ADDITION_RULES,
  ...SSC_EXTRA_RULES,
];

const ALL_MCQS: GrammarPracticeMCQ[] = [
  ...NOUN_MCQS,
  ...PRONOUN_MCQS,
  ...VERB_MCQS,
  ...TENSE_MCQS,
  ...QUESTION_TAG_MCQS,
  ...ADDITION_MCQS,
  ...PHRASAL_VERB_MCQS,
  ...ROOT_WORD_MCQS,
  ...SSC_EXTRA_MCQS,
];

const ALL_TRACKABLE_IDS = [
  ...ALL_RULES.map((r) => r.id),
  ...ROOT_WORD_FAMILIES.map((f) => f.id),
  ...PHRASAL_VERB_LESSONS.map((l) => l.id),
];

export const GRAMMAR_TOTAL_RULES = ALL_RULES.length;
export const GRAMMAR_TOTAL_MCQS = ALL_MCQS.length;

const TOPIC_TABS: { id: GrammarTopicId; label: string; count: number }[] = [
  { id: 'all', label: 'All Topics', count: ALL_TRACKABLE_IDS.length },
  { id: 'nouns', label: 'Nouns', count: NOUN_RULES.length },
  { id: 'pronouns', label: 'Pronouns', count: PRONOUN_RULES.length },
  { id: 'verbs', label: 'Verbs & Modals', count: VERB_RULES.length },
  { id: 'tenses', label: 'Tenses & Conditionals', count: TENSE_RULES.length },
  { id: 'question-tags', label: 'Question Tags', count: QUESTION_TAG_RULES.length },
  { id: 'additions', label: 'Additions to Remarks', count: ADDITION_RULES.length },
  { id: 'phrasal-verbs', label: 'Phrasal Verbs', count: PHRASAL_VERB_LESSONS.length },
  { id: 'root-words', label: 'Root Words', count: ROOT_WORD_FAMILIES.length },
  { id: 'ssc-extras', label: 'SSC Extras', count: SSC_EXTRA_RULES.length },
];

const TOPIC_LABELS: Record<Exclude<GrammarTopicId, 'all'>, string> = {
  nouns: 'Nouns',
  pronouns: 'Pronouns',
  verbs: 'Verbs & Modals',
  tenses: 'Tenses & Conditionals',
  'question-tags': 'Question Tags',
  additions: 'Additions to Remarks',
  'phrasal-verbs': 'Phrasal Verbs',
  'root-words': 'Root Words',
  'ssc-extras': 'SSC Extras',
};

function matchesRuleSearch(rule: GrammarRuleCard, q: string): boolean {
  if (!q) return true;
  const hay = [
    rule.title,
    rule.ruleNumber,
    rule.formula ?? '',
    rule.summary,
    rule.trick ?? '',
    ...(rule.keyWords ?? []),
    ...rule.examples.map(
      (e) =>
        `${e.sentence} ${e.wrongPart ?? ''} ${e.correction ?? ''} ${e.note ?? ''} ${e.examTag ?? ''}`
    ),
    ...(rule.table ? [...rule.table.headers, ...rule.table.rows.flat()] : []),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function ExampleRow({
  example,
  isRevealed,
  onToggle,
}: {
  example: GrammarExample;
  isRevealed: boolean;
  onToggle: () => void;
}) {
  const hasError = Boolean(example.wrongPart && example.correction);
  const open = !hasError || isRevealed;

  return (
    <div
      className={`rounded-lg border px-3.5 py-2.5 text-[13px] transition-colors ${
        hasError
          ? open
            ? 'border-emerald-200/80 bg-emerald-50/45 dark:border-emerald-500/25 dark:bg-emerald-950/20'
            : 'border-slate-200 bg-slate-50/70 hover:border-blue-300 dark:border-slate-700/80 dark:bg-slate-800/40 dark:hover:border-blue-500/40'
          : 'border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/30'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 leading-relaxed text-slate-800 dark:text-slate-100">
          {hasError ? (
            <button
              type="button"
              onClick={onToggle}
              className="w-full cursor-pointer text-left focus-visible:outline-none"
            >
              <span className={open ? 'line-through decoration-rose-500/80 decoration-2 text-slate-500 dark:text-slate-400' : ''}>
                {example.sentence}
              </span>
              {example.examTag && (
                <span className="ml-2 inline-block align-middle font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                  [{example.examTag}]
                </span>
              )}
            </button>
          ) : (
            <p>
              <CheckCircle2
                className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              {example.sentence}
              {example.examTag && (
                <span className="ml-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                  [{example.examTag}]
                </span>
              )}
            </p>
          )}
        </div>
        {hasError && (
          <button
            type="button"
            onClick={onToggle}
            className="mt-0.5 shrink-0 cursor-pointer text-[11px] font-semibold text-blue-700 hover:underline whitespace-nowrap dark:text-blue-400"
          >
            {open ? 'Hide' : 'Reveal fix'}
          </button>
        )}
      </div>

      {hasError && open && (
        <div className="animate-grammar-pop mt-2 border-t border-emerald-200/70 pt-2 text-xs dark:border-emerald-500/20">
          <div className="flex flex-wrap items-center gap-1.5 font-medium">
            <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[11px] text-rose-800 line-through dark:bg-rose-950/60 dark:text-rose-300">
              {example.wrongPart}
            </span>
            <ArrowRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
              {example.correction}
            </span>
          </div>
          {example.note && (
            <p className="mt-1 text-slate-600 dark:text-slate-300">{example.note}</p>
          )}
        </div>
      )}

      {!hasError && example.note && (
        <p className="mt-1 pl-5 text-xs text-slate-500 dark:text-slate-400">{example.note}</p>
      )}
    </div>
  );
}

function RuleCard({
  rule,
  isMastered,
  onToggleMastered,
  revealAll,
  animDelayClass,
}: {
  rule: GrammarRuleCard;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
  revealAll: boolean;
  animDelayClass: string;
}) {
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(new Set());

  const toggleIndex = (idx: number) => {
    setRevealedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <article
      className={`animate-grammar-in ${animDelayClass} flex flex-col rounded-xl border bg-white p-4 sm:p-5 transition-colors dark:bg-slate-900 ${
        isMastered
          ? 'border-emerald-300 dark:border-emerald-600/50'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            <span>{rule.ruleNumber}</span>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <span className="text-slate-500 dark:text-slate-400">{TOPIC_LABELS[rule.topic]}</span>
          </div>
          <h3 className="mt-1 text-base font-bold leading-snug text-slate-900 dark:text-slate-50">
            {rule.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onToggleMastered(rule.id)}
          aria-pressed={isMastered}
          aria-label={isMastered ? `Mark ${rule.title} unmastered` : `Mark ${rule.title} mastered`}
          className={`shrink-0 cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
            isMastered
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600'
          }`}
        >
          {isMastered ? 'Mastered' : 'Mark done'}
        </button>
      </div>

      {rule.formula && (
        <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 font-mono text-xs font-semibold text-blue-900 dark:border-blue-500/20 dark:bg-blue-950/30 dark:text-blue-200">
          {rule.formula}
        </div>
      )}

      <p className="mt-3 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
        {rule.summary}
      </p>

      {rule.keyWords && rule.keyWords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {rule.keyWords.map((word) => (
            <span
              key={word}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {word}
            </span>
          ))}
        </div>
      )}

      {rule.table && (
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                {rule.table.headers.map((h, hIdx) => (
                  <th key={`${h}-${hIdx}`} className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {rule.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 leading-snug ${
                        cIdx === 0
                          ? 'font-semibold text-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-300'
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
      )}

      {rule.examples.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Examples
          </p>
          {rule.examples.map((ex, idx) => (
            <ExampleRow
              key={idx}
              example={ex}
              isRevealed={revealAll || revealedIndices.has(idx)}
              onToggle={() => toggleIndex(idx)}
            />
          ))}
        </div>
      )}

      {rule.trick && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200/80 bg-amber-50/60 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/25 dark:bg-amber-950/25 dark:text-amber-200">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-semibold">Shortcut:</strong> {rule.trick}
          </p>
        </div>
      )}
    </article>
  );
}

function PronounCaseMatrix() {
  return (
    <section className="animate-grammar-in rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
        Pronoun Case Matrix
      </h3>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
        Reference table for Rules 4, 5, 7, 9, and 14 (Subjective vs Objective vs Possessive vs Reflexive)
      </p>
      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[440px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
              {PRONOUN_CASE_MATRIX.headers.map((h) => (
                <th key={h} className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {PRONOUN_CASE_MATRIX.rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`px-3 py-2 font-mono ${
                      ci === 0
                        ? 'font-bold text-blue-700 dark:text-blue-400'
                        : 'text-slate-700 dark:text-slate-200'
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
    </section>
  );
}

function VerbFormsTable({ globalQuery }: { globalQuery: string }) {
  const [group, setGroup] = useState<'all' | 'strong' | 'unchanged' | 'confused'>('confused');
  const [localFilter, setLocalFilter] = useState('');

  const q = (localFilter || globalQuery).trim().toLowerCase();
  const rows = useMemo(
    () =>
      VERB_FORMS.filter((v) => {
        if (group !== 'all' && v.group !== group) return false;
        if (!q) return true;
        return `${v.v1} ${v.v2} ${v.v3} ${v.v4} ${v.meaning ?? ''} ${v.note ?? ''}`
          .toLowerCase()
          .includes(q);
      }),
    [group, q]
  );

  const counts = useMemo(
    () => ({
      all: VERB_FORMS.length,
      confused: VERB_FORMS.filter((v) => v.group === 'confused').length,
      unchanged: VERB_FORMS.filter((v) => v.group === 'unchanged').length,
      strong: VERB_FORMS.filter((v) => v.group === 'strong').length,
    }),
    []
  );

  return (
    <section className="animate-grammar-in rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            V1 – V2 – V3 – V4 Verb Forms Explorer
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Filter high-yield strong verbs, unchanged verbs, and confused verb pairs
          </p>
        </div>
        <input
          type="search"
          value={localFilter}
          onChange={(e) => setLocalFilter(e.target.value)}
          placeholder="Filter verbs (e.g., lie, hang, cast)..."
          aria-label="Filter verb forms table"
          className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:w-56 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
        {(
          [
            { id: 'confused', label: `Confused Pairs (${counts.confused})` },
            { id: 'unchanged', label: `Unchanged V1=V2=V3 (${counts.unchanged})` },
            { id: 'strong', label: `Strong Verbs (${counts.strong})` },
            { id: 'all', label: `All Verbs (${counts.all})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGroup(tab.id)}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              group === tab.id
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-3 max-h-96 overflow-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[500px] border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800">
            <tr>
              <th className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">V1 (Base)</th>
              <th className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">V2 (Past)</th>
              <th className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">V3 (Participle)</th>
              <th className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">V4 (-ing)</th>
              <th className="px-3 py-2 font-bold text-slate-700 dark:text-slate-200">Usage / Trap</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {rows.map((v, idx) => (
              <tr key={`${v.v1}-${v.v2}-${idx}`} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                <td className="px-3 py-2 font-mono font-bold text-blue-700 dark:text-blue-400">{v.v1}</td>
                <td className="px-3 py-2 font-mono text-slate-800 dark:text-slate-100">{v.v2}</td>
                <td className="px-3 py-2 font-mono text-slate-800 dark:text-slate-100">{v.v3}</td>
                <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-300">{v.v4}</td>
                <td className="px-3 py-2 text-slate-500 dark:text-slate-400">
                  {v.meaning ?? v.note ?? '—'}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-slate-500 dark:text-slate-400">
                  No verbs match &ldquo;{q}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TenseInteractiveLab() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [pinniKey, setPinniKey] = useState<'positive' | 'interrogative' | 'negative' | 'negInterrogative'>('positive');
  const active = TENSE_MASTER_TABLE[selectedIdx];

  const timeColor =
    active.time === 'Past'
      ? 'text-amber-700 dark:text-amber-400'
      : active.time === 'Present'
        ? 'text-emerald-700 dark:text-emerald-400'
        : 'text-blue-700 dark:text-blue-400';

  const markerX = active.time === 'Past' ? 75 : active.time === 'Present' ? 200 : 325;

  return (
    <section className="animate-grammar-in rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            Interactive 12-Tense Timeline &amp; PINNI Transformer
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Click any tense to inspect its structure, clue words, timeline position, and all 4 PINNI sentence forms
          </p>
        </div>
        <span className={`font-mono text-xs font-bold ${timeColor}`}>
          {active.index}/12 · {active.name}
        </span>
      </div>

      {/* Tense selector grid */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
        {TENSE_MASTER_TABLE.map((t, idx) => (
          <button
            key={t.index}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-semibold transition-colors ${
              idx === selectedIdx
                ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-200'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <span className="mr-1 font-mono text-[10px] opacity-60">{t.index}.</span>
            {t.name}
          </button>
        ))}
      </div>

      {/* Animated SVG Timeline + Details */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 lg:col-span-2 dark:border-slate-800 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 400 92"
            className="h-auto w-full"
            role="img"
            aria-label={`Timeline showing ${active.name} on the ${active.time} axis`}
          >
            <line x1="25" y1="46" x2="375" y2="46" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="3" strokeLinecap="round" />
            <circle cx="75" cy="46" r="5" className="fill-slate-400 dark:fill-slate-600" />
            <circle cx="200" cy="46" r="5" className="fill-slate-400 dark:fill-slate-600" />
            <circle cx="325" cy="46" r="5" className="fill-slate-400 dark:fill-slate-600" />
            <text x="75" y="72" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold dark:fill-slate-400">PAST</text>
            <text x="200" y="72" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold dark:fill-slate-400">PRESENT</text>
            <text x="325" y="72" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold dark:fill-slate-400">FUTURE</text>
            <g className="transition-transform duration-300 ease-out" style={{ transform: `translateX(${markerX - 200}px)` }}>
              {active.aspect === 'Continuous' || active.aspect === 'Perfect Continuous' ? (
                <rect x="166" y="34" width="68" height="24" rx="12" className="fill-blue-600/20 stroke-blue-600 dark:fill-blue-400/20 dark:stroke-blue-400" strokeWidth="2" />
              ) : null}
              <circle cx="200" cy="46" r="9" className="fill-blue-600 dark:fill-blue-500" />
              <text x="200" y="22" textAnchor="middle" className="fill-blue-700 text-[10px] font-bold dark:fill-blue-300">
                {active.aspect.toUpperCase()}
              </text>
            </g>
          </svg>
          <p className="mt-1 text-center text-xs text-slate-600 dark:text-slate-300">
            {active.timelineNote}
          </p>
        </div>

        <div className="space-y-2.5 lg:col-span-3">
          <div className="rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 font-mono text-xs font-semibold text-blue-900 dark:border-blue-500/25 dark:bg-blue-950/30 dark:text-blue-200">
            {active.structure}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            <strong className="text-slate-800 dark:text-slate-100">Clue words:</strong> {active.clueWords}
          </p>

          {/* PINNI Tabs */}
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                PINNI:
              </span>
              {(
                [
                  { id: 'positive', label: 'Positive (+)' },
                  { id: 'interrogative', label: 'Interrogative (?)' },
                  { id: 'negative', label: 'Negative (−)' },
                  { id: 'negInterrogative', label: 'Neg-Int (−?)' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPinniKey(p.id)}
                  className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    pinniKey === p.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p
              key={`${active.index}-${pinniKey}`}
              className="animate-grammar-pop mt-2.5 text-sm font-semibold text-slate-900 dark:text-slate-50"
            >
              {active.pinni[pinniKey]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdditionsDiagram() {
  const patterns = [
    { arrow: '+ → +', label: 'Agreement (Pos.)', formula: 'SO + HV + S', ex: 'So am I. / So does she.' },
    { arrow: '− → −', label: 'Agreement (Neg.)', formula: 'Neither / Nor + HV + S', ex: 'Neither am I. / Nor does she.' },
    { arrow: '+ → −', label: 'Contrast (Neg.)', formula: "But + S + HV + n't", ex: "But I am not. / But she doesn't." },
    { arrow: '− → +', label: 'Contrast (Pos.)', formula: 'But + S + HV', ex: 'But I am. / But she does.' },
  ];
  return (
    <section className="animate-grammar-in grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {patterns.map((p) => (
        <div
          key={p.arrow}
          className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="font-mono text-base font-extrabold text-blue-700 dark:text-blue-400">
            {p.arrow}
          </div>
          <div className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {p.label}
          </div>
          <div className="mt-2 rounded bg-slate-100 px-2 py-1 font-mono text-[11px] font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
            {p.formula}
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{p.ex}</p>
        </div>
      ))}
    </section>
  );
}

function RootWordsSection({
  searchQuery,
  masteredIds,
  onToggleMastered,
}: {
  searchQuery: string;
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['root-spect', 'root-cred']));
  const q = searchQuery.trim().toLowerCase();

  const toggleFamily = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredFamilies = useMemo(
    () =>
      ROOT_WORD_FAMILIES.map((fam) => ({
        ...fam,
        words: fam.words.filter(
          (w) =>
            !q ||
            `${fam.root} ${fam.meaning} ${w.word} ${w.meaning} ${w.synonyms ?? ''} ${w.antonyms ?? ''}`
              .toLowerCase()
              .includes(q)
        ),
      })).filter((fam) => fam.words.length > 0),
    [q]
  );

  if (filteredFamilies.length === 0) return null;

  return (
    <div className="space-y-3">
      {filteredFamilies.map((fam) => {
        const isOpen = Boolean(q) || expanded.has(fam.id);
        const isMastered = masteredIds.has(fam.id);
        return (
          <article
            key={fam.id}
            className={`animate-grammar-in rounded-xl border bg-white transition-colors dark:bg-slate-900 ${
              isMastered
                ? 'border-emerald-300 dark:border-emerald-600/50'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 p-4">
              <button
                type="button"
                onClick={() => toggleFamily(fam.id)}
                className="flex flex-1 cursor-pointer items-center gap-3 text-left"
              >
                <span className="font-mono text-base font-extrabold tracking-wide text-blue-700 dark:text-blue-400">
                  {fam.root}
                </span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  = {fam.meaning}
                </span>
                <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                  ({fam.words.length} words)
                </span>
                {isOpen ? (
                  <ChevronUp className="ml-auto h-4 w-4 text-slate-400" aria-hidden="true" />
                ) : (
                  <ChevronDown className="ml-auto h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onToggleMastered(fam.id)}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  isMastered
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {isMastered ? 'Mastered' : 'Mark done'}
              </button>
            </div>

            {isOpen && (
              <div className="animate-grammar-pop grid grid-cols-1 gap-2 border-t border-slate-100 p-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
                {fam.words.map((w) => (
                  <div
                    key={w.word}
                    className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-50">{w.word}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {w.meaning}
                    </p>
                    {w.synonyms && (
                      <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                        <strong>Syn:</strong> {w.synonyms}
                      </p>
                    )}
                    {w.antonyms && (
                      <p className="mt-0.5 text-[11px] text-rose-700 dark:text-rose-400">
                        <strong>Ant:</strong> {w.antonyms}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function PhrasalVerbLessonsSection({
  searchQuery,
  masteredIds,
  onToggleMastered,
}: {
  searchQuery: string;
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['pv-look', 'pv-call']));
  const q = searchQuery.trim().toLowerCase();

  const filteredLessons = useMemo(
    () =>
      PHRASAL_VERB_LESSONS.map((lesson) => ({
        ...lesson,
        items: lesson.items.filter(
          (i) =>
            !q ||
            `${lesson.baseVerb} ${i.phrase} ${i.meaning} ${i.example}`
              .toLowerCase()
              .includes(q)
        ),
      })).filter((lesson) => lesson.items.length > 0),
    [q]
  );

  if (filteredLessons.length === 0) return null;

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {!q && (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setExpanded(new Set(PHRASAL_VERB_LESSONS.map((l) => l.id)))}
            className="cursor-pointer text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            Expand all 20
          </button>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <button
            type="button"
            onClick={() => setExpanded(new Set())}
            className="cursor-pointer text-xs font-semibold text-slate-500 hover:underline dark:text-slate-400"
          >
            Collapse all
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {filteredLessons.map((lesson, idx) => {
          const isOpen = Boolean(q) || expanded.has(lesson.id);
          const isMastered = masteredIds.has(lesson.id);
          return (
            <article
              key={lesson.id}
              className={`animate-grammar-in rounded-xl border bg-white transition-colors dark:bg-slate-900 ${
                isMastered
                  ? 'border-emerald-300 dark:border-emerald-600/50'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggle(lesson.id)}
                  className="flex flex-1 cursor-pointer items-center gap-2.5 text-left"
                >
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    {idx + 1}.
                  </span>
                  <span className="text-sm font-extrabold tracking-wide text-slate-900 dark:text-slate-50">
                    {lesson.baseVerb}
                  </span>
                  <span className="font-mono text-xs text-blue-700 dark:text-blue-400">
                    ({lesson.items.length})
                  </span>
                  {isOpen ? (
                    <ChevronUp className="ml-auto h-4 w-4 text-slate-400" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="ml-auto h-4 w-4 text-slate-400" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleMastered(lesson.id)}
                  className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                    isMastered
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {isMastered ? 'Done' : 'Mark'}
                </button>
              </div>
              {isOpen && (
                <div className="animate-grammar-pop divide-y divide-slate-100 border-t border-slate-100 px-4 py-1 dark:divide-slate-800/80 dark:border-slate-800">
                  {lesson.items.map((item) => (
                    <div key={item.phrase} className="py-2.5">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-[13px] font-bold text-blue-800 dark:text-blue-300">
                          {item.phrase}
                        </span>
                        <span className="text-xs text-slate-700 dark:text-slate-200">
                          — {item.meaning}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs italic text-slate-500 dark:text-slate-400">
                        &ldquo;{item.example}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function TopicPracticeRunner({
  topic,
  mcqs,
}: {
  topic: GrammarTopicId;
  mcqs: GrammarPracticeMCQ[];
}) {
  const [shuffled, setShuffled] = useState<GrammarPracticeMCQ[]>(mcqs);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setShuffled(mcqs);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setAnsweredCount(0);
    setFinished(false);
  }, [topic, mcqs]);

  if (shuffled.length === 0) return null;

  const q = shuffled[currentIdx];

  const handleSelect = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    setAnsweredCount((c) => c + 1);
    if (optIdx === q.answerIndex) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= shuffled.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const handleRestart = (doShuffle: boolean) => {
    const nextList = doShuffle
      ? [...mcqs].sort(() => Math.random() - 0.5)
      : [...mcqs];
    setShuffled(nextList);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setAnsweredCount(0);
    setFinished(false);
  };

  return (
    <section className="animate-grammar-in rounded-xl border border-blue-200/80 bg-white p-4 sm:p-5 dark:border-blue-500/30 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
            {topic === 'all' ? 'All-Topics Grammar Quiz' : `${TOPIC_LABELS[topic]} Practice Quiz`}
          </h3>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <span className="text-slate-600 dark:text-slate-300">
            Score: <strong className="text-emerald-700 dark:text-emerald-400">{score}/{answeredCount}</strong>
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            Streak: <strong>{streak}</strong>
          </span>
          <button
            type="button"
            onClick={() => handleRestart(true)}
            className="inline-flex cursor-pointer items-center gap-1 font-sans text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            <Shuffle className="h-3 w-3" aria-hidden="true" />
            Shuffle
          </button>
        </div>
      </div>

      {finished ? (
        <div className="animate-grammar-pop py-6 text-center">
          <Trophy className="mx-auto h-9 w-9 text-amber-500" aria-hidden="true" />
          <p className="mt-2 text-lg font-extrabold text-slate-900 dark:text-slate-50">
            {score} / {shuffled.length} Correct
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {score === shuffled.length
              ? 'Perfect score on this grammar set!'
              : 'Review the explanations above and try another shuffled round.'}
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => handleRestart(false)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Retry in Order
            </button>
            <button
              type="button"
              onClick={() => handleRestart(true)}
              className="cursor-pointer rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600"
            >
              Shuffle &amp; Practice Again
            </button>
          </div>
        </div>
      ) : (
        <div key={q.id} className="animate-grammar-pop mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            <span>
              Question {currentIdx + 1} of {shuffled.length}
            </span>
            {q.examTag && (
              <span className="font-mono text-amber-700 dark:text-amber-400">[{q.examTag}]</span>
            )}
          </div>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
            {q.question}
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {q.options.map((opt, idx) => {
              const isChosen = selectedOpt === idx;
              const isCorrect = idx === q.answerIndex;
              let btnStyle =
                'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-blue-500';
              if (selectedOpt !== null) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200';
                } else if (isChosen) {
                  btnStyle =
                    'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-200';
                } else {
                  btnStyle =
                    'border-slate-200 bg-slate-50/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={selectedOpt !== null}
                  onClick={() => handleSelect(idx)}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors disabled:cursor-default ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {selectedOpt !== null && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  )}
                  {selectedOpt !== null && isChosen && !isCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="animate-grammar-pop mt-3 flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                <strong className="font-semibold text-slate-900 dark:text-white">Explanation:</strong>{' '}
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 cursor-pointer rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap dark:bg-blue-600"
              >
                {currentIdx + 1 >= shuffled.length ? 'Finish Quiz' : 'Next Question →'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

const DELAY_CLASSES = [
  '',
  'delay-[40ms]',
  'delay-[80ms]',
  'delay-[120ms]',
];

export function GrammarVault({ searchQuery, onClearSearch }: GrammarVaultProps) {
  const { user, isAdmin } = useAuth();
  const storageKey = user?.uid ? `${GRAMMAR_STORAGE_KEY}-${user.uid}` : GRAMMAR_STORAGE_KEY;
  const [activeTopic, setActiveTopic] = useState<GrammarTopicId>('all');
  const [revealAll, setRevealAll] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw =
        localStorage.getItem(storageKey) ??
        (isAdmin ? localStorage.getItem(GRAMMAR_STORAGE_KEY) : null);
      if (!raw) return new Set();
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = new Set(ALL_TRACKABLE_IDS);
        return new Set(
          parsed.filter((id): id is string => typeof id === 'string' && valid.has(id))
        );
      }
    } catch {
      // Ignore corrupt storage
    }
    return new Set();
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(Array.from(masteredIds)));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredIds, storageKey]);

  const handleToggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleRules = useMemo(
    () =>
      ALL_RULES.filter((r) => {
        if (activeTopic !== 'all' && r.topic !== activeTopic) return false;
        return matchesRuleSearch(r, normalizedQuery);
      }),
    [activeTopic, normalizedQuery]
  );

  const activeMcqs = useMemo(
    () =>
      activeTopic === 'all'
        ? ALL_MCQS
        : ALL_MCQS.filter((m) => m.topic === activeTopic),
    [activeTopic]
  );

  const showPronounMatrix = activeTopic === 'pronouns';
  const showVerbTable = activeTopic === 'verbs';
  const showTenseLab = activeTopic === 'tenses';
  const showAdditionsDiagram = activeTopic === 'additions';
  const showRoots = activeTopic === 'all' || activeTopic === 'root-words';
  const showPhrasalLessons = activeTopic === 'all' || activeTopic === 'phrasal-verbs';

  const hasMatchingRoots =
    showRoots &&
    ROOT_WORD_FAMILIES.some(
      (f) =>
        !normalizedQuery ||
        f.words.some((w) =>
          `${f.root} ${f.meaning} ${w.word} ${w.meaning} ${w.synonyms ?? ''} ${w.antonyms ?? ''}`
            .toLowerCase()
            .includes(normalizedQuery)
        )
    );

  const hasMatchingPhrasal =
    showPhrasalLessons &&
    PHRASAL_VERB_LESSONS.some(
      (l) =>
        !normalizedQuery ||
        l.items.some((i) =>
          `${l.baseVerb} ${i.phrase} ${i.meaning} ${i.example}`
            .toLowerCase()
            .includes(normalizedQuery)
        )
    );

  const hasAnyContent =
    visibleRules.length > 0 ||
    hasMatchingRoots ||
    hasMatchingPhrasal ||
    (showPronounMatrix && !normalizedQuery) ||
    (showVerbTable && !normalizedQuery) ||
    (showTenseLab && !normalizedQuery) ||
    (showAdditionsDiagram && !normalizedQuery);

  const masteredPct =
    ALL_TRACKABLE_IDS.length > 0
      ? Math.round((masteredIds.size / ALL_TRACKABLE_IDS.length) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Header + Mastery + Reveal Toggle */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
              English Grammar Vault
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
              {GRAMMAR_TOTAL_RULES} exam rules · 20 phrasal verb families · 4 root word families · {GRAMMAR_TOTAL_MCQS} PYQ practice MCQs
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setRevealAll((r) => !r)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {revealAll ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Hide corrections
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Reveal all corrections
                </>
              )}
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs dark:border-rose-500/40 dark:bg-rose-950/40">
                <span className="font-medium text-rose-800 dark:text-rose-200">Reset grammar?</span>
                <button
                  type="button"
                  onClick={() => {
                    setMasteredIds(new Set());
                    setConfirmReset(false);
                  }}
                  className="cursor-pointer font-bold text-rose-700 hover:underline dark:text-rose-300"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer font-semibold text-slate-500 hover:underline dark:text-slate-400"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Grammar Progress Bar */}
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              Grammar Mastery
            </span>
            <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
              {masteredIds.size} / {ALL_TRACKABLE_IDS.length} ({masteredPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
              style={{ width: `${masteredPct}%` }}
            />
          </div>
        </div>

        {/* Topic Navigation Tabs */}
        <div
          className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 pt-3.5 dark:border-slate-800/80"
          role="tablist"
          aria-label="Grammar topic filter"
        >
          {TOPIC_TABS.map((tab) => {
            const active = activeTopic === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTopic(tab.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                    active ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Topic-Specific Interactive Visuals */}
      {showPronounMatrix && <PronounCaseMatrix />}
      {showTenseLab && <TenseInteractiveLab />}
      {showAdditionsDiagram && <AdditionsDiagram />}
      {showVerbTable && <VerbFormsTable globalQuery={searchQuery} />}

      {/* Empty Search State */}
      {!hasAnyContent && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900">
          <SearchX className="mb-3 h-9 w-9 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            No grammar items matched &ldquo;{searchQuery.trim()}&rdquo;
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try switching to All Topics or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              onClearSearch();
              setActiveTopic('all');
            }}
            className="mt-4 cursor-pointer rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600"
          >
            Reset Grammar Filters
          </button>
        </div>
      )}

      {/* Rule Cards Grid */}
      {visibleRules.length > 0 && (
        <section className="space-y-3">
          {activeTopic === 'all' && (
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Grammar Rules ({visibleRules.length})
            </h3>
          )}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {visibleRules.map((rule, idx) => (
              <RuleCard
                key={rule.id}
                rule={rule}
                isMastered={masteredIds.has(rule.id)}
                onToggleMastered={handleToggleMastered}
                revealAll={revealAll}
                animDelayClass={DELAY_CLASSES[idx % DELAY_CLASSES.length]}
              />
            ))}
          </div>
        </section>
      )}

      {/* Phrasal Verbs Lessons */}
      {hasMatchingPhrasal && (
        <section className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Phrasal Verb Lessons (20 Base Verbs)
          </h3>
          <PhrasalVerbLessonsSection
            searchQuery={searchQuery}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
          />
        </section>
      )}

      {/* Root Words Families */}
      {hasMatchingRoots && (
        <section className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Root Word Families (SPECT · CRED · CIDE · CIRC/CIRCUM)
          </h3>
          <RootWordsSection
            searchQuery={searchQuery}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
          />
        </section>
      )}

      {/* Topic Practice Quiz */}
      {!normalizedQuery && activeMcqs.length > 0 && (
        <TopicPracticeRunner topic={activeTopic} mcqs={activeMcqs} />
      )}
    </div>
  );
}
