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
  /** Optional Tokyo pitch accent downstep integer for P2 Kanjium integration (null in MVP) */
  pitch_accent?: number | null;
}

export interface DictionaryFile {
  schemaVersion: '1.0.0';
  generatedAt: string;
  totalEntries: number;
  licenseRef: '/credits';
  /** Keyed map for O(1) instant Tap-to-Lookup by dictId */
  entries: Record<string, DictEntry>;
}

export type DictFilter = 'all' | 'lesson' | 'N5' | 'N4' | 'N3' | 'casual' | 'polite';

export interface KanjiCatalogEntry {
  char: string;
  jlpt: 'N5' | 'N4' | 'N3';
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
  jlpt: 'N5' | 'N4' | 'N3';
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
