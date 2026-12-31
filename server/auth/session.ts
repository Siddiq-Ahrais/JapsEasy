import { getCookie, setCookie } from 'hono/cookie'
import type { MiddlewareHandler } from 'hono'
import type { AppEnv } from '../types'
import { fields, getUser, profile, type ProfileRow } from '../db/client'
import { SessionBootstrapRequestSchema } from '../schemas/api'
import { failure, invalid, success, unauthorized, type ApiContext } from '../http'

export function generateOpaqueToken(byteLen = 32): string {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function timingSafeStringEqual(provided: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(provided)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  // The combined DOM/Workers project resolves SubtleCrypto to the browser interface.
  const subtle = crypto.subtle as SubtleCrypto & {
    timingSafeEqual(left: ArrayBuffer, right: ArrayBuffer): boolean
  }
  return subtle.timingSafeEqual(a, b)
}

const day = 86_400_000
const cookie = 'japseasy_sid'

function local(c: ApiContext) {
  const url = new URL(c.req.url)
  return url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)
}

function issueCookie(c: ApiContext, token: string) {
  setCookie(c, cookie, token, {
    path: '/', httpOnly: true, secure: !local(c), sameSite: 'Lax', maxAge: 30 * day / 1000,
  })
}

async function lookup(c: ApiContext) {
  const bearer = c.req.header('Authorization')?.match(/^Bearer (\S+)$/i)?.[1]
  for (const token of [getCookie(c, cookie), bearer]) {
    if (!token || !/^[\w-]{43}$/.test(token)) continue
    const hash = await sha256Hex(token)
    const db = c.env.DB
    const now = Date.now()
    const row = await db.prepare(`SELECT ${fields}, s.expires_at FROM sessions s
      JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?`)
      .bind(hash, now).first<ProfileRow & { expires_at: number }>()
    if (!row) continue
    if (row.expires_at - now < 7 * day) {
      row.expires_at = now + 30 * day
      issueCookie(c, token)
      c.executionCtx.waitUntil(db.batch([
        db.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?').bind(row.expires_at, hash),
        db.prepare('DELETE FROM sessions WHERE token_hash IN (SELECT token_hash FROM sessions WHERE expires_at <= ? ORDER BY expires_at LIMIT 50)').bind(now),
      ]).catch(() => console.error(JSON.stringify({ event: 'session_refresh_failed', request_id: c.get('requestId') }))))
    }
    c.set('sessionTokenHash', hash)
    return { user: profile(row), expires_at: row.expires_at }
  }
}

export const authenticated: MiddlewareHandler<AppEnv> = async (c, next) => {
  const session = await lookup(c)
  if (!session) return unauthorized(c)
  c.set('user', session.user)
  await next()
}

export async function bootstrap(c: ApiContext) {
  const input = SessionBootstrapRequestSchema.safeParse(c.get('body'))
  if (!input.success) return invalid(c)
  const { action, handle, passphrase, email_optional, lang_ui, current_jlpt } = input.data
  const db = c.env.DB
  const now = Date.now()
  const session = action === 'restore' ? undefined : await lookup(c)
  if (action === 'bootstrap' && session) {
    return success(c, { ...session, restored: true, fallback_token: null })
  }

  let userId: string = crypto.randomUUID()
  const statements: D1PreparedStatement[] = []
  if (action === 'bootstrap') {
    statements.push(db.prepare(`INSERT INTO users
      (id, handle, email_optional, lang_ui, current_jlpt, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)`).bind(userId, handle ?? 'Guest-' + userId.slice(0, 8),
      email_optional ?? null, lang_ui ?? 'id', current_jlpt ?? 'N5', now, now))
  } else {
    if (action === 'upgrade' && !session) return unauthorized(c)
    if (!handle || !passphrase) return invalid(c)
    if (!c.env.SESSION_PEPPER && !local(c)) {
      return failure(c, 503, 'UPSTREAM_UNAVAILABLE', 'Recovery is not configured.')
    }
    const hash = await sha256Hex([c.env.SESSION_PEPPER ?? '', handle.toLowerCase(), passphrase].join(':'))
    if (session) {
      const user = session.user
      const [, result] = await db.batch<ProfileRow>([
        db.prepare('UPDATE users SET handle = ?, email_optional = ?, guest_token_hash = ?, updated_at = ? WHERE id = ?')
          .bind(handle, email_optional === undefined ? user.email_optional : email_optional, hash, now, user.id),
        getUser(db, user.id),
      ])
      return success(c, { ...session, user: profile(result.results[0]), restored: true, fallback_token: null })
    }
    const found = await db.prepare('SELECT id, guest_token_hash FROM users WHERE guest_token_hash = ?')
      .bind(hash).first<{ id: string, guest_token_hash: string }>()
    const matches = await timingSafeStringEqual(hash, found?.guest_token_hash ?? '')
    if (!found || !matches) return unauthorized(c)
    userId = found.id
  }

  const token = generateOpaqueToken()
  const expires_at = now + 30 * day
  statements.push(db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .bind(await sha256Hex(token), userId, expires_at, now), getUser(db, userId))
  const result = await db.batch<ProfileRow>(statements)
  issueCookie(c, token)
  return success(c, {
    user: profile(result.at(-1)!.results[0]), restored: action === 'restore', expires_at, fallback_token: token,
  }, action === 'bootstrap' ? 201 : 200)
}
