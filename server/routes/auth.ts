import { Hono } from 'hono'
import type { AppEnv } from '../types'
import { getUser, profile, type ProfileRow } from '../db/client'
import { failure, success, type ApiContext } from '../http'
import { AuthLoginRequestSchema, AuthRegisterRequestSchema } from '../schemas/api'
import { hashPassword, verifyPassword } from '../auth/password'
import { verifyTurnstileToken, type TurnstileAction } from '../auth/turnstile'
import {
  SESSION_TTL_MS,
  generateOpaqueToken,
  issueSessionCookie,
  revokeSession,
  sha256Hex,
} from '../auth/session'

export const authRoutes = new Hono<AppEnv>()

function remoteIp(c: ApiContext): string | undefined {
  return c.req.header('CF-Connecting-IP') ?? c.req.header('X-Forwarded-For')?.split(',')[0]?.trim()
}

async function checkCaptcha(c: ApiContext, token: string, action: TurnstileAction) {
  const verdict = await verifyTurnstileToken(token, action, remoteIp(c), {
    secret: c.env.TURNSTILE_SECRET,
    hostnamesCsv: c.env.TURNSTILE_HOSTNAMES,
  })
  if (!verdict.ok) {
    return failure(c, 403, 'CAPTCHA_FAILED', 'CAPTCHA verification failed. Please retry.')
  }
  return null
}

authRoutes.get('/config', c =>
  success(c, {
    turnstile_sitekey: c.env.TURNSTILE_SITEKEY ?? '',
    auth_required: true as const,
  }),
)

authRoutes.post('/register', async c => {
  const parsed = AuthRegisterRequestSchema.safeParse(c.get('body'))
  if (!parsed.success) return failure(c, 400, 'VALIDATION_ERROR', 'Invalid username, password, or CAPTCHA input.')

  const { username, password, cf_turnstile_response, lang_ui, current_jlpt } = parsed.data
  const captchaError = await checkCaptcha(c, cf_turnstile_response, 'register')
  if (captchaError) return captchaError

  const db = c.env.DB
  const usernameLower = username.toLowerCase()
  const existing = await db
    .prepare('SELECT id FROM users WHERE username_lower = ?')
    .bind(usernameLower)
    .first<{ id: string }>()
  if (existing) {
    return failure(c, 409, 'USERNAME_TAKEN', 'Username is already taken.')
  }

  const pepper = c.env.SESSION_PEPPER ?? ''
  const { salt, hash } = await hashPassword(password, pepper)
  const userId = crypto.randomUUID()
  const token = generateOpaqueToken()
  const tokenHash = await sha256Hex(token)
  const now = Date.now()
  const expiresAt = now + SESSION_TTL_MS

  const results = await db.batch<ProfileRow>([
    db.prepare(
      `INSERT INTO users
         (id, username, username_lower, handle, email_optional, password_salt, password_hash, lang_ui, current_jlpt, created_at, updated_at)
       VALUES (?, ?, ?, ?, NULL, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      userId,
      username,
      usernameLower,
      username,
      salt,
      hash,
      lang_ui ?? 'id',
      current_jlpt ?? 'N5',
      now,
      now,
    ),
    db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
      .bind(tokenHash, userId, expiresAt, now),
    getUser(db, userId),
  ])

  issueSessionCookie(c, token)
  return success(
    c,
    {
      user: profile(results[2].results[0]),
      stats: { lessons_completed: 0, srs_due_count: 0, srs_total_count: 0 },
      expires_at: expiresAt,
      fallback_token: token,
    },
    201,
  )
})

authRoutes.post('/login', async c => {
  const parsed = AuthLoginRequestSchema.safeParse(c.get('body'))
  if (!parsed.success) return failure(c, 400, 'VALIDATION_ERROR', 'Invalid username, password, or CAPTCHA input.')

  const { username, password, cf_turnstile_response } = parsed.data
  const captchaError = await checkCaptcha(c, cf_turnstile_response, 'login')
  if (captchaError) return captchaError

  const db = c.env.DB
  const usernameLower = username.toLowerCase()
  const row = await db
    .prepare('SELECT id, password_salt, password_hash FROM users WHERE username_lower = ?')
    .bind(usernameLower)
    .first<{ id: string, password_salt: string | null, password_hash: string | null }>()

  const pepper = c.env.SESSION_PEPPER ?? ''
  const valid = await verifyPassword(password, row?.password_salt ?? null, row?.password_hash ?? null, pepper)
  if (!row || !valid) {
    return failure(c, 401, 'UNAUTHORIZED', 'Invalid username or password.')
  }

  const token = generateOpaqueToken()
  const tokenHash = await sha256Hex(token)
  const now = Date.now()
  const expiresAt = now + SESSION_TTL_MS

  const [, users, lessons, cards] = await db.batch<
    ProfileRow | { lessons_completed: number } | { srs_total_count: number, srs_due_count: number }
  >([
    db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
      .bind(tokenHash, row.id, expiresAt, now),
    getUser(db, row.id),
    db.prepare('SELECT COUNT(completed_at) AS lessons_completed FROM lesson_progress WHERE user_id = ?').bind(row.id),
    db.prepare(
      `SELECT count(*) AS srs_total_count, count(*) FILTER (WHERE due_at <= ?) AS srs_due_count
         FROM srs_items WHERE user_id = ?`,
    ).bind(now, row.id),
  ])

  issueSessionCookie(c, token)
  return success(c, {
    user: profile(users.results[0] as ProfileRow),
    stats: {
      ...(lessons.results[0] as { lessons_completed: number }),
      ...(cards.results[0] as { srs_total_count: number, srs_due_count: number }),
    },
    expires_at: expiresAt,
    fallback_token: token,
  })
})

authRoutes.post('/logout', async c => {
  await revokeSession(c)
  return success(c, { logged_out: true as const })
})
