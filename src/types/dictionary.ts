export type DictJlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | null;

export interface KanjiComponent {
  /** Single Joyo/common kanji character */
  char: string;
  /** Katakana on'yomi readings (curated common subset from KANJIDIC2) */
  readings_on: string[];
  /** Hiragana kun'yomi readings */
  readings_kun: string[];
  meaning_en: string;
  meaning_id: string;
  /** Japanese shinjitai stroke count (matches KANJIDIC2 / KanjiVG) */
  strokes: number;
  jlpt: DictJlptLevel;
}

export interface DictionaryRegisterNote {
  tag: 'neutral' | 'polite' | 'keigo' | 'casual' | 'anime-caution';
  en: string;
  id: string;
}

export interface DictionaryExample {
  ja: string;
  reading: string;
  romaji: string;
  en: string;
  id: string;
  tatoeba_id?: number;
}

export interface DictEntry {
  /** Stable lookup key referenced by TokenSegment.dictId (e.g., "w_obentou" or "oj_ada066edfd") */
  id: string;
  /** Canonical written surface form */
  surface: string;
  /** Hiragana/katakana reading */
  reading: string;
  /** Modified Hepburn ASCII romaji */
  romaji: string;
  jlpt: DictJlptLevel;
  /** Compact POS tags (e.g., "noun", "v5u", "v1", "adj-i", "adj-na", "expr", "adv", "prt") */
  pos: string[];
  /** Concise English gloss (curated from JMdict / OpenJLPT CC BY-SA 4.0) */
  gloss_en: string;
  /** Indonesian gloss (JapsEasy original, orme-jp/jlpt-kanji, or OMW 1.4 JP-EN-ID bridge) */
  gloss_id: string;
  /** Optional origin marker distinguishing 61 lesson words from full OpenJLPT N5-N3 dataset */
  source?: 'japseasy' | 'openjlpt';
  /** Optional JMdict sequence ID when linked to OpenJLPT / EDRDG */
  jmdict_id?: number;
  /** Kanji decomposition (empty array for kana-only words) */
  kanji_breakdown: KanjiComponent[];
  register_note: DictionaryRegisterNote;
  /** Curated lesson example or attributed Tatoeba example */
  example: DictionaryExample;
  /** Optional Tokyo pitch accent downstep integer from Kanjium (0=Heiban, 1=Atamadaka, 2..=Nakadaka/Odaka) */
  pitch_accent?: number | null;
  /** Optional alternate Tokyo pitch accent positions when a word has multiple common patterns */
  pitch_accents?: number[];
  /** Official JLPT-to-CEFR Dec 2025 sub-band reference for N2 (B1/B2) and N1 (B2/C1) */
  cefr_band?: 'B1/B2' | 'B2/C1';
}

export interface DictionaryFile {
  schemaVersion: '1.0.0';
  generatedAt: string;
  totalEntries: number;
  licenseRef: '/credits';
  /** Keyed map for O(1) instant Tap-to-Lookup by dictId */
  entries: Record<string, DictEntry>;
}

export type DictFilter = 'all' | 'lesson' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1' | 'casual' | 'polite';
export type JlptCatalogFilter = 'all' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface KanjiCatalogEntry {
  char: string;
  jlpt: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  strokes: number;
  grade: number | null;
  freq: number | null;
  radical: string;
  radical_number: number | null;
  readings_on: string[];
  readings_kun: string[];
  meaning_en: string;
  meaning_id: string;
  words: string[];
}

export interface KanjiCatalogFile {
  schemaVersion: '1.0.0';
  generatedAt: string;
  totalEntries: number;
  licenseRef: '/credits';
  entries: KanjiCatalogEntry[];
}

export interface GrammarExample {
  ja: string;
  furigana?: string;
  en: string;
}

export interface GrammarEntry {
  id: string;
  jlpt: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  pattern: string;
  romaji: string;
  meaning_en: string;
  meaning_id: string;
  formation: string;
  notes_en: string;
  tags: string[];
  examples: GrammarExample[];
}

export interface GrammarCatalogFile {
  schemaVersion: '1.0.0';
  generatedAt: string;
  totalEntries: number;
  licenseRef: '/credits';
  entries: GrammarEntry[];
}

export interface SynonymMember {
  id: string;
  surface: string;
  reading: string;
  jlpt: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
}

export interface SynonymCluster {
  id: string;
  pos: string;
  shared_en: string;
  shared_id: string;
  members: SynonymMember[];
}

export interface SynonymCatalogFile {
  schemaVersion: '1.0.0';
  generatedAt: string;
  totalClusters: number;
  totalLinkedWords: number;
  licenseRef: '/credits';
  clusters: Record<string, SynonymCluster>;
  wordToClusters: Record<string, string[]>;
}
