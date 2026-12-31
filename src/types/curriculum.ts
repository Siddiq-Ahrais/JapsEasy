export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
export type ActiveJlptLevel = 'N5' | 'N4' | 'N3';
export type RegisterMode = 'teineigo' | 'futsuukei';
export type RegisterSafetyLevel =
  | 'safe-everywhere'
  | 'friends-only'
  | 'anime-caution'
  | 'rude-to-strangers';

export interface RubySegment {
  /** Surface kanji/kana text shown as base */
  base: string;
  /** Furigana reading in hiragana; omitted for pure kana/punctuation */
  rt?: string;
}

export interface TokenSegment {
  /** Exact surface substring as it appears in the utterance */
  surface: string;
  /** Hiragana reading of this token (same as surface if pure kana) */
  reading: string;
  /** Modified Hepburn ASCII romaji */
  romaji: string;
  /** Stable key into static dictionary.json; null for punctuation/particles omitted from lookup */
  dictId: string | null;
  /** True for 。、！？「」 etc. — non-clickable in Tap-to-Lookup */
  isPunctuation?: boolean;
  /** Optional fine-grained ruby breakdown for <ruby> rendering */
  ruby?: RubySegment[];
}

export interface UtteranceVariant {
  /** Full Japanese text (kanji + kana) */
  text_ja: string;
  /** Pure hiragana/katakana reading (for accessibility & TTS fallback) */
  reading_kana: string;
  /** Pre-rendered HTML-safe ruby string or structured segments */
  ruby_segments: RubySegment[];
  /** Modified Hepburn ASCII romaji */
  romaji: string;
  /** Pre-segmented clickable tokens for instant <50ms Tap-to-Lookup */
  tokens: TokenSegment[];
}

export interface DualRegisterPair {
  /** Polite real-world Japanese (desu/masu or office keigo where appropriate) */
  teineigo: UtteranceVariant;
  /** Natural casual / anime-adjacent plain form */
  futsuukei: UtteranceVariant;
  /** Pragmatic safety level of using the futsuukei line in real life */
  safetyLevel: RegisterSafetyLevel;
  /** Concise key grammatical shifts shown as chips (e.g., "~te imasu -> ~teru") */
  keyTransformations: string[];
  /** Anime-bridge cultural & register warning (EN) */
  animeBridgeNote_en: string;
  /** Anime-bridge cultural & register warning (natural ID) */
  animeBridgeNote_id: string;
}

export interface DialogSpeaker {
  id: 'A' | 'B';
  name_ja: string;
  name_romaji: string;
  role_en: string;
  role_id: string;
  /** Suggested Web Speech API pitch/rate tweak for distinct two-person audio */
  ttsHint: {
    voiceGenderPref: 'male' | 'female' | 'neutral';
    rate: number; // e.g., 0.92 for N5, 1.0 for N4, 1.05 for N3
    pitch: number; // e.g., 0.95 - 1.1
  };
}

export interface DialogTurn {
  turnNo: number; // 1-indexed
  speakerId: 'A' | 'B';
  /** Concise EN pivot translation (shared meaning across registers) */
  en: string;
  /** Natural Indonesian translation */
  id: string;
  /** Side-by-side Teineigo & Futsuukei annotated versions */
  dualRegister: DualRegisterPair;
  /** Optional pronunciation/intonation callout (e.g., un vs uun, rendaku 650 yen) */
  pronunciationTip?: {
    en: string;
    id: string;
  };
}

export interface FallbackParsedReply {
  /** Mirrors live AI pipe format: JA|EN|FIX|TIP|NEXT */
  ja: string;
  reading_kana: string;
  romaji: string;
  en: string;
  id: string;
  fix: string; // "ok" or concise grammar/register correction
  tip: string; // concise pragmatic/grammar note
  next: string; // short guidance for learner's next move (or "COMPLETE")
}

export interface FallbackBranchOption {
  id: string;
  /** Choice label shown to learner in Tier-5 Guided Fallback */
  userPrompt_ja: string;
  userPrompt_romaji: string;
  userPrompt_en: string;
  userPrompt_id: string;
  /** Register/style tag so learner sees how choices change feedback */
  styleTag: 'polite' | 'casual' | 'clarify' | 'recovery';
  /** Deterministic assistant reply formatted identically to live AI output */
  assistantReply: FallbackParsedReply;
  /** Next node ID in tree, or null when mission completes */
  nextNodeId: string | null;
}

export interface FallbackTurnNode {
  nodeId: string;
  turnIndex: number; // 1..4
  /** Contextual cue shown above choice buttons */
  promptCue_en: string;
  promptCue_id: string;
  options: FallbackBranchOption[];
}

export interface RoleplayScenario {
  scenarioId: string;
  recommendedRegister: RegisterMode;
  allowRegisterToggle: boolean;
  maxTurns: 8 | 10;
  /** Mission briefing displayed to learner */
  mission_en: string;
  mission_id: string;
  /** Concrete 3-item checklist learner aims to achieve during roleplay */
  checklist_en: string[];
  checklist_id: string[];
  /**
   * Compressed EN system starter prompt (< 90 tokens) appended after the static cached
   * JapsEasy global system prefix to maximize Groq/Cerebras prompt-cache hits.
   */
  compressedSystemPrompt_en: string;
  /** Opening assistant turn to kick off the chat without burning a turn */
  openingTurn: {
    teineigo: FallbackParsedReply;
    futsuukei: FallbackParsedReply;
  };
  /**
   * Tier-5 0-Token Guided Dialogue Fallback Tree (3-4 branching turns).
   * Guarantees 100% playable roleplay offline or when all AI providers return 429/quota-exhausted.
   */
  fallbackTree: {
    startNodeId: string;
    nodes: Record<string, FallbackTurnNode>;
    completionMessage_en: string;
    completionMessage_id: string;
  };
}

export interface StarterSrsPhrase {
  id: string; // e.g., "srs-n5-03-01"
  lesson_id: string; // matches D1 srs_items.lesson_id
  jlpt_level: ActiveJlptLevel; // matches D1 srs_items.jlpt_level
  surface_ja: string; // matches D1 srs_items.surface_ja
  reading: string; // matches D1 srs_items.reading
  romaji: string; // matches D1 srs_items.romaji
  gloss_en: string; // matches D1 srs_items.gloss_en
  gloss_id: string; // matches D1 srs_items.gloss_id
  register_note: string; // matches D1 srs_items.register_note
  example_ja: string;
  example_id: string;
}

export interface LessonModule {
  id: string; // e.g., "n5-03"
  jlpt_level: ActiveJlptLevel;
  cefr: 'A1' | 'A2' | 'B1';
  order: number;
  status: 'active';
  title_en: string;
  title_id: string;
  subtitle_en: string;
  subtitle_id: string;
  estimatedMinutes: number;
  canDo_en: string[];
  canDo_id: string[];
  grammarFocus: string[];
  animeBridgeHighlight_en: string;
  animeBridgeHighlight_id: string;
  speakers: [DialogSpeaker, DialogSpeaker];
  turns: DialogTurn[];
  roleplay: RoleplayScenario;
  starterSrsPhrases: StarterSrsPhrase[];
}

export interface RoadmapModule {
  id: string; // e.g., "n2-01"
  jlpt_level: 'N2' | 'N1';
  cefr: 'B2' | 'C1';
  order: number;
  status: 'roadmap';
  title_en: string;
  title_id: string;
  summary_en: string;
  summary_id: string;
  canDoMilestones_en: string[];
  canDoMilestones_id: string[];
  grammarPreview: string[];
  estimatedHours: number;
  prerequisiteRule: {
    requiredLevel: 'N3' | 'N2';
    minModulesCompleted: number;
    totalModulesInRequiredLevel: number;
    description_en: string;
    description_id: string;
  };
}

export interface PlacementQuestion {
  id: string;
  jlpt_level: ActiveJlptLevel;
  prompt_id: string;
  prompt_en: string;
  options: { id: string; en: string }[];
  correctIndex: number;
  explanation_id: string;
  explanation_en: string;
}
