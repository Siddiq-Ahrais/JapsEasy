-- ============================================================================
-- JapsEasy D1 Schema Migration 0003: Revoke Legacy Pre-Auth Guest Sessions
-- Removes any anonymous sessions created before strict username/password auth
-- ============================================================================

DELETE FROM sessions
 WHERE user_id IN (
   SELECT id FROM users WHERE username_lower IS NULL OR password_hash IS NULL
 );
