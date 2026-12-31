import { Hono } from 'hono'
import type { AppEnv } from '../types'
import type { Register } from '../schemas/api'
import { ByokProviderSchema, ChatStartRequestSchema, ChatTurnRequestSchema } from '../schemas/api'
import { authenticated } from '../auth/session'
import { failure, invalid, success } from '../http'
import { LESSON_PROMPTS } from '../data/lesson-prompts'
import { buildMessages, updateRunningSummaryEn, type HistoryRow } from '../ai/prompt'
import { routeTurn, runTier5GuidedFallback, type Byok, type AiResult } from '../ai/router'

export const chatRoutes = new Hono<AppEnv>()
type Session = { lesson_id: string, register: Register, turns_used: number, summary_en: string }

chatRoutes.post('/start', authenticated, async c => {
  const body = ChatStartRequestSchema.safeParse(c.get('body'))
  if (!body.success) return invalid(c)
  const { lesson_id, jlpt_level, register } = body.data
  const spec = LESSON_PROMPTS[lesson_id]
  if (!spec || spec.jlpt_level !== jlpt_level) return invalid(c)
  const id = crypto.randomUUID()
  const now = Date.now()
  await c.env.DB.prepare(`INSERT INTO chat_sessions
    (id, user_id, lesson_id, jlpt_level, register, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .bind(id, c.get('user').id, lesson_id, jlpt_level, register, now, now).run()
  return success(c, {
    session_id: id, lesson_id, jlpt_level, register, turns_used: 0,
    max_turns: Math.min(spec.maxTurns, Number(c.env.MAX_TURNS_PER_SESSION)), opening_turn: spec.opening[register],
  })
})

chatRoutes.post('/turn', authenticated, async c => {
  const body = ChatTurnRequestSchema.safeParse(c.get('body'))
  if (!body.success) return invalid(c)
  const { session_id: id, user_text_ja: text, allow_fallback_on_byok_error: allowFallback } = body.data
  const db = c.env.DB
  const uid = c.get('user').id
  const start = Date.now()
  const day = new Date(start).toISOString().slice(0, 10)
  const limit = Number(c.env.DAILY_FREE_AI_TURNS)
  const session = await db.prepare('SELECT lesson_id, register, turns_used, summary_en FROM chat_sessions WHERE id = ? AND user_id = ?')
    .bind(id, uid).first<Session>()
  if (!session) return failure(c, 404, 'NOT_FOUND', 'Session not found.')
  const spec = LESSON_PROMPTS[session.lesson_id]
  const max = Math.min(spec.maxTurns, Number(c.env.MAX_TURNS_PER_SESSION))
  const turn = session.turns_used + 1
  if (turn > max) return failure(c, 409, 'SESSION_TURN_LIMIT', 'Session complete.')

  const provider = c.req.header('X-BYOK-Provider')
  const key = c.req.header('X-BYOK-Key')
  let byok: Byok | undefined
  let badKey = false
  if (key !== undefined || provider !== undefined) {
    const parsed = ByokProviderSchema.safeParse(provider)
    if (!parsed.success || !key || text.includes(key)) return invalid(c)
    badKey = !/^[!-~]{12,512}$/.test(key)
    if (badKey && !allowFallback) return failure(c, 400, 'BYOK_AUTH_FAILED', 'Check the provider and key.')
    if (!badKey) byok = { provider: parsed.data, key }
  }

  const [history, usage] = await db.batch<HistoryRow & { ai_turns: number }>([
    db.prepare('SELECT role, text_ja FROM chat_turns WHERE session_id = ? ORDER BY turn_no DESC LIMIT 8').bind(id),
    db.prepare('SELECT ai_turns FROM daily_quota WHERE user_id = ? AND day_utc = ?').bind(uid, day),
  ])
  let used = usage.results[0]?.ai_turns ?? 0
  const input = {
    spec, register: session.register, turnsUsed: session.turns_used, userText: text,
    allowFallback, byok, quotaReached: used >= limit,
    messages: buildMessages(spec, session.register, session.summary_en, turn, max, history.results.reverse(), text),
  }
  const result = badKey ? runTier5GuidedFallback(input, 'providers_unavailable') : await routeTurn(c.env, input)
  if ('authFailed' in result) {
    if (result.authFailed) return failure(c, 400, 'BYOK_AUTH_FAILED', 'Check the provider and key.')
    return c.json({ ok: false, error: { code: 'UPSTREAM_UNAVAILABLE', message: 'Provider unavailable.',
      retry_after_sec: result.retry }, request_id: c.get('requestId') }, 502)
  }

  async function commit(ai: AiResult) {
    const now = Date.now()
    const { ja, en, fix, tip, next } = ai.assistant
    const summary = updateRunningSummaryEn(session!.summary_en, turn, text, en, fix)
    const statements = []
    // Guard the last free turn across concurrent sessions. A lost quota race
    // affects zero rows, so changes() also skips each dependent write.
    if (ai.consumesFreeQuota) statements.push(db.prepare(`INSERT INTO daily_quota (user_id, day_utc, ai_turns, stt_sec)
      VALUES (?, ?, 1, 0) ON CONFLICT(user_id, day_utc) DO UPDATE SET ai_turns = ai_turns + 1
      WHERE ai_turns < ? RETURNING ai_turns`).bind(uid, day, limit))
    const guard = ai.consumesFreeQuota ? ' WHERE changes() = 1' : ''
    const insert = 'INSERT INTO chat_turns (session_id, turn_no, role, text_ja, text_en, fix_note, tip_en, next_hint, created_at) '
    statements.push(
      db.prepare(insert + "SELECT ?, ?, 'user', ?, '', '', '', '', ?" + guard).bind(id, turn * 2 - 1, text, now),
      db.prepare(insert + "SELECT ?, ?, 'assistant', ?, ?, ?, ?, ?, ?" + guard).bind(id, turn * 2, ja, en, fix, tip, next, now),
      db.prepare(`UPDATE chat_sessions SET summary_en = ?, turns_used = turns_used + 1, provider_used = ?, updated_at = ?
        WHERE id = ? AND user_id = ? AND turns_used = ?` + (guard ? ' AND changes() = 1' : ''))
        .bind(summary, ai.providerUsed, now, id, uid, turn - 1),
    )
    return db.batch<{ ai_turns: number }>(statements)
  }

  let ai = result
  try {
    const writes = await commit(ai)
    if (ai.consumesFreeQuota) {
      used = writes[0].results[0]?.ai_turns ?? limit
      if (!writes[0].results.length) {
        ai = runTier5GuidedFallback(input, 'quota_exhausted')
        await commit(ai)
      }
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed: chat_turns')) {
      return failure(c, 409, 'VALIDATION_ERROR', 'A turn was already submitted.')
    }
    throw error
  }
  return success(c, {
    session_id: id, turn_no: turn, turns_used: turn, turns_remaining: max - turn,
    session_complete: turn === max || ai.assistant.next === 'COMPLETE', assistant: ai.assistant,
    routing: {
      tier_used: ai.tier, provider_used: ai.providerUsed, byok_used: ai.tier === 0,
      fallback_reason: ai.reason, latency_ms: Date.now() - start,
    },
    quota: { ai_turns_used: used, ai_turns_limit: limit, ai_turns_remaining: Math.max(0, limit - used) },
  })
})
