import type { GrammarPracticeMCQ, GrammarRuleCard } from './types';

export const SSC_EXTRA_RULES: GrammarRuleCard[] = [
  {
    id: 'extra-sva',
    topic: 'ssc-extras',
    ruleNumber: 'Bonus 1',
    title: 'Subject–Verb Agreement (Core Traps)',
    summary:
      'High-frequency agreement patterns tested in almost every SSC CGL Tier-I & Tier-II error-spotting set.',
    table: {
      headers: ['Connector / Structure', 'Verb Agreement', 'Example'],
      rows: [
        ['As well as, along with, together with, besides, in addition to, with', 'Matches 1st subject', 'The captain, along with his players, IS ready.'],
        ['Neither…nor, Either…or, Not only…but also', 'Matches nearest (2nd) subject', 'Neither the manager nor the clerks WERE present.'],
        ['A number of + Plural Noun', 'Plural verb', 'A number of students ARE absent today.'],
        ['The number of + Plural Noun', 'Singular verb', 'The number of vacancies IS increasing.'],
        ['Many a + Singular Noun', 'Singular verb', 'Many a student HAS cleared the exam.'],
        ['More than one + Singular Noun', 'Singular verb', 'More than one candidate WAS selected.'],
      ],
    },
    examples: [
      {
        sentence: 'The teacher, along with the students, were invited to the stage.',
        wrongPart: 'were',
        correction: 'was',
        note: 'Ignore intervening "along with..." phrase; match singular "The teacher".',
      },
      {
        sentence: 'The number of applicants are rising every year.',
        wrongPart: 'are',
        correction: 'is',
        note: '"The number of" is singular; "A number of" is plural.',
      },
    ],
    trick: 'Parenthetical connectors (with, along with, besides, as well as) never change the number of the 1st subject.',
  },
  {
    id: 'extra-articles',
    topic: 'ssc-extras',
    ruleNumber: 'Bonus 2',
    title: 'Articles (A / An / The) — Sound & Omission Rules',
    summary:
      "Always choose 'a' vs 'an' by PRONUNCIATION (vowel sound vs consonant sound), never by spelling alone.",
    examples: [
      { sentence: 'He is an honest man and works as a European tour guide.', note: '"honest" starts with vowel sound /ɒ/; "European" starts with consonant sound /j/.', correct: true },
      { sentence: 'She completed an M.A. and now teaches at a university.', note: '"M.A." = /em/ (vowel sound → an); "university" = /juː/ (consonant sound → a).', correct: true },
      { sentence: 'The gold is a precious metal.', wrongPart: 'The gold', correction: 'Gold', note: 'Omit "the" before general material/abstract nouns (unless specified: "The gold in this ring...").' },
      { sentence: 'The Ganga, the Himalayas, the Times of India, the Taj Mahal, the richest.', note: 'Use "the" before rivers, mountain ranges, newspapers, unique monuments, superlatives, and ordinals.', correct: true },
    ],
    trick: 'Quick test: pronounce the Hindi/Telugu vowel sound (अ/आ/इ/ई/उ/ऊ/ए/ऐ/ओ/औ) → use "an"; otherwise "a".',
  },
  {
    id: 'extra-prepositions',
    topic: 'ssc-extras',
    ruleNumber: 'Bonus 3',
    title: 'Preposition & Redundancy Traps',
    summary: 'SSC frequently inserts extra wrong prepositions or confuses fixed prepositional pairs.',
    table: {
      headers: ['Rule / Pair', 'Correct Usage', 'Common Wrong Form'],
      rows: [
        ['Cope', 'Cope with (manage)', 'Cope up with (wrong)'],
        ['Comprise', 'Comprise (Active = consists of)', 'Comprises of (wrong in active)'],
        ['Prefer / Senior / Junior / Superior / Inferior', 'Always take "to" (NOT than)', 'Senior than / Prefer than (wrong)'],
        ['Die', 'of (disease), from (wound/hunger), for (country), in (accident/war)', 'Died from cancer (wrong)'],
        ['Between vs Among', 'Between (2); Among (>2)', 'Between the five boys (wrong)'],
        ['Beside vs Besides', 'Beside (next to); Besides (in addition to)', 'Mixing up location vs addition'],
        ['No Preposition (Active)', 'Discuss, describe, emphasize, order, resemble, reach, enter (a room), await', 'Discuss about, order for, resemble to (wrong)'],
      ],
    },
    examples: [
      {
        sentence: 'The committee discussed about the budget proposal.',
        wrongPart: 'about',
        correction: '(remove "about")',
        note: '"Discuss" is transitive and already means "talk about".',
      },
      {
        sentence: 'He is senior than me by four years.',
        wrongPart: 'than',
        correction: 'to',
        note: 'Latin comparatives (-ior) and "prefer" take "to".',
      },
    ],
    trick: 'Never write "return back", "repeat again", "cope up with", "comprise of", or "discuss about".',
  },
  {
    id: 'extra-voice-narration',
    topic: 'ssc-extras',
    ruleNumber: 'Bonus 4',
    title: 'Active–Passive Voice & Direct–Indirect Narration Matrix',
    summary: 'Essential transformation rules that carry heavy weightage in SSC CGL Tier-II.',
    table: {
      headers: ['Tense / Type', 'Passive Conversion', 'Narration Backshift (Past Reporting Verb)'],
      rows: [
        ['Simple Present (V1)', 'is / am / are + V3', 'Simple Past (V2)'],
        ['Present Continuous (is/am/are + V4)', 'is / am / are + being + V3', 'Past Continuous (was/were + V4)'],
        ['Present Perfect (has/have + V3)', 'has / have + been + V3', 'Past Perfect (had + V3)'],
        ['Simple Past (V2)', 'was / were + V3', 'Past Perfect (had + V3)'],
        ['Past Continuous (was/were + V4)', 'was / were + being + V3', 'Past Perfect Continuous (had been + V4)'],
        ['Past Perfect (had + V3)', 'had + been + V3', 'No change (stays had + V3)'],
        ['Modals (will/can/may/must + V1)', 'modal + be + V3', 'would / could / might / had to'],
        ['Time/Place words', '—', 'now→then, today→that day, yesterday→previous day, tomorrow→next day, here→there, this→that'],
      ],
    },
    examples: [
      { sentence: 'Passive never applies to Present/Past/Future Perfect Continuous or Future Continuous.', correct: true },
      { sentence: 'He said, "Honesty is the best policy." → He said that honesty is the best policy.', note: 'Universal truths do NOT backshift in Indirect Speech.', correct: true },
    ],
    trick: 'Passive voice ALWAYS keeps the tense unchanged and ALWAYS ends with a V3 form!',
  },
  {
    id: 'extra-adj-adv',
    topic: 'ssc-extras',
    ruleNumber: 'Bonus 5',
    title: 'Adjectives, Adverbs, Inversion & Parallelism',
    summary: 'Precision rules covering degree traps, correlative conjunctions, and negative inversion.',
    table: {
      headers: ['Pattern / Pair', 'Exact Distinction'],
      rows: [
        ['Few / A few / The few (countable)', 'Few = almost none (−) · A few = some (+) · The few = all that exist'],
        ['Little / A little / The little (uncountable)', 'Little = almost none (−) · A little = some (+) · The little = all that exists'],
        ['Hardly / Scarcely … when', 'Always pair with "when/before" + inversion (Hardly had he arrived when...)'],
        ['No sooner … than', 'Always pair with "than" + inversion (No sooner did he see me than...)'],
        ['The + comparative, the + comparative', 'Parallel structure: "The higher you go, the cooler it gets."'],
        ['Too … to', 'Negative result: "too weak to walk" (= so weak that he cannot walk)'],
        ['Elder vs Older', 'Elder (blood relatives, no "than") · Older (age/things, takes "than")'],
        ['Farther vs Further', 'Farther (physical distance) · Further (additional / next)'],
      ],
    },
    examples: [
      {
        sentence: 'No sooner had the train left when it started raining.',
        wrongPart: 'when',
        correction: 'than',
        note: '"No sooner" always pairs with "than" ("Hardly/Scarcely" pairs with "when").',
      },
      {
        sentence: 'Hardly he had reached home when the lights went out.',
        wrongPart: 'he had',
        correction: 'had he',
        note: 'Negative adverb at the start triggers subject–verb inversion.',
      },
    ],
    trick: 'Mnemonic: "No sooNer" has N → thaN. "Hardly / Scarcely" → When.',
  },
];

export const SSC_EXTRA_MCQS: GrammarPracticeMCQ[] = [
  {
    id: 'extra-mcq-1',
    topic: 'ssc-extras',
    question: 'Spot the error: "No sooner had (1)/ the speaker begun (2)/ when the mic failed. (3)/ No error (4)"',
    options: ['(1) No sooner had', '(2) the speaker begun', '(3) when the mic failed', '(4) No error'],
    answerIndex: 2,
    explanation: '"No sooner" always pairs with "than", not "when".',
  },
  {
    id: 'extra-mcq-2',
    topic: 'ssc-extras',
    question: 'Spot the error: "The manager, along with (1)/ his assistants, are attending (2)/ the conference today. (3)/ No error (4)"',
    options: ['(1) The manager, along with', '(2) his assistants, are attending', '(3) the conference today', '(4) No error'],
    answerIndex: 1,
    explanation: 'With "along with", the verb agrees with the first subject ("The manager") → "is attending".',
  },
  {
    id: 'extra-mcq-3',
    topic: 'ssc-extras',
    question: 'Choose the right option: "She is senior ______ me by three years."',
    options: ['than', 'to', 'from', 'over'],
    answerIndex: 1,
    explanation: 'Latin comparative adjectives (senior, junior, superior, inferior, prefer) take "to".',
  },
  {
    id: 'extra-mcq-4',
    topic: 'ssc-extras',
    question: 'Fill in the blanks: "He is ______ honest officer and graduated from ______ European university."',
    options: ['a, an', 'an, a', 'an, an', 'a, a'],
    answerIndex: 1,
    explanation: '"honest" starts with a vowel sound (/ɒ/) → an; "European" starts with consonant sound (/j/) → a.',
  },
  {
    id: 'extra-mcq-5',
    topic: 'ssc-extras',
    question: 'Spot the error: "We must learn (1)/ to cope up with (2)/ sudden exam changes. (3)/ No error (4)"',
    options: ['(1) We must learn', '(2) to cope up with', '(3) sudden exam changes', '(4) No error'],
    answerIndex: 1,
    explanation: 'The correct idiom is "cope with" (omit the redundant "up").',
  },
];
