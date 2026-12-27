export type GrammarTopicId =
  | 'all'
  | 'nouns'
  | 'pronouns'
  | 'verbs'
  | 'tenses'
  | 'question-tags'
  | 'additions'
  | 'phrasal-verbs'
  | 'root-words'
  | 'ssc-extras';

export interface GrammarExample {
  sentence: string;
  wrongPart?: string;
  correction?: string;
  note?: string;
  examTag?: string;
  correct?: boolean;
}

export interface GrammarRuleCard {
  id: string;
  topic: Exclude<GrammarTopicId, 'all'>;
  ruleNumber: string;
  title: string;
  formula?: string;
  summary: string;
  keyWords?: string[];
  examples: GrammarExample[];
  trick?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GrammarPracticeMCQ {
  id: string;
  topic: Exclude<GrammarTopicId, 'all'>;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  examTag?: string;
}

export interface VerbFormRow {
  v1: string;
  v2: string;
  v3: string;
  v4: string;
  note?: string;
  group: 'strong' | 'unchanged' | 'confused';
  meaning?: string;
}

export interface TenseMasterRow {
  index: number;
  name: string;
  time: 'Present' | 'Past' | 'Future';
  aspect: 'Simple' | 'Continuous' | 'Perfect' | 'Perfect Continuous';
  structure: string;
  clueWords: string;
  example: string;
  pinni: {
    positive: string;
    interrogative: string;
    negative: string;
    negInterrogative: string;
  };
  timelineNote: string;
}

export interface RootWordEntry {
  word: string;
  meaning: string;
  synonyms?: string;
  antonyms?: string;
}

export interface RootWordFamily {
  id: string;
  root: string;
  meaning: string;
  words: RootWordEntry[];
}

export interface PhrasalVerbLesson {
  id: string;
  baseVerb: string;
  items: {
    phrase: string;
    meaning: string;
    example: string;
    extraExample?: string;
  }[];
}
