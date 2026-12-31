-- ============================================================================
-- JapsEasy D1 Schema Migration 0002: Username + Password Authentication
-- Additive migration (zero email required; unique case-insensitive username)
-- ============================================================================

ALTER TABLE users ADD COLUMN username TEXT;
ALTER TABLE users ADD COLUMN username_lower TEXT;
ALTER TABLE users ADD COLUMN password_salt TEXT;
ALTER TABLE users ADD COLUMN password_hash TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username_lower
  ON users (username_lower)
  WHERE username_lower IS NOT NULL;
