import { ByokProviderSchema } from '../schemas/api'
import { invalid, success, type ApiContext } from '../http'

export async function quota(c: ApiContext) {
  if (c.req.header('X-BYOK-Key') !== undefined) return invalid(c)
  const provider = ByokProviderSchema.optional().safeParse(c.req.header('X-BYOK-Provider'))
  if (!provider.success) return invalid(c)
  const byok = Boolean(provider.data && c.req.header('X-BYOK-Enabled') === 'true')
  const now = new Date()
  const day = now.toISOString().slice(0, 10)
  now.setUTCHours(24, 0, 0, 0)
  const usage = await c.env.DB.prepare('SELECT ai_turns, stt_sec FROM daily_quota WHERE user_id = ? AND day_utc = ?')
    .bind(c.get('user').id, day).first<{ ai_turns: number, stt_sec: number }>()
  const limit = Number(c.env.DAILY_FREE_AI_TURNS)
  const used = usage?.ai_turns ?? 0
  return success(c, {
    day_utc: day, resets_at_utc: now.toISOString(), ai_turns_used: used,
    ai_turns_limit: limit, ai_turns_remaining: Math.max(0, limit - used),
    stt_sec_used: usage?.stt_sec ?? 0, stt_sec_limit: Number(c.env.DAILY_FREE_STT_SEC),
    byok_active: byok, byok_provider: provider.data ?? null, fallback_available: true,
  })
}
