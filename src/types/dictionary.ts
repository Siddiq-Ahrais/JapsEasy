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
}

export interface DictEntry {
  /** Stable lookup key referenced by TokenSegment.dictId (e.g., "w_obentou") */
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
  /** Concise English gloss (curated from JMdict CC BY-SA 4.0) */
  gloss_en: string;
  /** Original JapsEasy natural Indonesian gloss (never copied from third-party copyrighted ID packs) */
  gloss_id: string;
  /** Kanji decomposition (empty array for kana-only words) */
  kanji_breakdown: KanjiComponent[];
  register_note: DictionaryRegisterNote;
  /** Original JapsEasy example sentence */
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

export type DictFilter = 'all' | 'N5' | 'N4' | 'N3' | 'casual' | 'polite'
