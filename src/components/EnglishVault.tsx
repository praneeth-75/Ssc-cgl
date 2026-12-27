import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  GitBranch,
  Layers,
  LayoutGrid,
  Lightbulb,
  List,
  MessageSquareQuote,
  RotateCcw,
  RotateCw,
  SearchX,
  SpellCheck2,
  Type,
} from 'lucide-react';
import homonymsArt from '../assets/images/english_homonyms_art_1798307019743.jpg';
import idiomsArt from '../assets/images/english_idioms_art_1798307019365.jpg';
import owsArt from '../assets/images/english_ows_art_1798307018002.jpg';
import phrasalVerbsArt from '../assets/images/english_phrasal_verbs_art_1798307018477.jpg';
import prepositionsArt from '../assets/images/english_prepositions_art_1798307020278.jpg';
import {
  FIXED_PREP_GROUP_TIPS,
  FIXED_PREPOSITIONS_DATA,
} from '../data/english/fixedPrepositionsData';
import { HOMONYMS_DATA } from '../data/english/homonymsData';
import { IDIOMS_DATA } from '../data/english/idiomsData';
import { OWS_DATA } from '../data/english/owsData';
import { PHRASAL_VERBS_DATA } from '../data/english/phrasalVerbsData';
import { SPELLINGS_DATA } from '../data/english/spellingsData';
import {
  ANTONYMS_DATA,
  SYNONYMS_DATA,
} from '../data/english/synonymsAntonymsData';
import {
  EnglishVaultSection,
  FixedPrepGroup,
  OwsEntry,
} from '../data/english/types';
import {
  CONFUSED_WORDS_DATA,
  TOTAL_WOC_SETS,
} from '../data/english/confusedWordsData';
import {
  ROOT_WORDS_DATA,
  TOTAL_ROOT_DERIVATIVES,
  TOTAL_ROOT_FAMILIES,
} from '../data/english/rootWordsData';

export type VaultContentSection = Exclude<
  EnglishVaultSection,
  'grammar' | 'reading' | 'root-words' | 'confused-words'
>;

export const ENGLISH_VAULT_COUNTS = {
  ows: OWS_DATA.length,
  idioms: IDIOMS_DATA.length,
  'phrasal-verbs': PHRASAL_VERBS_DATA.length,
  'fixed-prepositions': FIXED_PREPOSITIONS_DATA.length,
  synonyms: SYNONYMS_DATA.length,
  antonyms: ANTONYMS_DATA.length,
  spellings: SPELLINGS_DATA.length,
  homonyms: HOMONYMS_DATA.length,
  total:
    OWS_DATA.length +
    IDIOMS_DATA.length +
    PHRASAL_VERBS_DATA.length +
    FIXED_PREPOSITIONS_DATA.length +
    SYNONYMS_DATA.length +
    ANTONYMS_DATA.length +
    SPELLINGS_DATA.length +
    HOMONYMS_DATA.length,
} as const;

const VAULT_MASTERED_KEY = 'ssc-cgl-english-vocab-mastered-v1';

const ALL_VAULT_IDS = [
  ...OWS_DATA.map((x) => x.id),
  ...IDIOMS_DATA.map((x) => x.id),
  ...PHRASAL_VERBS_DATA.map((x) => x.id),
  ...FIXED_PREPOSITIONS_DATA.map((x) => x.id),
  ...SYNONYMS_DATA.map((x) => x.id),
  ...ANTONYMS_DATA.map((x) => x.id),
  ...SPELLINGS_DATA.map((x) => x.id),
  ...HOMONYMS_DATA.map((x) => x.id),
];

const ALL_VAULT_ID_SET = new Set(ALL_VAULT_IDS);

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const OWS_CATEGORIES: ('All' | OwsEntry['category'])[] = [
  'All',
  'People & Traits',
  'Phobia & Mania',
  'Study & Science',
  'Killing (-cide)',
  'Places & Groups',
  'Speech & Writing',
  'Law & Governance',
  'Actions & States',
  'Nature & Objects',
];

const FIXED_PREP_GROUPS: ('All' | FixedPrepGroup)[] = [
  'All',
  'WITH',
  'FROM',
  'TO',
  'OF',
  'AT',
];

const BASE_VERBS_LIST = [
  'All',
  'Break',
  'Bring',
  'Call',
  'Carry',
  'Come',
  'Cut',
  'Deal',
  'Fall',
  'Get',
  'Give',
  'Go',
  'Hold',
  'Keep',
  'Lay',
  'Live',
  'Look',
  'Make',
  'Pull',
  'Put',
  'Run',
  'Set',
  'Stand',
  'Take',
  'Turn',
];

const ROOT_WORDS_REF = [
  ['BEN / BON', 'Good / Well', 'Benevolent, Benign, Bonus'],
  ['MAL', 'Bad / Evil', 'Malevolent, Malice, Malign'],
  ['PHILE / PHOBIA', 'Love / Fear', 'Bibliophile, Xenophobia, Claustrophobia'],
  ['CIDE', 'Killing', 'Regicide, Genocide, Fratricide, Filicide'],
  ['OMNI', 'All', 'Omniscient, Omnipotent, Omnipresent'],
  ['LOGY / GRAPHY', 'Study / Writing', 'Entomology, Palaeography, Lexicography'],
  ['POLY / MONO', 'Many / One', 'Polyandry, Polyglot, Monogamy'],
  ['A- / AN-', 'Without / Not', 'Atheist, Agnostic, Amnesia, Aphasia'],
  ['AMBI / EQU', 'Both / Equal', 'Ambivert, Equivocal, Egalitarian'],
  ['CHRON / SOMN', 'Time / Sleep', 'Chronology, Somnambulist, Soporific'],
];

interface SectionMeta {
  id: EnglishVaultSection;
  title: string;
  subtitle: string;
  countLabel: string;
  art?: string;
  artAlt?: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  icon: typeof BookOpen;
  ids: string[];
}

const SECTION_META: Record<EnglishVaultSection, SectionMeta> = {
  overview: {
    id: 'overview',
    title: 'English Vault Overview',
    subtitle: 'Complete deduplicated SSC CGL vocabulary, grammar & reading library',
    countLabel: `${ENGLISH_VAULT_COUNTS.total} entries`,
    accentText: 'text-blue-700 dark:text-blue-400',
    accentBg: 'bg-blue-50 dark:bg-blue-950/40',
    accentBorder: 'border-blue-200 dark:border-blue-800/60',
    icon: BookOpen,
    ids: ALL_VAULT_IDS,
  },
  ows: {
    id: 'ows',
    title: 'One-Word Substitutions (OWS)',
    subtitle: 'Deduplicated union of Top 550, Top 500 & CGL 2024 Tier-1 OWS with Hindi meanings, examples & root tricks',
    countLabel: `${OWS_DATA.length} unique`,
    art: owsArt,
    artAlt: 'Editorial illustration symbolizing diverse concepts condensed into a single word',
    accentText: 'text-indigo-700 dark:text-indigo-400',
    accentBg: 'bg-indigo-50/70 dark:bg-indigo-950/35',
    accentBorder: 'border-indigo-200 dark:border-indigo-800/60',
    icon: Layers,
    ids: OWS_DATA.map((x) => x.id),
  },
  idioms: {
    id: 'idioms',
    title: 'Idioms & Phrases',
    subtitle: 'Merged Top 450, Top 400 & CGL 2024 Tier-1 idioms with high-frequency flags, Hindi meanings & memory hooks',
    countLabel: `${IDIOMS_DATA.length} unique`,
    art: idiomsArt,
    artAlt: 'Editorial illustration representing figurative idioms and expressions',
    accentText: 'text-amber-700 dark:text-amber-400',
    accentBg: 'bg-amber-50/70 dark:bg-amber-950/35',
    accentBorder: 'border-amber-200 dark:border-amber-800/60',
    icon: MessageSquareQuote,
    ids: IDIOMS_DATA.map((x) => x.id),
  },
  'phrasal-verbs': {
    id: 'phrasal-verbs',
    title: 'Phrasal Verbs',
    subtitle: 'Most repeated SSC verb + preposition pairs with clear examples, Hindi meanings & particle logic',
    countLabel: `${PHRASAL_VERBS_DATA.length} unique`,
    art: phrasalVerbsArt,
    artAlt: 'Editorial illustration depicting motion and directional verbs',
    accentText: 'text-teal-700 dark:text-teal-400',
    accentBg: 'bg-teal-50/70 dark:bg-teal-950/35',
    accentBorder: 'border-teal-200 dark:border-teal-800/60',
    icon: Compass,
    ids: PHRASAL_VERBS_DATA.map((x) => x.id),
  },
  'fixed-prepositions': {
    id: 'fixed-prepositions',
    title: 'Fixed Prepositions',
    subtitle: 'Structured by core preposition families (WITH, FROM, TO, OF, AT) with visual logic & exam traps',
    countLabel: `${FIXED_PREPOSITIONS_DATA.length} unique`,
    art: prepositionsArt,
    artAlt: 'Editorial illustration illustrating spatial and logical preposition links',
    accentText: 'text-sky-700 dark:text-sky-400',
    accentBg: 'bg-sky-50/70 dark:bg-sky-950/35',
    accentBorder: 'border-sky-200 dark:border-sky-800/60',
    icon: Compass,
    ids: FIXED_PREPOSITIONS_DATA.map((x) => x.id),
  },
  synonyms: {
    id: 'synonyms',
    title: 'Synonyms (CGL Tier-1)',
    subtitle: 'High-yield SSC CGL 2024 Tier-1 synonyms with part of speech, Hindi meaning, examples & recall cues',
    countLabel: `${SYNONYMS_DATA.length} unique`,
    accentText: 'text-emerald-700 dark:text-emerald-400',
    accentBg: 'bg-emerald-50/70 dark:bg-emerald-950/35',
    accentBorder: 'border-emerald-200 dark:border-emerald-800/60',
    icon: ArrowLeftRight,
    ids: SYNONYMS_DATA.map((x) => x.id),
  },
  antonyms: {
    id: 'antonyms',
    title: 'Antonyms (CGL Tier-1)',
    subtitle: 'Frequently tested opposite word pairs with Hindi glosses, usage sentences & contrast mnemonics',
    countLabel: `${ANTONYMS_DATA.length} unique`,
    accentText: 'text-rose-700 dark:text-rose-400',
    accentBg: 'bg-rose-50/70 dark:bg-rose-950/35',
    accentBorder: 'border-rose-200 dark:border-rose-800/60',
    icon: ArrowLeftRight,
    ids: ANTONYMS_DATA.map((x) => x.id),
  },
  spellings: {
    id: 'spellings',
    title: 'Spellings & Traps',
    subtitle: 'Deduplicated Top 400 spellings + CGL Tier-1 error pairs highlighting common letter traps',
    countLabel: `${SPELLINGS_DATA.length} unique`,
    art: homonymsArt,
    artAlt: 'Editorial illustration of typography and spelling precision',
    accentText: 'text-violet-700 dark:text-violet-400',
    accentBg: 'bg-violet-50/70 dark:bg-violet-950/35',
    accentBorder: 'border-violet-200 dark:border-violet-800/60',
    icon: SpellCheck2,
    ids: SPELLINGS_DATA.map((x) => x.id),
  },
  homonyms: {
    id: 'homonyms',
    title: 'Homonyms & Homophones',
    subtitle: 'Confusing same-spelling & same-sound pairs merged from exam MCQs with dual meanings & examples',
    countLabel: `${HOMONYMS_DATA.length} unique`,
    art: homonymsArt,
    artAlt: 'Editorial illustration of paired words with distinct meanings',
    accentText: 'text-fuchsia-700 dark:text-fuchsia-400',
    accentBg: 'bg-fuchsia-50/70 dark:bg-fuchsia-950/35',
    accentBorder: 'border-fuchsia-200 dark:border-fuchsia-800/60',
    icon: Type,
    ids: HOMONYMS_DATA.map((x) => x.id),
  },
  'root-words': {
    id: 'root-words',
    title: 'Root Words (Classes 1–7)',
    subtitle: `${TOTAL_ROOT_FAMILIES} root families & ${TOTAL_ROOT_DERIVATIVES} exam derivatives separated by class with prefixes, synonyms, antonyms & handout MCQs`,
    countLabel: `${TOTAL_ROOT_FAMILIES} families`,
    accentText: 'text-cyan-700 dark:text-cyan-400',
    accentBg: 'bg-cyan-50/70 dark:bg-cyan-950/35',
    accentBorder: 'border-cyan-200 dark:border-cyan-800/60',
    icon: GitBranch,
    ids: [],
  },
  'confused-words': {
    id: 'confused-words',
    title: 'Words Often Confused',
    subtitle: `${TOTAL_WOC_SETS} paired & triplet word sets across Sessions 1–3 with examples, synonyms, antonyms, mnemonics & handout quiz`,
    countLabel: `${TOTAL_WOC_SETS} sets`,
    accentText: 'text-orange-700 dark:text-orange-400',
    accentBg: 'bg-orange-50/70 dark:bg-orange-950/35',
    accentBorder: 'border-orange-200 dark:border-orange-800/60',
    icon: ArrowLeftRight,
    ids: [],
  },
  grammar: {
    id: 'grammar',
    title: 'Grammar Rules',
    subtitle: 'Subject–Verb agreement, tenses, conditionals, voice, narration, pronouns & articles',
    countLabel: '5 rule decks',
    accentText: 'text-blue-700 dark:text-blue-400',
    accentBg: 'bg-blue-50/70 dark:bg-blue-950/35',
    accentBorder: 'border-blue-200 dark:border-blue-800/60',
    icon: BookOpen,
    ids: [],
  },
  reading: {
    id: 'reading',
    title: 'Reading & Tricks',
    subtitle: 'Para-jumbles (PQRS), cloze test logic & fast option elimination strategy',
    countLabel: '1 guide deck',
    accentText: 'text-slate-700 dark:text-slate-300',
    accentBg: 'bg-slate-100/80 dark:bg-slate-800/60',
    accentBorder: 'border-slate-200 dark:border-slate-700',
    icon: FileText,
    ids: [],
  },
};

interface DisplayItem {
  id: string;
  primary: string;
  secondary?: string;
  hindi?: string;
  meta: string;
  meaning: string;
  example: string;
  exampleB?: string;
  meaningB?: string;
  trick: string;
  wrong?: string;
  badgeText?: string;
  searchText: string;
}

function ArtworkImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 ${className ?? ''}`}
        aria-hidden="true"
      >
        <BookOpen className="h-8 w-8" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}

function PrepositionLogicMap({
  activeGroup,
  onSelectGroup,
}: {
  activeGroup: 'All' | FixedPrepGroup;
  onSelectGroup: (g: 'All' | FixedPrepGroup) => void;
}) {
  const nodes: {
    group: FixedPrepGroup;
    count: number;
    short: string;
    x: number;
    y: number;
    color: string;
  }[] = [
    { group: 'WITH', count: 17, short: 'Filled / Gifted', x: 100, y: 74, color: '#0f766e' },
    { group: 'FROM', count: 18, short: 'Stop / Free / Ban', x: 255, y: 74, color: '#b45309' },
    { group: 'TO', count: 70, short: 'Aim / Adapt / Fit', x: 410, y: 74, color: '#1d4ed8' },
    { group: 'OF', count: 27, short: 'Aware / Lack / Deprive', x: 565, y: 74, color: '#6d28d9' },
    { group: 'AT', count: 30, short: 'Look / Laugh / Shock', x: 720, y: 74, color: '#be123c' },
  ];

  return (
    <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Visual Preposition Logic Map
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click any family below to filter entries and see its core rule
          </p>
        </div>
        {activeGroup !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectGroup('All')}
            className="cursor-pointer rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Show all 5 families
          </button>
        )}
      </div>

      <div className="overflow-x-auto no-scrollbar">
        <svg
          viewBox="0 0 820 148"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Interactive diagram of five fixed preposition families: WITH, FROM, TO, OF, AT"
        >
          {/* Central horizontal guide line */}
          <line
            x1="100"
            y1="74"
            x2="720"
            y2="74"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {nodes.map((node) => {
            const isActive = activeGroup === node.group;
            return (
              <g
                key={node.group}
                role="button"
                tabIndex={0}
                onClick={() => onSelectGroup(isActive ? 'All' : node.group)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectGroup(isActive ? 'All' : node.group);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {/* Miniature visual glyph above circle */}
                {node.group === 'WITH' && (
                  <g transform={`translate(${node.x - 16}, 10)`}>
                    <circle cx="11" cy="12" r="7" fill="none" stroke={node.color} strokeWidth="1.8" />
                    <circle cx="21" cy="12" r="7" fill={node.color} fillOpacity="0.22" stroke={node.color} strokeWidth="1.8" />
                  </g>
                )}
                {node.group === 'FROM' && (
                  <g transform={`translate(${node.x - 18}, 10)`}>
                    <circle cx="8" cy="12" r="5" fill={node.color} fillOpacity="0.28" stroke={node.color} strokeWidth="1.8" />
                    <line x1="15" y1="12" x2="31" y2="12" stroke={node.color} strokeWidth="2" />
                    <polyline points="26,7 31,12 26,17" fill="none" stroke={node.color} strokeWidth="2" />
                  </g>
                )}
                {node.group === 'TO' && (
                  <g transform={`translate(${node.x - 18}, 10)`}>
                    <line x1="5" y1="12" x2="22" y2="12" stroke={node.color} strokeWidth="2" />
                    <polyline points="17,7 22,12 17,17" fill="none" stroke={node.color} strokeWidth="2" />
                    <circle cx="28" cy="12" r="5" fill={node.color} fillOpacity="0.28" stroke={node.color} strokeWidth="1.8" />
                  </g>
                )}
                {node.group === 'OF' && (
                  <g transform={`translate(${node.x - 16}, 10)`}>
                    <rect x="4" y="4" width="24" height="16" rx="4" fill="none" stroke={node.color} strokeWidth="1.8" />
                    <circle cx="16" cy="12" r="4" fill={node.color} fillOpacity="0.45" />
                  </g>
                )}
                {node.group === 'AT' && (
                  <g transform={`translate(${node.x - 14}, 10)`}>
                    <circle cx="14" cy="12" r="9" fill="none" stroke={node.color} strokeWidth="1.6" />
                    <circle cx="14" cy="12" r="3" fill={node.color} />
                  </g>
                )}

                {/* Node card */}
                <rect
                  x={node.x - 62}
                  y={42}
                  width={124}
                  height={66}
                  rx={12}
                  fill={isActive ? node.color : undefined}
                  className={
                    isActive
                      ? 'transition-colors'
                      : 'fill-slate-50 stroke-slate-200 transition-colors hover:stroke-slate-400 dark:fill-slate-800/80 dark:stroke-slate-700'
                  }
                  strokeWidth={isActive ? 2 : 1.25}
                />
                <text
                  x={node.x}
                  y={69}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill={isActive ? '#ffffff' : node.color}
                >
                  {node.group}
                </text>
                <text
                  x={node.x}
                  y={88}
                  textAnchor="middle"
                  fontSize="11"
                  fill={isActive ? '#f8fafc' : undefined}
                  className={isActive ? '' : 'fill-slate-600 dark:fill-slate-300'}
                >
                  {node.short}
                </text>
                <text
                  x={node.x}
                  y={130}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  className="fill-slate-500 dark:fill-slate-400"
                >
                  {node.count} entries
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeGroup !== 'All' && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-blue-200/80 bg-blue-50/70 px-3 py-2 text-xs text-blue-900 dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-blue-200">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
          <span>
            <strong className="font-semibold">{activeGroup} Rule:</strong>{' '}
            {FIXED_PREP_GROUP_TIPS[activeGroup]}
          </span>
        </div>
      )}
    </div>
  );
}

interface VocabFlipCardProps {
  item: DisplayItem;
  isMastered: boolean;
  onToggleMastered: (id: string) => void;
}

function VocabFlipCard({
  item,
  isMastered,
  onToggleMastered,
}: VocabFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article className="flip-perspective print-card h-full min-h-[212px]">
      <div
        className={`flip-inner relative h-full w-full ${flipped ? 'is-flipped' : ''}`}
      >
        {/* FRONT FACE */}
        <div
          className={`flip-face flex h-full min-h-[212px] flex-col justify-between rounded-xl border bg-white p-4 transition-colors dark:bg-slate-900 ${
            isMastered
              ? 'border-emerald-300 bg-emerald-50/25 dark:border-emerald-700/70 dark:bg-emerald-950/15'
              : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {item.meta}
            </span>
            <button
              type="button"
              onClick={() => onToggleMastered(item.id)}
              aria-label={isMastered ? `Unmark ${item.primary}` : `Mark ${item.primary} as mastered`}
              className={`no-print flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                isMastered
                  ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                  : 'border-slate-200 bg-slate-50 text-transparent hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-emerald-500'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFlipped(true)}
            className="my-2 flex flex-1 cursor-pointer flex-col items-start justify-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
          >
            <h3 className="text-base font-bold leading-snug tracking-tight text-slate-900 dark:text-slate-50">
              {item.primary}
            </h3>

            {item.wrong && (
              <p className="mt-1.5 font-mono text-xs text-rose-700 line-through decoration-rose-400/80 dark:text-rose-400">
                {item.wrong}
              </p>
            )}

            {item.secondary && (
              <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
                {item.secondary}
              </p>
            )}

            {item.hindi && (
              <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                {item.hindi}
              </p>
            )}

            {item.badgeText && (
              <span className="mt-2 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                {item.badgeText}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setFlipped(true)}
            className="no-print flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] font-medium text-slate-500 transition-colors hover:text-blue-700 cursor-pointer dark:border-slate-800/80 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <span>Meaning, example &amp; trick</span>
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* BACK FACE */}
        <div
          className="flip-face flip-back absolute inset-0 flex h-full min-h-[212px] flex-col justify-between overflow-y-auto rounded-xl border border-blue-200 bg-slate-50 p-4 dark:border-blue-800/60 dark:bg-slate-900"
        >
          <div className="space-y-2 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-200/80 pb-1.5 dark:border-slate-800">
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {item.primary}
              </p>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label="Flip card back to front"
                className="no-print cursor-pointer rounded p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="leading-relaxed text-slate-800 dark:text-slate-200">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Meaning:{' '}
              </span>
              {item.meaning}
            </p>

            <p className="leading-relaxed text-slate-600 italic dark:text-slate-300">
              &ldquo;{item.example}&rdquo;
            </p>

            {item.meaningB && (
              <div className="border-t border-slate-200/70 pt-1.5 dark:border-slate-800">
                <p className="leading-relaxed text-slate-800 dark:text-slate-200">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    2nd Sense:{' '}
                  </span>
                  {item.meaningB}
                </p>
                {item.exampleB && (
                  <p className="mt-0.5 leading-relaxed text-slate-600 italic dark:text-slate-300">
                    &ldquo;{item.exampleB}&rdquo;
                  </p>
                )}
              </div>
            )}

            <div className="flex items-start gap-1.5 rounded-md bg-amber-50/90 px-2 py-1.5 text-[11px] leading-snug text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <Lightbulb className="mt-0.5 h-3 w-3 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{item.trick}</span>
            </div>
          </div>

          <div className="no-print mt-2 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-2 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onToggleMastered(item.id)}
              className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isMastered
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isMastered ? 'Mastered ✓' : 'Mark mastered'}
            </button>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="cursor-pointer text-[11px] font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0 dark:text-blue-400"
            >
              Flip back
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface EnglishVaultProps {
  section: VaultContentSection;
  searchQuery: string;
  onClearSearch: () => void;
  onNavigateSection: (target: EnglishVaultSection) => void;
}

export function EnglishVault({
  section,
  searchQuery,
  onClearSearch,
  onNavigateSection,
}: EnglishVaultProps) {
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(VAULT_MASTERED_KEY);
      if (!raw) return new Set<string>();
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(
          parsed.filter(
            (id): id is string =>
              typeof id === 'string' && ALL_VAULT_ID_SET.has(id)
          )
        );
      }
    } catch {
      // Ignore corrupt storage
    }
    return new Set<string>();
  });

  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const [alphaFilter, setAlphaFilter] = useState<string>('All');
  const [owsCategory, setOwsCategory] = useState<'All' | OwsEntry['category']>('All');
  const [idiomFreqOnly, setIdiomFreqOnly] = useState(false);
  const [baseVerbFilter, setBaseVerbFilter] = useState<string>('All');
  const [prepGroupFilter, setPrepGroupFilter] = useState<'All' | FixedPrepGroup>('All');
  const [spellingTierFilter, setSpellingTierFilter] = useState<'all' | 'tier1' | 'top'>('all');
  const [homonymKindFilter, setHomonymKindFilter] = useState<'all' | 'homonym' | 'homophone'>('all');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        VAULT_MASTERED_KEY,
        JSON.stringify(Array.from(masteredIds))
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredIds]);

  // Reset pagination and section-specific filters on section change
  useEffect(() => {
    setPage(1);
    setShowAll(false);
    setAlphaFilter('All');
    setOwsCategory('All');
    setIdiomFreqOnly(false);
    setBaseVerbFilter('All');
    setPrepGroupFilter('All');
    setSpellingTierFilter('all');
    setHomonymKindFilter('all');
  }, [section]);

  useEffect(() => {
    setPage(1);
    setShowAll(false);
  }, [
    searchQuery,
    alphaFilter,
    owsCategory,
    idiomFreqOnly,
    baseVerbFilter,
    prepGroupFilter,
    spellingTierFilter,
    homonymKindFilter,
    viewMode,
  ]);

  const handleToggleMastered = useCallback((id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleResetVault = useCallback(() => {
    setMasteredIds(new Set());
    setConfirmReset(false);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Build normalized items for the active section
  const allSectionItems = useMemo<DisplayItem[]>(() => {
    switch (section) {
      case 'ows':
        return OWS_DATA.map((x) => ({
          id: x.id,
          primary: x.word,
          hindi: x.hindi,
          meta: x.category,
          meaning: x.meaning,
          example: x.example,
          trick: x.trick,
          searchText: `${x.word} ${x.meaning} ${x.hindi ?? ''} ${x.category} ${x.example} ${x.trick}`.toLowerCase(),
        }));
      case 'idioms':
        return IDIOMS_DATA.map((x) => ({
          id: x.id,
          primary: x.idiom,
          hindi: x.hindi,
          meta: x.highFreq ? 'Idiom · High Frequency' : 'Idiom & Phrase',
          badgeText: x.highFreq ? '★ Repeated in SSC exams' : undefined,
          meaning: x.meaning,
          example: x.example,
          trick: x.trick,
          searchText: `${x.idiom} ${x.meaning} ${x.hindi ?? ''} ${x.example} ${x.trick}`.toLowerCase(),
        }));
      case 'phrasal-verbs':
        return PHRASAL_VERBS_DATA.map((x) => ({
          id: x.id,
          primary: x.phrase,
          hindi: x.hindi,
          meta: `Base verb: ${x.baseVerb}`,
          meaning: x.meaning,
          example: x.example,
          trick: x.trick,
          searchText: `${x.phrase} ${x.baseVerb} ${x.meaning} ${x.hindi ?? ''} ${x.example} ${x.trick}`.toLowerCase(),
        }));
      case 'fixed-prepositions':
        return FIXED_PREPOSITIONS_DATA.map((x) => ({
          id: x.id,
          primary: `${x.word} ${x.preposition.toLowerCase()}`,
          secondary: x.altNote ? `Preposition: ${x.preposition} (${x.altNote})` : `Always takes "${x.preposition}"`,
          meta: `Group: ${x.preposition}`,
          meaning: x.meaning,
          example: x.example,
          trick: x.trick,
          searchText: `${x.word} ${x.preposition} ${x.altNote ?? ''} ${x.meaning} ${x.example} ${x.trick}`.toLowerCase(),
        }));
      case 'synonyms':
        return SYNONYMS_DATA.map((x) => ({
          id: x.id,
          primary: x.word,
          secondary: `= ${x.match}${x.matchHindi ? ` (${x.matchHindi})` : ''}`,
          hindi: x.hindi,
          meta: `Synonym · ${x.pos}`,
          meaning: `Closest synonym: ${x.match} (${x.hindi})`,
          example: x.example,
          trick: x.trick,
          searchText: `${x.word} ${x.match} ${x.pos} ${x.hindi} ${x.example} ${x.trick}`.toLowerCase(),
        }));
      case 'antonyms':
        return ANTONYMS_DATA.map((x) => ({
          id: x.id,
          primary: x.word,
          secondary: `↔ ${x.match}${x.matchHindi ? ` (${x.matchHindi})` : ''}`,
          hindi: x.hindi,
          meta: `Antonym · ${x.pos}`,
          meaning: `Opposite word: ${x.match}${x.matchHindi ? ` (${x.matchHindi})` : ''}`,
          example: x.example,
          trick: x.trick,
          searchText: `${x.word} ${x.match} ${x.pos} ${x.hindi} ${x.matchHindi ?? ''} ${x.example} ${x.trick}`.toLowerCase(),
        }));
      case 'spellings':
        return SPELLINGS_DATA.map((x) => ({
          id: x.id,
          primary: x.word,
          wrong: x.wrong ? `✗ ${x.wrong}` : undefined,
          meta:
            x.highFreq === 'tier1'
              ? 'Spelling · Ultra-Repeated (Tier-1)'
              : x.highFreq === 'top'
                ? 'Spelling · Top Exam Trap'
                : 'Spelling · Correct Form',
          badgeText:
            x.highFreq === 'tier1'
              ? '★ Ultra-Repeated in SSC Tier-1'
              : x.highFreq === 'top'
                ? '▲ High-frequency trap'
                : undefined,
          meaning: x.meaning
            ? `${x.meaning}${x.wrong ? ` · Avoid writing "${x.wrong}"` : ''}`
            : x.wrong
              ? `Correct spelling: "${x.word}" (avoid "${x.wrong}")`
              : `Correct spelling: "${x.word}"`,
          example: `Remember the exact spelling: ${x.word}.`,
          trick: x.trick,
          searchText: `${x.word} ${x.wrong ?? ''} ${x.meaning ?? ''} ${x.trick}`.toLowerCase(),
        }));
      case 'homonyms':
        return HOMONYMS_DATA.map((x) => ({
          id: x.id,
          primary: x.pairLabel ? `${x.word} (${x.pairLabel})` : x.word,
          hindi: x.hindi,
          meta: x.kind === 'homonym' ? 'Homonym · Same spelling' : 'Homophone · Same sound',
          meaning: x.meaningA,
          example: x.exampleA,
          meaningB: x.meaningB,
          exampleB: x.exampleB,
          trick: x.trick,
          searchText: `${x.word} ${x.pairLabel ?? ''} ${x.kind} ${x.meaningA} ${x.exampleA} ${x.meaningB} ${x.exampleB} ${x.hindi ?? ''} ${x.trick}`.toLowerCase(),
        }));
      default:
        return [];
    }
  }, [section]);

  // Apply search & contextual filters
  const filteredItems = useMemo(() => {
    if (section === 'overview') return [];

    return allSectionItems.filter((item, idx) => {
      if (normalizedQuery && !item.searchText.includes(normalizedQuery)) {
        return false;
      }
      if (alphaFilter !== 'All') {
        const cleanFirst = item.primary.replace(/^(to|a|an|the)\s+/i, '').charAt(0).toUpperCase();
        if (cleanFirst !== alphaFilter) return false;
      }
      if (section === 'ows' && owsCategory !== 'All') {
        if (OWS_DATA[idx]?.category !== owsCategory) return false;
      }
      if (section === 'idioms' && idiomFreqOnly) {
        if (!IDIOMS_DATA[idx]?.highFreq) return false;
      }
      if (section === 'phrasal-verbs' && baseVerbFilter !== 'All') {
        if (PHRASAL_VERBS_DATA[idx]?.baseVerb.toLowerCase() !== baseVerbFilter.toLowerCase()) {
          return false;
        }
      }
      if (section === 'fixed-prepositions' && prepGroupFilter !== 'All') {
        if (FIXED_PREPOSITIONS_DATA[idx]?.preposition !== prepGroupFilter) {
          return false;
        }
      }
      if (section === 'spellings' && spellingTierFilter !== 'all') {
        if (SPELLINGS_DATA[idx]?.highFreq !== spellingTierFilter) return false;
      }
      if (section === 'homonyms' && homonymKindFilter !== 'all') {
        if (HOMONYMS_DATA[idx]?.kind !== homonymKindFilter) return false;
      }
      return true;
    });
  }, [
    section,
    allSectionItems,
    normalizedQuery,
    alphaFilter,
    owsCategory,
    idiomFreqOnly,
    baseVerbFilter,
    prepGroupFilter,
    spellingTierFilter,
    homonymKindFilter,
  ]);

  // Reset all section filters
  const handleClearFilters = () => {
    setAlphaFilter('All');
    setOwsCategory('All');
    setIdiomFreqOnly(false);
    setBaseVerbFilter('All');
    setPrepGroupFilter('All');
    setSpellingTierFilter('all');
    setHomonymKindFilter('all');
    onClearSearch();
  };

  // Global English Vault search hits across sections when in Overview
  const overviewSearchSummary = useMemo(() => {
    if (!normalizedQuery || section !== 'overview') return null;
    const matchCount = (arr: string[]) =>
      arr.filter((t) => t.includes(normalizedQuery)).length;
    return {
      ows: matchCount(OWS_DATA.map((x) => `${x.word} ${x.meaning} ${x.hindi ?? ''} ${x.trick}`.toLowerCase())),
      idioms: matchCount(IDIOMS_DATA.map((x) => `${x.idiom} ${x.meaning} ${x.hindi ?? ''}`.toLowerCase())),
      'phrasal-verbs': matchCount(PHRASAL_VERBS_DATA.map((x) => `${x.phrase} ${x.meaning} ${x.hindi ?? ''}`.toLowerCase())),
      'fixed-prepositions': matchCount(FIXED_PREPOSITIONS_DATA.map((x) => `${x.word} ${x.preposition} ${x.meaning}`.toLowerCase())),
      synonyms: matchCount(SYNONYMS_DATA.map((x) => `${x.word} ${x.match} ${x.hindi}`.toLowerCase())),
      antonyms: matchCount(ANTONYMS_DATA.map((x) => `${x.word} ${x.match} ${x.hindi}`.toLowerCase())),
      spellings: matchCount(SPELLINGS_DATA.map((x) => `${x.word} ${x.wrong ?? ''} ${x.trick}`.toLowerCase())),
      homonyms: matchCount(HOMONYMS_DATA.map((x) => `${x.word} ${x.meaningA} ${x.meaningB} ${x.hindi ?? ''}`.toLowerCase())),
      'root-words': matchCount(
        ROOT_WORDS_DATA.map((r) =>
          `${r.root} ${r.meaning} ${r.words.map((w) => `${w.word} ${w.meaning}`).join(' ')}`.toLowerCase()
        )
      ),
      'confused-words': matchCount(
        CONFUSED_WORDS_DATA.map((s) =>
          `${s.example} ${s.words.map((w) => `${w.word} ${w.meaning}`).join(' ')}`.toLowerCase()
        )
      ),
    };
  }, [normalizedQuery, section]);

  const totalVaultMastered = masteredIds.size;
  const totalVaultPct = Math.round(
    (totalVaultMastered / ENGLISH_VAULT_COUNTS.total) * 100
  );

  // ===== OVERVIEW DASHBOARD =====
  if (section === 'overview') {
    const overviewCards: SectionMeta[] = [
      SECTION_META.ows,
      SECTION_META.idioms,
      SECTION_META['phrasal-verbs'],
      SECTION_META['fixed-prepositions'],
      SECTION_META['root-words'],
      SECTION_META['confused-words'],
      SECTION_META.spellings,
      SECTION_META.homonyms,
      SECTION_META.synonyms,
      SECTION_META.antonyms,
      SECTION_META.grammar,
      SECTION_META.reading,
    ];

    return (
      <div className="space-y-6">
        {/* English Vault Summary Strip */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                English Vocabulary &amp; Grammar Vault
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {ENGLISH_VAULT_COUNTS.total.toLocaleString()}
                </span>{' '}
                deduplicated exam entries with examples, Hindi meanings, visual artwork &amp; memory tricks · Zero duplicates
              </p>
            </div>

            <div className="flex flex-col gap-1.5 md:w-72">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Vocab Mastery
                </span>
                <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {totalVaultMastered} / {ENGLISH_VAULT_COUNTS.total} ({totalVaultPct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                  style={{ width: `${totalVaultPct}%` }}
                />
              </div>
              {totalVaultMastered > 0 && (
                <div className="mt-0.5 flex justify-end">
                  {confirmReset ? (
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">
                        Clear vocab progress?
                      </span>
                      <button
                        type="button"
                        onClick={handleResetVault}
                        className="cursor-pointer font-semibold text-rose-700 hover:underline dark:text-rose-400"
                      >
                        Yes, reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="cursor-pointer text-slate-500 hover:underline dark:text-slate-400"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset vocab progress
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Search-across-vault summary when user types inside Overview */}
          {overviewSearchSummary && (
            <div className="mt-4 border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Matching &ldquo;{searchQuery.trim()}&rdquo; across vault sections:
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(overviewSearchSummary).map(([key, count]) => (
                  <button
                    key={key}
                    type="button"
                    disabled={count === 0}
                    onClick={() => onNavigateSection(key as EnglishVaultSection)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      count > 0
                        ? 'cursor-pointer border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                        : 'cursor-default border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600'
                    }`}
                  >
                    {SECTION_META[key as EnglishVaultSection].title.split(' (')[0]}:{' '}
                    <span className="font-mono tabular-nums">{count}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section Directory Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {overviewCards.map((card) => {
            const Icon = card.icon;
            const secTotal = card.ids.length;
            const secMastered =
              secTotal > 0 ? card.ids.filter((id) => masteredIds.has(id)).length : 0;
            const secPct = secTotal > 0 ? Math.round((secMastered / secTotal) * 100) : 0;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigateSection(card.id)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
              >
                {card.art ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                    <ArtworkImage
                      src={card.art}
                      alt={card.artAlt ?? card.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div
                    className={`flex aspect-[16/9] w-full items-center justify-between border-b border-slate-100 px-5 dark:border-slate-800 ${card.accentBg}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/80 bg-white/90 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                        <Icon className={`h-5 w-5 ${card.accentText}`} aria-hidden="true" />
                      </div>
                      <span className={`font-mono text-2xl font-bold tabular-nums ${card.accentText}`}>
                        {secTotal > 0 ? secTotal : card.countLabel.split(' ')[0]}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {secTotal > 0 ? 'deduplicated' : 'quick rules'}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 dark:text-slate-50 dark:group-hover:text-blue-400">
                        {card.title}
                      </h3>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700 dark:group-hover:text-blue-400"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                        {card.countLabel}
                      </span>
                      {secTotal > 0 && (
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {secMastered}/{secTotal} mastered ({secPct}%)
                        </span>
                      )}
                    </div>
                    {secTotal > 0 && (
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                          style={{ width: `${secPct}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* High-Yield Greek & Latin Root Words Cheat Table */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                High-Yield Greek &amp; Latin Root Words
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Decode unfamiliar OWS, Synonyms &amp; Antonyms fast by splitting prefix + root + suffix
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('root-words')}
              className="cursor-pointer text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0 dark:text-blue-400"
            >
              Open All {TOTAL_ROOT_FAMILIES} Roots →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Root / Prefix</th>
                  <th className="py-2 pr-4 font-semibold">Meaning</th>
                  <th className="py-2 font-semibold">Exam Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {ROOT_WORDS_REF.map(([root, meaning, examples]) => (
                  <tr key={root}>
                    <td className="py-2 pr-4 font-mono font-semibold text-blue-700 dark:text-blue-400">
                      {root}
                    </td>
                    <td className="py-2 pr-4 font-medium text-slate-800 dark:text-slate-200">
                      {meaning}
                    </td>
                    <td className="py-2 text-slate-600 dark:text-slate-400">
                      {examples}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  }

  // ===== DEDICATED SECTION VIEW =====
  const meta = SECTION_META[section];
  const secMasteredCount = meta.ids.filter((id) => masteredIds.has(id)).length;
  const secPct = meta.ids.length > 0 ? Math.round((secMasteredCount / meta.ids.length) * 100) : 0;

  const pageSize = viewMode === 'cards' ? 36 : 60;
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedItems = showAll
    ? filteredItems
    : filteredItems.slice((safePage - 1) * pageSize, safePage * pageSize);

  const hasActiveFilters =
    Boolean(normalizedQuery) ||
    alphaFilter !== 'All' ||
    owsCategory !== 'All' ||
    idiomFreqOnly ||
    baseVerbFilter !== 'All' ||
    prepGroupFilter !== 'All' ||
    spellingTierFilter !== 'all' ||
    homonymKindFilter !== 'all';

  return (
    <div className="space-y-5">
      {/* Section Header Banner with Generated Editorial Art */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div
          className={`grid grid-cols-1 items-stretch ${meta.art ? 'md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_340px]' : ''}`}
        >
          <div className="flex flex-col justify-between p-5">
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => onNavigateSection('overview')}
                  className="cursor-pointer font-medium text-blue-700 hover:underline dark:text-blue-400"
                >
                  ← English Overview
                </button>
                <span>·</span>
                <span className="font-mono tabular-nums">
                  {meta.ids.length} deduplicated entries
                </span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
                {meta.title}
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                {meta.subtitle}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="flex flex-1 flex-col gap-1 min-w-[180px] max-w-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    Section Mastery
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {secMasteredCount} / {meta.ids.length} ({secPct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                    style={{ width: `${secPct}%` }}
                  />
                </div>
              </div>

              <div className="no-print flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800/80">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'cards'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  3D Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'list'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  Compact List
                </button>
              </div>
            </div>
          </div>

          {meta.art && (
            <div className="hidden aspect-[16/9] md:block md:aspect-auto border-l border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
              <ArtworkImage
                src={meta.art}
                alt={meta.artAlt ?? meta.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Interactive SVG Logic Map for Fixed Prepositions */}
      {section === 'fixed-prepositions' && (
        <PrepositionLogicMap
          activeGroup={prepGroupFilter}
          onSelectGroup={(g) => setPrepGroupFilter(g)}
        />
      )}

      {/* Contextual Section Filter Bar */}
      <div className="no-print space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        {/* Section-specific filter chips */}
        {section === 'ows' && (
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {OWS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setOwsCategory(cat)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  owsCategory === cat
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {section === 'idioms' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIdiomFreqOnly(false)}
              className={`cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                !idiomFreqOnly
                  ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
              }`}
            >
              All Idioms ({IDIOMS_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setIdiomFreqOnly(true)}
              className={`cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                idiomFreqOnly
                  ? 'border-amber-600 bg-amber-50 font-semibold text-amber-900 dark:border-amber-500 dark:bg-amber-500/15 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
              }`}
            >
              ★ High Frequency ({IDIOMS_DATA.filter((x) => x.highFreq).length})
            </button>
          </div>
        )}

        {section === 'phrasal-verbs' && (
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {BASE_VERBS_LIST.map((verb) => (
              <button
                key={verb}
                type="button"
                onClick={() => setBaseVerbFilter(verb)}
                className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  baseVerbFilter === verb
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                }`}
              >
                {verb}
              </button>
            ))}
          </div>
        )}

        {section === 'fixed-prepositions' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {FIXED_PREP_GROUPS.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setPrepGroupFilter(grp)}
                className={`cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  prepGroupFilter === grp
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                }`}
              >
                {grp === 'All'
                  ? `All (${FIXED_PREPOSITIONS_DATA.length})`
                  : `${grp} (${FIXED_PREPOSITIONS_DATA.filter((x) => x.preposition === grp).length})`}
              </button>
            ))}
          </div>
        )}

        {section === 'spellings' && (
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `All (${SPELLINGS_DATA.length})`],
                ['tier1', `★ Ultra-Repeated Tier-1 (${SPELLINGS_DATA.filter((x) => x.highFreq === 'tier1').length})`],
                ['top', `▲ Top Exam Traps (${SPELLINGS_DATA.filter((x) => x.highFreq === 'top').length})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setSpellingTierFilter(val)}
                className={`cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  spellingTierFilter === val
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {section === 'homonyms' && (
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `All Pairs (${HOMONYMS_DATA.length})`],
                ['homonym', `Homonyms · Same Spelling (${HOMONYMS_DATA.filter((x) => x.kind === 'homonym').length})`],
                ['homophone', `Homophones · Same Sound (${HOMONYMS_DATA.filter((x) => x.kind === 'homophone').length})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setHomonymKindFilter(val)}
                className={`cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  homonymKindFilter === val
                    ? 'border-blue-600 bg-blue-50 font-semibold text-blue-800 dark:border-blue-500 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Alphabet Filter Strip + Match Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
          <div className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setAlphaFilter('All')}
              className={`cursor-pointer rounded px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                alphaFilter === 'All'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              A–Z
            </button>
            {ALPHABET.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setAlphaFilter(letter)}
                className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  alphaFilter === letter
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap shrink-0 dark:text-slate-400">
            <span className="font-mono tabular-nums">
              {filteredItems.length} match{filteredItems.length === 1 ? '' : 'es'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="cursor-pointer font-semibold text-blue-700 hover:underline dark:text-blue-400"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900">
          <SearchX className="mb-3 h-9 w-9 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            No matching entries found
          </h3>
          <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
            Try clearing your active filters or searching a different English term, Hindi meaning, or spelling trap.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-4 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Clear filters
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        /* 3D FLIP CARDS GRID */
        <div className="print-formula-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedItems.map((item) => (
            <VocabFlipCard
              key={item.id}
              item={item}
              isMastered={masteredIds.has(item.id)}
              onToggleMastered={handleToggleMastered}
            />
          ))}
        </div>
      ) : (
        /* COMPACT LIST / TABLE VIEW */
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                <th className="w-10 px-3 py-2.5 text-center font-semibold no-print">Done</th>
                <th className="w-[22%] px-3 py-2.5 font-semibold">
                  {section === 'spellings' ? 'Correct Spelling' : 'Term / Phrase'}
                </th>
                <th className="w-[28%] px-3 py-2.5 font-semibold">
                  {section === 'spellings' ? 'Trap & Meaning' : 'Meaning & Hindi'}
                </th>
                <th className="w-[26%] px-3 py-2.5 font-semibold">Example</th>
                <th className="px-3 py-2.5 font-semibold">Memory Trick</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {paginatedItems.map((item) => {
                const isDone = masteredIds.has(item.id);
                return (
                  <tr
                    key={item.id}
                    className={`align-top transition-colors ${
                      isDone
                        ? 'bg-emerald-50/35 dark:bg-emerald-950/15'
                        : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="px-3 py-2.5 text-center no-print">
                      <button
                        type="button"
                        onClick={() => handleToggleMastered(item.id)}
                        aria-label={isDone ? `Unmark ${item.primary}` : `Mark ${item.primary} as mastered`}
                        className={`inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded border transition-colors ${
                          isDone
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white text-transparent hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-600 dark:bg-slate-800'
                        }`}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        {item.primary}
                      </div>
                      {item.wrong && (
                        <div className="mt-0.5 font-mono text-[11px] text-rose-700 line-through dark:text-rose-400">
                          {item.wrong}
                        </div>
                      )}
                      {item.secondary && (
                        <div className="mt-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                          {item.secondary}
                        </div>
                      )}
                      <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
                        {item.meta}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">
                      <div>{item.meaning}</div>
                      {item.hindi && (
                        <div className="mt-0.5 font-medium text-slate-500 dark:text-slate-400">
                          {item.hindi}
                        </div>
                      )}
                      {item.meaningB && (
                        <div className="mt-1 border-t border-slate-100 pt-1 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                          <span className="font-semibold">2nd:</span> {item.meaningB}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-2.5 italic text-slate-600 dark:text-slate-400">
                      <div>&ldquo;{item.example}&rdquo;</div>
                      {item.exampleB && (
                        <div className="mt-1">&ldquo;{item.exampleB}&rdquo;</div>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-amber-900 dark:text-amber-200/90">
                      {item.trick}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Bar */}
      {filteredItems.length > pageSize && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {showAll
              ? `Showing all ${filteredItems.length} entries`
              : `Showing ${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, filteredItems.length)} of ${filteredItems.length}`}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!showAll && (
              <>
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Prev
                </button>
                <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="cursor-pointer rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1.5 font-semibold text-blue-800 hover:bg-blue-100 whitespace-nowrap shrink-0 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300"
            >
              {showAll ? 'Paginate view' : `Show all ${filteredItems.length}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
