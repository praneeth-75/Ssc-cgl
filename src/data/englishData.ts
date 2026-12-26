import { FormulaSection } from './types';

export const ENGLISH_SECTIONS: FormulaSection[] = [
  {
    id: 'english-grammar-rules',
    number: '01',
    title: 'Grammar Rules',
    subtitle: 'Subject–Verb agreement, tenses, conditionals, prepositions, voice, narration & articles',
    category: 'eng-grammar',
    cards: [
      {
        id: 'eng-sva-rules',
        title: 'Subject–Verb Agreement (Core Rules)',
        level: 'Tier-1',
        tags: ['grammar', 'subject verb', 'sva', 'either or', 'neither nor', 'along with', 'each', 'every'],
        formulas: [
          { label: 'As well as / Along with / Together with', formula: 'Verb agrees with the FIRST subject' },
          { label: 'Either…or / Neither…nor / Not only…but also', formula: 'Verb agrees with the NEAREST subject' },
          { label: 'Each / Every / Everyone / Nobody / One of', formula: 'Always takes a SINGULAR verb (+ plural noun after "one of")' },
          { label: 'A number of vs. The number of', formula: 'A number of + Pl. Noun + PL. Verb  ·  The number of + Pl. Noun + SG. Verb' },
          { label: 'Many a / More than one', formula: 'Many a + SG. Noun + SG. Verb  ·  Many + Pl. Noun + Pl. Verb' },
        ],
        back: {
          example: {
            problem: 'Spot the error: "Neither the captain nor the players was ready for the toss."',
            steps: [
              'Identify connector: "Neither…nor".',
              'Nearest subject to verb is "the players" (plural).',
              'Replace singular "was" with plural "were".',
            ],
            answer: 'Replace "was" with "were"',
          },
          shortcuts: [
            '"One of the + Plural Noun + who/that" takes a PLURAL verb (antecedent is the plural noun!).',
            'Uncountable nouns (luggage, scenery, furniture, information, advice, poetry) take NO "s" and ALWAYS singular verb.',
            'Scissors, trousers, spectacles, binoculars take a plural verb unless preceded by "A pair of".',
          ],
        },
      },
      {
        id: 'eng-tenses-conditionals',
        title: 'Tenses & Conditional Sentences',
        level: 'Tier-1',
        tags: ['tense', 'conditional', 'if clause', 'since', 'for', 'had', 'would have', 'hardly', 'scarcely'],
        formulas: [
          { label: 'Type 0 (Universal Truth)', formula: 'If + Simple Present , Simple Present' },
          { label: 'Type 1 (Real / Likely Future)', formula: 'If + Simple Present , will/shall/can + V1' },
          { label: 'Type 2 (Imaginary Present)', formula: 'If + V2 / were , would + V1' },
          { label: 'Type 3 (Unfulfilled Past)', formula: 'If + had + V3 , would have + V3' },
          { label: 'Since vs. For', formula: 'Since = point of time (2020, Monday) · For = duration (3 hrs, 5 yrs)' },
          { label: 'Two Past Actions (earlier vs. later)', formula: 'Earlier = had + V3  ·  Later = V2  (Before/After rule)' },
        ],
        back: {
          example: {
            problem: 'Improve: "If he would have studied harder, he would have cleared Tier-2."',
            steps: [
              'This is a Type 3 unfulfilled past conditional.',
              'NEVER put "would have" inside the if-clause.',
              'Change "If he would have studied" → "If he had studied" (or "Had he studied").',
            ],
            answer: 'If he had studied harder',
          },
          shortcuts: [
            'Inversion shortcut: "Had I known" = "If I had known" · "Were I a bird" = "If I were a bird".',
            'With "It is high time / It is time + Subject", ALWAYS use V2 (past simple), e.g., "It is high time we left."',
            '"Hardly / Scarcely…when" and "No sooner…than" require inversion (did/had before subject).',
          ],
        },
      },
      {
        id: 'eng-prepositions-fixed',
        title: 'High-Frequency Fixed Prepositions',
        level: 'Tier-2',
        tags: ['preposition', 'fixed', 'in', 'on', 'at', 'by', 'with', 'to', 'of', 'from'],
        formulas: [
          { label: 'No Preposition Needed', formula: 'Discuss, Describe, Comprise, Resemble, Order, Enter (place), Attack' },
          { label: 'Always takes "TO" (not "than")', formula: 'Senior, Junior, Superior, Inferior, Prior, Prefer, Elder' },
          { label: 'Die OF / FROM / FOR / IN', formula: 'Disease → OF · Cause/wound → FROM · Country → FOR · Accident → IN' },
          { label: 'Abide / Accused / Congratulate', formula: 'Abide BY · Accused OF · Congratulate ON · Fond OF · Good AT' },
          { label: 'Between vs. Among', formula: 'Between = 2 (or mutual relation) · Among = 3 or more' },
          { label: 'Beside vs. Besides', formula: 'Beside = next to · Besides = in addition to' },
        ],
        back: {
          example: {
            problem: 'Fill blank: "He is senior ___ me, yet he prefers tea ___ coffee."',
            steps: [
              'Latin comparatives ending in -ior (senior, junior, superior, inferior) take "to".',
              'The verb "prefer" also takes "to" (never "than").',
            ],
            answer: 'to , to',
          },
          shortcuts: [
            'Time prepositions pyramid: AT (exact time) < ON (day/date) < IN (month/year/season).',
            'Avoid redundant pairs: "Cope up with" (✗) → "Cope with" (✓) · "Comprises of" (✗) → "Comprises" (✓).',
            '"Look forward to / Accustomed to / Used to / Addicted to" take V1 + ing (gerund)!',
          ],
        },
      },
      {
        id: 'eng-voice-narration',
        title: 'Active–Passive Voice & Direct–Indirect Speech',
        level: 'Tier-2',
        tags: ['active', 'passive', 'voice', 'narration', 'direct', 'indirect', 'speech', 'tier 2'],
        miniTable: {
          headers: ['Active / Direct', 'Passive Form', 'Indirect Shift'],
          rows: [
            ['V1 / V1+s (Present)', 'is/am/are + V3', 'V2 (Simple Past)'],
            ['V2 (Simple Past)', 'was/were + V3', 'had + V3'],
            ['is/am/are + V-ing', 'is/am/are + being + V3', 'was/were + V-ing'],
            ['has/have + V3', 'has/have + been + V3', 'had + V3'],
            ['Modal (can/will) + V1', 'Modal + be + V3', 'could / would + V1'],
          ],
        },
        tip: 'In Passive, "by" is replaced by known TO, married TO, surprised AT, pleased WITH, contained IN.',
        back: {
          example: {
            problem: 'Convert to Passive: "Someone has stolen my bike."',
            steps: [
              'Tense: Present Perfect (has + V3) → Passive uses "has/have + been + V3".',
              'Object "my bike" becomes singular subject → "has been stolen".',
              'Drop vague agent "by someone".',
            ],
            answer: 'My bike has been stolen.',
          },
          shortcuts: [
            'In Indirect Speech: yesterday → the previous day · tomorrow → the next day · ago → before · today → that day.',
            'Universal truths & habits DO NOT shift tense in Indirect Speech.',
            'In interrogative narration, remove "that" and use normal Statement order (S + V), never V + S.',
          ],
        },
      },
      {
        id: 'eng-pronouns-articles-modifiers',
        title: 'Pronouns, Articles & Degrees of Comparison',
        level: 'Basics',
        tags: ['article', 'a', 'an', 'the', 'pronoun', '231', '123', 'few', 'little', 'comparative'],
        formulas: [
          { label: 'Pronoun Order Rule', formula: 'Positive act: 2-3-1 (You, he & I) · Guilt/negative: 1-2-3 (I, you & he)' },
          { label: 'A / AN (Sound Rule)', formula: 'Use sound, NOT letter: AN hour, AN honest man, AN MBA · A university, A one-eyed man' },
          { label: 'Few (Countable) vs. Little (Uncount.)', formula: 'Few/Little = hardly any · A few/A little = some · The few/The little = all available' },
          { label: 'Comparative Parallelism', formula: 'The + Comparative…, The + Comparative… (The higher you go, the cooler it is)' },
          { label: 'Two Things Comparison', formula: 'Always use COMPARATIVE, not superlative (better of the two)' },
        ],
        back: {
          example: {
            problem: 'Spot error: "I, you and he have won the match."',
            steps: [
              'Winning the match is a positive sentence.',
              'Positive order is 2-3-1 (You, he and I), not 1-2-3.',
            ],
            answer: 'You, he and I have won the match.',
          },
          shortcuts: [
            'After "than" or "as" in subject comparison, use subjective pronoun (He is taller than I).',
            'Never use double comparatives/superlatives (more better ✗, most tallest ✗).',
            '"The" is used before rivers, oceans, mountain ranges, unique bodies, superlatives & musical instruments.',
          ],
        },
      },
    ],
  },
  {
    id: 'english-vocabulary',
    number: '02',
    title: 'Vocabulary Essentials',
    subtitle: 'High-yield root words, one-word substitutions, idioms & confusing word pairs',
    category: 'eng-vocab',
    cards: [
      {
        id: 'eng-root-words',
        title: 'High-Yield Greek & Latin Root Words',
        level: 'Tier-1',
        tags: ['vocabulary', 'root words', 'prefix', 'suffix', 'synonym', 'antonym', 'cide', 'phobia', 'mania'],
        miniTable: {
          headers: ['Root', 'Meaning', 'Exam Examples'],
          rows: [
            ['BEN / BON', 'Good / Well', 'Benevolent, Benign, Bonus'],
            ['MAL', 'Bad / Evil', 'Malevolent, Malice, Malign'],
            ['PHILE / PHOBIA', 'Love / Fear', 'Bibliophile, Xenophobia'],
            ['CIDE', 'Killing', 'Regicide (king), Genocide, Fratricide'],
            ['OMNI', 'All', 'Omniscient, Omnipotent, Omnipresent'],
            ['LOGY / GRAPHY', 'Study / Writing', 'Ornithology (birds), Calligraphy'],
            ['POLY / MONO', 'Many / One', 'Polyglot, Monogamy, Monopoly'],
            ['CHRON / LOC', 'Time / Place', 'Chronology, Anachronism, Dislocate'],
          ],
        },
        back: {
          example: {
            problem: 'One-word substitution: "A person who knows and speaks many languages."',
            steps: [
              'Split the meaning: Many = "Poly", Tongue/Language = "Glot" (or Lingual).',
              'Combine → Polyglot (or Multilingual).',
            ],
            answer: 'Polyglot',
          },
          shortcuts: [
            'Prefix "A-/AN-" = without (Atheist, Anonymous) · "AMBI-" = both (Ambidextrous, Ambiguous).',
            '"EU-" = good/pleasant (Eulogy, Euphemism) · "DYS-" = bad/difficult (Dysfunctional).',
            'Break unfamiliar synonym/antonym options into prefix + root + suffix before guessing.',
          ],
        },
      },
      {
        id: 'eng-one-word-subs',
        title: 'Must-Know One-Word Substitutions',
        level: 'Tier-1',
        tags: ['one word', 'substitution', 'ows', 'ssc pyq', 'vocabulary'],
        miniTable: {
          headers: ['Meaning', 'Word'],
          rows: [
            ['One who walks in sleep / talks in sleep', 'Somnambulist / Somniloquist'],
            ['One who loves mankind / hates mankind', 'Philanthropist / Misanthrope'],
            ['Government by few / wealthy / mob', 'Oligarchy / Plutocracy / Mobocracy'],
            ['Speech delivered without preparation', 'Extempore / Impromptu'],
            ['Handwriting that cannot be read', 'Illegible (sound: inaudible)'],
            ['That which cannot be corrected', 'Incorrigible'],
            ['One who looks at the bright / dark side', 'Optimist / Pessimist'],
            ['Study of coins / maps / insects', 'Numismatics / Cartography / Entomology'],
          ],
        },
        back: {
          example: {
            problem: 'Choose OWS: "A remedy for all diseases."',
            steps: [
              '"Pan" means ALL (like Pan-India, Pandemic).',
              'Panacea = universal cure for all diseases.',
            ],
            answer: 'Panacea',
          },
          shortcuts: [
            'Memorize pairs together: Theist/Atheist/Agnostic · Altruist/Egoist · Gullible/Incredulous.',
            'Confusion trap: Fatal = causing death · Fateful = important/decisive · Fatalist = believes in destiny.',
            'Confusion trap: Veteran = long experience · Novice/Tyro = beginner.',
          ],
        },
      },
      {
        id: 'eng-idioms-phrases',
        title: 'Top Repeated SSC CGL Idioms & Phrases',
        level: 'Tier-1',
        tags: ['idioms', 'phrases', 'proverbs', 'ssc pyq', 'meaning'],
        miniTable: {
          headers: ['Idiom', 'Meaning'],
          rows: [
            ['Break the ice', 'Start a conversation / ease awkwardness'],
            ['Bite the bullet', 'Face a tough situation bravely'],
            ['Burn the midnight oil', 'Study or work late into the night'],
            ['At the eleventh hour', 'At the very last moment'],
            ['Spill the beans', 'Reveal a secret accidentally'],
            ['Once in a blue moon', 'Very rarely'],
            ['A blessing in disguise', 'Good outcome from a bad event'],
            ['Throw in the towel', 'Admit defeat / give up'],
          ],
        },
        back: {
          example: {
            problem: 'Meaning of: "To add fuel to the fire" / "To bell the cat".',
            steps: [
              'Add fuel to the fire = make a bad situation worse.',
              'Bell the cat = take a dangerous initiative for everyone’s benefit.',
            ],
            answer: 'Worsen a conflict / Take a risky lead',
          },
          shortcuts: [
            'Eliminate literal word-for-word options — idioms are ALWAYS figurative.',
            'Watch tone: negative verbs (burn, spill, beat) usually match negative or intense meanings.',
            'Review 15–20 idioms daily by grouping themes (animals, colors, body parts).',
          ],
        },
      },
      {
        id: 'eng-confusing-spelling',
        title: 'Confusing Homophones & Spelling Traps',
        level: 'Basics',
        tags: ['spelling', 'homophones', 'confusing words', 'affect effect', 'principal principle'],
        formulas: [
          { label: 'Affect vs. Effect', formula: 'Affect = Verb (to influence) · Effect = Noun (result/outcome)' },
          { label: 'Principal vs. Principle', formula: 'Principal = head/main/money · Principle = rule/moral value' },
          { label: 'Advice vs. Advise', formula: 'Advice = Noun (take advice) · Advise = Verb (he advised me)' },
          { label: 'Accept / Except / Expect', formula: 'Accept = agree · Except = excluding · Expect = anticipate' },
          { label: 'Frequently Misspelled', formula: 'Accommodation · Committee · Embarrass · Necessary · Separate · Millennium · Queue' },
        ],
        back: {
          example: {
            problem: 'Choose correctly spelled word: Accomodation / Accommodation / Acomodation.',
            steps: [
              'Remember: double "c" AND double "m" — A-cc-o-mm-odation.',
            ],
            answer: 'Accommodation',
          },
          shortcuts: [
            'Mnemonic for "Necessary": 1 Collar (c), 2 Sleeves (s) — neCeSSary.',
            'Mnemonic for "Stationary vs. Stationery": A for At rest (StationAry) · E for Envelope/Pen (StationEry).',
            'Practice vs. Practise (British/SSC): C = Noun, S = Verb (same pattern as Advice/Advise).',
          ],
        },
      },
    ],
  },
  {
    id: 'english-reading-tricks',
    number: '03',
    title: 'Reading & Elimination Tricks',
    subtitle: 'Para-jumbles (PQRS), cloze test logic & fast error-spotting strategy',
    category: 'eng-reading',
    cards: [
      {
        id: 'eng-pqrs-cloze',
        title: 'Para-Jumble (PQRS) & Cloze Test Method',
        level: 'Tier-2',
        tags: ['pqrs', 'para jumble', 'cloze test', 'comprehension', 'reading', 'elimination'],
        formulas: [
          { label: '1. Find Opening Sentence', formula: 'Introduces topic with Full Noun (not he/she/it/this/however)' },
          { label: '2. Build Mandatory Pairs', formula: 'Noun → Pronoun · Question → Answer · Cause → Effect · Full Name → Surname' },
          { label: '3. Track Chronology & Connectors', formula: 'First → Then → However/But (contrast) → Therefore/Thus (conclusion)' },
          { label: '4. Cloze Test Tone Check', formula: 'Read full passage once → match positive/negative tone + grammar before options' },
          { label: '5. Collocation Check', formula: 'Pick words that naturally pair (take a decision, heavy rain, commit a crime)' },
        ],
        back: {
          example: {
            problem: 'Order: (P) It saves hours daily. (Q) Metro rail has transformed city travel. (R) Therefore, ridership keeps rising.',
            steps: [
              'Q introduces the full noun "Metro rail" → opener.',
              'P uses pronoun "It" referring to Metro rail → follows Q.',
              'R starts with conclusion connector "Therefore" → closer.',
            ],
            answer: 'Q → P → R',
          },
          shortcuts: [
            'Check the 4 options first! Often only 2 possible openers exist — eliminating 2 choices saves 30 seconds.',
            'Article shift trick: "A king…" ALWAYS comes before "The king…".',
            'In Cloze tests, look strictly at the word IMMEDIATELY before and after the blank (article a/an, preposition, verb form).',
          ],
        },
      },
    ],
  },
];
