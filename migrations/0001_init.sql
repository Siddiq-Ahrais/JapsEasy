-- ============================================================================
-- JapsEasy D1 Schema Migration 0001: Initial Tables & Covering Indexes
-- Dialect: Cloudflare D1 (SQLite 3)
-- Timestamps: Unix epoch milliseconds (INTEGER)
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Users (instant zero-friction guest profile + optional handle/email/recovery upgrade)
CREATE TABLE IF NOT EXISTS users (
  id                TEXT    PRIMARY KEY,
  handle            TEXT    NOT NULL,
  email_optional    TEXT,
  guest_token_hash  TEXT,
  lang_ui           TEXT    NOT NULL DEFAULT 'id' CHECK (lang_ui IN ('id', 'en')),
  current_jlpt      TEXT    NOT NULL DEFAULT 'N5' CHECK (current_jlpt IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_optional
  ON users (email_optional)
  WHERE email_optional IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_guest_token_hash
  ON users (guest_token_hash)
  WHERE guest_token_hash IS NOT NULL;

-- 2. Sessions (Web Crypto 32-byte random token -> SHA-256 hex stored as PRIMARY KEY)
CREATE TABLE IF NOT EXISTS sessions (
  token_hash        TEXT    PRIMARY KEY,
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at        INTEGER NOT NULL,
  created_at        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id
  ON sessions (user_id);

CREATE INDEX IF NOT EXISTS idx_sessions_expires_at
  ON sessions (expires_at);

-- 3. Lesson Progress (tracks the 4-Step Conversation-First Loop per lesson across N5-N1)
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id         TEXT    NOT NULL,
  jlpt_level        TEXT    NOT NULL CHECK (jlpt_level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  listening_done    INTEGER NOT NULL DEFAULT 0 CHECK (listening_done IN (0, 1)),
  shadowing_done    INTEGER NOT NULL DEFAULT 0 CHECK (shadowing_done IN (0, 1)),
  roleplay_done     INTEGER NOT NULL DEFAULT 0 CHECK (roleplay_done IN (0, 1)),
  best_score        INTEGER NOT NULL DEFAULT 0 CHECK (best_score BETWEEN 0 AND 100),
  completed_at      INTEGER,
  updated_at        INTEGER NOT NULL,
  PRIMARY KEY (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_jlpt
  ON lesson_progress (user_id, jlpt_level);

-- 4. Micro-SRS Items (max 3 correction/phrase cards saved per session, SM-2 scheduled)
CREATE TABLE IF NOT EXISTS srs_items (
  id                TEXT    PRIMARY KEY,
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id         TEXT    NOT NULL,
  jlpt_level        TEXT    NOT NULL CHECK (jlpt_level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  surface_ja        TEXT    NOT NULL,
  reading           TEXT    NOT NULL DEFAULT '',
  romaji            TEXT    NOT NULL DEFAULT '',
  gloss_en          TEXT    NOT NULL,
  gloss_id          TEXT    NOT NULL,
  register_note     TEXT    NOT NULL DEFAULT '',
  due_at            INTEGER NOT NULL,
  interval_d        INTEGER NOT NULL DEFAULT 1 CHECK (interval_d >= 0),
  ease              REAL    NOT NULL DEFAULT 2.5 CHECK (ease >= 1.3 AND ease <= 3.5),
  reps              INTEGER NOT NULL DEFAULT 0 CHECK (reps >= 0),
  lapses            INTEGER NOT NULL DEFAULT 0 CHECK (lapses >= 0),
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_srs_items_user_due
  ON srs_items (user_id, due_at);

CREATE UNIQUE INDEX IF NOT EXISTS idx_srs_items_user_lesson_surface
  ON srs_items (user_id, lesson_id, surface_ja);

CREATE INDEX IF NOT EXISTS idx_srs_items_user_jlpt
  ON srs_items (user_id, jlpt_level);

-- 5. Roleplay Chat Sessions (rolling EN summary + turn counter + last provider used)
CREATE TABLE IF NOT EXISTS chat_sessions (
  id                TEXT    PRIMARY KEY,
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id         TEXT    NOT NULL,
  jlpt_level        TEXT    NOT NULL CHECK (jlpt_level IN ('N5', 'N4', 'N3', 'N2', 'N1')),
  register          TEXT    NOT NULL CHECK (register IN ('teineigo', 'futsuukei')),
  summary_en        TEXT    NOT NULL DEFAULT '',
  turns_used        INTEGER NOT NULL DEFAULT 0 CHECK (turns_used >= 0),
  provider_used     TEXT    NOT NULL DEFAULT 'tier5-fallback',
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_user_updated
  ON chat_sessions (user_id, updated_at DESC);

-- 6. Roleplay Chat Turns (composite PK natively indexes recent 4-turn rolling window)
CREATE TABLE IF NOT EXISTS chat_turns (
  session_id        TEXT    NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  turn_no           INTEGER NOT NULL CHECK (turn_no >= 1),
  role              TEXT    NOT NULL CHECK (role IN ('user', 'assistant')),
  text_ja           TEXT    NOT NULL,
  text_en           TEXT    NOT NULL DEFAULT '',
  fix_note          TEXT    NOT NULL DEFAULT '',
  tip_en            TEXT    NOT NULL DEFAULT '',
  next_hint         TEXT    NOT NULL DEFAULT '',
  created_at        INTEGER NOT NULL,
  PRIMARY KEY (session_id, turn_no)
);

-- 7. Daily Quota (UTC calendar day YYYY-MM-DD; only incremented on shared free-tier AI/STT)
CREATE TABLE IF NOT EXISTS daily_quota (
  user_id           TEXT    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day_utc           TEXT    NOT NULL,
  ai_turns          INTEGER NOT NULL DEFAULT 0 CHECK (ai_turns >= 0),
  stt_sec           INTEGER NOT NULL DEFAULT 0 CHECK (stt_sec >= 0),
  PRIMARY KEY (user_id, day_utc)
);
