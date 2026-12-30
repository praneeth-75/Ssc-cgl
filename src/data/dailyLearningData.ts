import { CONFUSED_WORDS_DATA } from './english/confusedWordsData';
import { IDIOMS_DATA } from './english/idiomsData';
import { OWS_DATA } from './english/owsData';
import { ROOT_WORDS_DATA } from './english/rootWordsData';
import { SPELLINGS_DATA } from './english/spellingsData';
import { getSynAntEnrichment } from './english/synAntEnrichment';
import { ANTONYMS_DATA, SYNONYMS_DATA } from './english/synonymsAntonymsData';
import {
  IdiomEntry,
  OwsEntry,
  SpellingEntry,
  SynAntEntry,
  VocabRootFamily,
  VocabWocSet,
} from './english/types';
import { ADVANCE_SECTIONS } from './formulasAdvance';
import { SPEED_AND_ARITHMETIC_SECTIONS } from './formulasSpeedAndArithmetic';
import { GENERAL_STUDIES_SECTIONS } from './generalStudiesData';
import { REASONING_SECTIONS } from './reasoningData';
import { FormulaCardData } from './types';

export interface DailyWrapped<T> {
  item: T;
  isRevision: boolean;
}

export interface EnrichedSynAnt extends SynAntEntry {
  telugu: string;
  synonymPair: string;
  antonymPair: string;
}

export interface DailyEnglishPlan {
  day: number;
  week: number;
  ows: DailyWrapped<OwsEntry>[];
  spellings: DailyWrapped<SpellingEntry>[];
  idioms: DailyWrapped<IdiomEntry>[];
  roots: DailyWrapped<VocabRootFamily>[];
  confusedWords: DailyWrapped<VocabWocSet>[];
  synAnt: DailyWrapped<EnrichedSynAnt>[];
  newCount: number;
  revisionCount: number;
}

export interface DailyCardBundle {
  day: number;
  week: number;
  title: string;
  sectionLabel: string;
  cards: FormulaCardData[];
}

export type DailyQuizKind =
  | 'OWS'
  | 'Spelling'
  | 'Idiom'
  | 'Root Word'
  | 'Confused Word'
  | 'Syn / Ant';

export interface DailyQuizQuestion {
  id: string;
  kind: DailyQuizKind;
  prompt: string;
  subHint?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  trick?: string;
  teluguHint?: string;
}

// === Priority-sorted English pools (top-priority exam items first) ===

const PRIORITIZED_OWS: OwsEntry[] = [...OWS_DATA];

const SPELLING_RANK: Record<string, number> = {
  tier1: 0,
  top: 1,
  core: 2,
};

const PRIORITIZED_SPELLINGS: SpellingEntry[] = [...SPELLINGS_DATA].sort((a, b) => {
  const ra = a.highFreq ? SPELLING_RANK[a.highFreq] ?? 3 : 3;
  const rb = b.highFreq ? SPELLING_RANK[b.highFreq] ?? 3 : 3;
  return ra - rb;
});

const PRIORITIZED_IDIOMS: IdiomEntry[] = [...IDIOMS_DATA].sort((a, b) => {
  if (Boolean(a.highFreq) !== Boolean(b.highFreq)) {
    return a.highFreq ? -1 : 1;
  }
  return 0;
});

const PRIORITIZED_ROOTS: VocabRootFamily[] = [...ROOT_WORDS_DATA];

const PRIORITIZED_WOC: VocabWocSet[] = [...CONFUSED_WORDS_DATA];

// Combine SYNONYMS_DATA (94) + ANTONYMS_DATA (87) deduplicating overlapping headwords ("Brittle"),
// and attach complete Synonym, Antonym & Telugu meaning to EVERY entry.
const COMBINED_SYN_ANT: EnrichedSynAnt[] = (() => {
  const seen = new Set<string>();
  const merged: EnrichedSynAnt[] = [];

  for (const entry of [...SYNONYMS_DATA, ...ANTONYMS_DATA]) {
    const key = entry.word.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const extra = getSynAntEnrichment(entry.word);
    const synonymPair =
      extra.synonym || (entry.kind === 'synonym' ? entry.match : entry.word);
    const antonymPair =
      extra.antonym || (entry.kind === 'antonym' ? entry.match : '—');

    merged.push({
      ...entry,
      telugu: extra.telugu || '',
      synonymPair,
      antonymPair,
    });
  }
  return merged;
})();

export const ENGLISH_DAILY_QUOTAS = {
  ows: 7,
  spellings: 7,
  idioms: 10,
  roots: 2,
  confusedWords: 10,
  synAnt: 10,
  quiz: 20,
} as const;

export const ENGLISH_TOTAL_DAYS = Math.ceil(
  PRIORITIZED_OWS.length / ENGLISH_DAILY_QUOTAS.ows
); // 538 / 7 -> 77 days

export const ENGLISH_POOL_COUNTS = {
  ows: PRIORITIZED_OWS.length,
  spellings: PRIORITIZED_SPELLINGS.length,
  idioms: PRIORITIZED_IDIOMS.length,
  roots: PRIORITIZED_ROOTS.length,
  confusedWords: PRIORITIZED_WOC.length,
  synAnt: COMBINED_SYN_ANT.length,
};

function sliceWithWrap<T>(
  pool: T[],
  dayIndexZeroBased: number,
  count: number
): DailyWrapped<T>[] {
  const total = pool.length;
  if (total === 0) return [];
  const start = dayIndexZeroBased * count;
  const result: DailyWrapped<T>[] = [];

  for (let i = 0; i < count; i++) {
    const absoluteIdx = start + i;
    const isRevision = absoluteIdx >= total;
    const wrappedIdx = absoluteIdx % total;
    result.push({
      item: pool[wrappedIdx],
      isRevision,
    });
  }
  return result;
}

export function getEnglishDayPlan(day: number): DailyEnglishPlan {
  const safeDay = Math.max(1, Math.min(ENGLISH_TOTAL_DAYS, Math.floor(day)));
  const idx = safeDay - 1;

  const ows = sliceWithWrap(PRIORITIZED_OWS, idx, ENGLISH_DAILY_QUOTAS.ows);
  const spellings = sliceWithWrap(
    PRIORITIZED_SPELLINGS,
    idx,
    ENGLISH_DAILY_QUOTAS.spellings
  );
  const idioms = sliceWithWrap(
    PRIORITIZED_IDIOMS,
    idx,
    ENGLISH_DAILY_QUOTAS.idioms
  );
  const roots = sliceWithWrap(
    PRIORITIZED_ROOTS,
    idx,
    ENGLISH_DAILY_QUOTAS.roots
  );
  const confusedWords = sliceWithWrap(
    PRIORITIZED_WOC,
    idx,
    ENGLISH_DAILY_QUOTAS.confusedWords
  );
  const synAnt = sliceWithWrap(
    COMBINED_SYN_ANT,
    idx,
    ENGLISH_DAILY_QUOTAS.synAnt
  );

  const allItems = [
    ...ows,
    ...spellings,
    ...idioms,
    ...roots,
    ...confusedWords,
    ...synAnt,
  ];
  const newCount = allItems.filter((x) => !x.isRevision).length;
  const revisionCount = allItems.length - newCount;

  return {
    day: safeDay,
    week: Math.ceil(safeDay / 7),
    ows,
    spellings,
    idioms,
    roots,
    confusedWords,
    synAnt,
    newCount,
    revisionCount,
  };
}

// === Deterministic PRNG for clean shuffling & retake reshuffle ===
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeFourOptions(
  correct: string,
  candidates: string[],
  rand: () => number
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const norm = correct.trim().toLowerCase();
  const distractors: string[] = [];
  const used = new Set<string>([norm]);

  for (const c of shuffleWithRng(candidates, rand)) {
    const trimmed = c.trim();
    const key = trimmed.toLowerCase();
    if (!trimmed || used.has(key)) continue;
    used.add(key);
    distractors.push(trimmed);
    if (distractors.length === 3) break;
  }

  // Safety fallback if pool somehow lacked 3 unique distractors
  let pad = 1;
  while (distractors.length < 3) {
    const fallback = `Option ${pad++}`;
    if (!used.has(fallback.toLowerCase())) {
      used.add(fallback.toLowerCase());
      distractors.push(fallback);
    }
  }

  const combined = shuffleWithRng([correct.trim(), ...distractors], rand);
  const idx = combined.findIndex((x) => x.trim().toLowerCase() === norm);
  return {
    options: [combined[0], combined[1], combined[2], combined[3]],
    correctIndex: (idx >= 0 ? idx : 0) as 0 | 1 | 2 | 3,
  };
}

function buildWrongSpellings(word: string, providedWrong?: string): string[] {
  const w = word.trim();
  const out: string[] = [];
  if (providedWrong && providedWrong.trim().toLowerCase() !== w.toLowerCase()) {
    out.push(providedWrong.trim());
  }

  const mutations: string[] = [];
  // Double-letter drop/add
  for (let i = 0; i < w.length - 1; i++) {
    if (w[i].toLowerCase() === w[i + 1].toLowerCase()) {
      mutations.push(w.slice(0, i) + w.slice(i + 1));
    }
  }
  if (/ie/i.test(w)) mutations.push(w.replace(/ie/i, 'ei'));
  if (/ei/i.test(w)) mutations.push(w.replace(/ei/i, 'ie'));
  if (/ance$/i.test(w)) mutations.push(w.replace(/ance$/i, 'ence'));
  if (/ence$/i.test(w)) mutations.push(w.replace(/ence$/i, 'ance'));
  if (/ible$/i.test(w)) mutations.push(w.replace(/ible$/i, 'able'));
  if (/able$/i.test(w)) mutations.push(w.replace(/able$/i, 'ible'));
  if (/ant$/i.test(w)) mutations.push(w.replace(/ant$/i, 'ent'));
  if (/ent$/i.test(w)) mutations.push(w.replace(/ent$/i, 'ant'));
  if (/ery$/i.test(w)) mutations.push(w.replace(/ery$/i, 'ary'));
  if (/ary$/i.test(w)) mutations.push(w.replace(/ary$/i, 'ery'));
  if (/our$/i.test(w)) mutations.push(w.replace(/our$/i, 'or'));
  if (/s/i.test(w)) mutations.push(w.replace(/s/i, 'ss'));
  if (/c/i.test(w)) mutations.push(w.replace(/c/i, 'cc'));
  if (/m/i.test(w)) mutations.push(w.replace(/m/i, 'mm'));
  if (/r/i.test(w)) mutations.push(w.replace(/r/i, 'rr'));
  if (/l/i.test(w)) mutations.push(w.replace(/l/i, 'll'));
  if (/a/i.test(w)) mutations.push(w.replace(/a/i, 'e'));
  if (/e/i.test(w)) mutations.push(w.replace(/e/i, 'a'));
  if (/i/i.test(w)) mutations.push(w.replace(/i/i, 'e'));
  if (/o/i.test(w)) mutations.push(w.replace(/o/i, 'u'));

  const seen = new Set<string>([w.toLowerCase()]);
  for (const cand of [...out, ...mutations]) {
    const clean = cand.trim();
    const k = clean.toLowerCase();
    if (!clean || seen.has(k)) continue;
    seen.add(k);
    out.push(clean);
  }
  return out;
}

/**
 * Generates exactly 20 jumbled MCQs strictly from the given day's 6 English sections:
 *  - 4 OWS
 *  - 4 Spellings
 *  - 4 Idioms
 *  - 2 Root Words
 *  - 3 Confused Words
 *  - 3 Synonyms & Antonyms
 * Total = 20 questions, shuffled!
 */
export function buildDailyEnglishQuiz(
  plan: DailyEnglishPlan,
  seedOffset = 0
): DailyQuizQuestion[] {
  const rand = createRng(plan.day * 9973 + 131 + seedOffset * 7919);
  const questions: DailyQuizQuestion[] = [];

  // 1) 4 OWS questions
  const owsSelection = shuffleWithRng(plan.ows.map((x) => x.item), rand).slice(0, 4);
  const allOwsWords = PRIORITIZED_OWS.map((o) => o.word);
  owsSelection.forEach((entry, i) => {
    const { options, correctIndex } = makeFourOptions(entry.word, allOwsWords, rand);
    questions.push({
      id: `d${plan.day}-ows-${i}-${entry.id}`,
      kind: 'OWS',
      prompt: `One word for: "${entry.meaning}"`,
      options,
      correctIndex,
      explanation: `${entry.word} — ${entry.meaning}. Example: ${entry.example}`,
      trick: entry.trick,
    });
  });

  // 2) 4 Spelling questions
  const spellSelection = shuffleWithRng(plan.spellings.map((x) => x.item), rand).slice(0, 4);
  spellSelection.forEach((entry, i) => {
    const wrongPool = buildWrongSpellings(entry.word, entry.wrong);
    const { options, correctIndex } = makeFourOptions(entry.word, wrongPool, rand);
    questions.push({
      id: `d${plan.day}-spell-${i}-${entry.id}`,
      kind: 'Spelling',
      prompt: 'Choose the CORRECTLY spelt word:',
      subHint: entry.meaning ? `Hint: ${entry.meaning}` : undefined,
      options,
      correctIndex,
      explanation: `Correct spelling: ${entry.word}${entry.meaning ? ` (${entry.meaning})` : ''}.`,
      trick: entry.trick,
    });
  });

  // 3) 4 Idiom questions
  const idiomSelection = shuffleWithRng(plan.idioms.map((x) => x.item), rand).slice(0, 4);
  const allIdiomMeanings = PRIORITIZED_IDIOMS.map((x) => x.meaning);
  idiomSelection.forEach((entry, i) => {
    const { options, correctIndex } = makeFourOptions(entry.meaning, allIdiomMeanings, rand);
    questions.push({
      id: `d${plan.day}-idiom-${i}-${entry.id}`,
      kind: 'Idiom',
      prompt: `Meaning of the idiom: "${entry.idiom}"`,
      options,
      correctIndex,
      explanation: `"${entry.idiom}" means: ${entry.meaning}. Example: ${entry.example}`,
      trick: entry.trick,
    });
  });

  // 4) 2 Root Word questions
  const allRootDerivatives = PRIORITIZED_ROOTS.flatMap((f) =>
    f.words.map((w) => w.meaning)
  );
  const rootSelection = shuffleWithRng(plan.roots.map((x) => x.item), rand).slice(0, 2);
  rootSelection.forEach((family, i) => {
    const pickedWord = shuffleWithRng(family.words, rand)[0];
    if (pickedWord) {
      const { options, correctIndex } = makeFourOptions(
        pickedWord.meaning,
        allRootDerivatives,
        rand
      );
      questions.push({
        id: `d${plan.day}-root-${i}-${family.id}`,
        kind: 'Root Word',
        prompt: `Using root "${family.root}", what does "${pickedWord.word}" mean?`,
        subHint: `Root meaning: ${family.meaning}`,
        options,
        correctIndex,
        explanation: `${pickedWord.word} (${family.root} = ${family.meaning}): ${pickedWord.meaning}.`,
        trick: family.memoryTip,
      });
    }
  });

  // 5) 3 Confused Words questions
  const wocCandidates = PRIORITIZED_WOC.flatMap((s) => s.words.map((w) => w.word));
  const wocSelection = shuffleWithRng(
    plan.confusedWords.map((x) => x.item),
    rand
  ).slice(0, 3);
  wocSelection.forEach((set, i) => {
    const target = shuffleWithRng(set.words, rand)[0];
    const siblings = set.words.map((w) => w.word);
    const { options, correctIndex } = makeFourOptions(
      target.word,
      [...siblings, ...wocCandidates],
      rand
    );
    questions.push({
      id: `d${plan.day}-woc-${i}-${set.id}`,
      kind: 'Confused Word',
      prompt: `Pick the exact word for: "${target.meaning}"`,
      subHint: `Confused set: ${set.words.map((w) => w.word).join(' / ')}`,
      options,
      correctIndex,
      explanation: `${target.word} — ${target.meaning}. Example: ${set.example}`,
      trick: set.mnemonic,
    });
  });

  // 6) 3 Synonym / Antonym questions (with Telugu hint in explanation!)
  const synAntSelection = shuffleWithRng(
    plan.synAnt.map((x) => x.item),
    rand
  ).slice(0, 3);
  const synPool = COMBINED_SYN_ANT.map((s) => s.synonymPair.split(',')[0].trim());
  const antPool = COMBINED_SYN_ANT.map((s) => s.antonymPair.split(',')[0].trim());

  synAntSelection.forEach((entry, i) => {
    const askAntonym = i % 2 === 1;
    const rawTarget = askAntonym ? entry.antonymPair : entry.synonymPair;
    const correctAns = rawTarget.split(',')[0].trim();
    const distractorSource = askAntonym ? antPool : synPool;
    const { options, correctIndex } = makeFourOptions(
      correctAns,
      distractorSource,
      rand
    );

    questions.push({
      id: `d${plan.day}-sa-${i}-${entry.id}`,
      kind: 'Syn / Ant',
      prompt: askAntonym
        ? `Choose the ANTONYM of "${entry.word}"`
        : `Choose the SYNONYM of "${entry.word}"`,
      subHint: entry.pos,
      options,
      correctIndex,
      explanation: `${entry.word} — Syn: ${entry.synonymPair} · Ant: ${entry.antonymPair}.`,
      trick: entry.trick,
      teluguHint: entry.telugu,
    });
  });

  return shuffleWithRng(questions, rand);
}

// === Daily Plans for Maths, Reasoning & General Studies ===

function buildCardDailyPlans(
  sections: { title: string; cards: FormulaCardData[] }[],
  cardsPerDay: number
): DailyCardBundle[] {
  const flat: { sectionLabel: string; card: FormulaCardData }[] = [];
  for (const s of sections) {
    for (const c of s.cards) {
      flat.push({ sectionLabel: s.title, card: c });
    }
  }
  const totalDays = Math.max(1, Math.ceil(flat.length / cardsPerDay));
  const plans: DailyCardBundle[] = [];

  for (let d = 0; d < totalDays; d++) {
    const slice = flat.slice(d * cardsPerDay, (d + 1) * cardsPerDay);
    const uniqueLabels = Array.from(new Set(slice.map((x) => x.sectionLabel)));
    plans.push({
      day: d + 1,
      week: Math.ceil((d + 1) / 7),
      title: slice.map((x) => x.card.title).slice(0, 2).join(' · '),
      sectionLabel: uniqueLabels.join(' / '),
      cards: slice.map((x) => x.card),
    });
  }
  return plans;
}

export const MATHS_DAILY_PLANS: DailyCardBundle[] = buildCardDailyPlans(
  [...SPEED_AND_ARITHMETIC_SECTIONS, ...ADVANCE_SECTIONS],
  3
);

export const REASONING_DAILY_PLANS: DailyCardBundle[] = buildCardDailyPlans(
  REASONING_SECTIONS,
  2
);

export const GS_DAILY_PLANS: DailyCardBundle[] = buildCardDailyPlans(
  GENERAL_STUDIES_SECTIONS,
  3
);
