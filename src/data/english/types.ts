export type EnglishVaultSection =
  | 'overview'
  | 'grammar'
  | 'synonyms'
  | 'antonyms'
  | 'ows'
  | 'idioms'
  | 'phrasal-verbs'
  | 'fixed-prepositions'
  | 'spellings'
  | 'homonyms'
  | 'reading';

export interface OwsEntry {
  id: string;
  word: string;
  meaning: string;
  hindi?: string;
  example: string;
  trick: string;
  category:
    | 'People & Traits'
    | 'Phobia & Mania'
    | 'Study & Science'
    | 'Killing (-cide)'
    | 'Places & Groups'
    | 'Speech & Writing'
    | 'Law & Governance'
    | 'Actions & States'
    | 'Nature & Objects';
}

export interface IdiomEntry {
  id: string;
  idiom: string;
  meaning: string;
  hindi?: string;
  example: string;
  trick: string;
  highFreq?: boolean;
}

export interface PhrasalVerbEntry {
  id: string;
  phrase: string;
  baseVerb: string;
  meaning: string;
  hindi?: string;
  example: string;
  trick: string;
}

export type FixedPrepGroup = 'WITH' | 'FROM' | 'TO' | 'OF' | 'AT';

export interface FixedPrepEntry {
  id: string;
  word: string;
  preposition: FixedPrepGroup;
  altNote?: string;
  meaning: string;
  example: string;
  trick: string;
}

export interface SynAntEntry {
  id: string;
  kind: 'synonym' | 'antonym';
  word: string;
  pos: string;
  hindi: string;
  match: string;
  matchHindi?: string;
  example: string;
  trick: string;
}

export interface SpellingEntry {
  id: string;
  word: string;
  wrong?: string;
  highFreq?: 'tier1' | 'top' | 'core';
  trick: string;
  meaning?: string;
}

export interface HomonymEntry {
  id: string;
  word: string;
  pairLabel?: string;
  kind: 'homonym' | 'homophone';
  meaningA: string;
  exampleA: string;
  meaningB: string;
  exampleB: string;
  trick: string;
  hindi?: string;
}
