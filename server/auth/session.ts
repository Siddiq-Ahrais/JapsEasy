import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import type { MiddlewareHandler } from 'hono'
import type { AppEnv } from '../types'
import { fields, profile, type ProfileRow } from '../db/client'
import { success, unauthorized, type ApiContext } from '../http'

export function generateOpaqueToken(byteLen = 32): string {
  const bytes = new Uint8Array(byteLen)
  crypto.getRandomValues(bytes)
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '')
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
}

export async function timingSafeStringEqual(provided: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder()
  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(provided)),
    crypto.subtle.digest('SHA-256', enc.encode(expected)),
  ])
  // The combined DOM/Workers project resolves SubtleCrypto to the browser interface.
  const subtle = crypto.subtle as SubtleCrypto & {
    timingSafeEqual?: (left: ArrayBuffer, right: ArrayBuffer) => boolean
  }
  if (typeof subtle.timingSafeEqual === 'function') {
    return subtle.timingSafeEqual(a, b)
  }
  const left = new Uint8Array(a)
  const right = new Uint8Array(b)
  let diff = left.length ^ right.length
  for (let i = 0; i < left.length; i++) {
    diff |= left[i] ^ right[i]
  }
  return diff === 0
}

export const SESSION_TTL_MS = 30 * 86_400_000
const REFRESH_WINDOW_MS = 7 * 86_400_000
const COOKIE_NAME = 'japseasy_sid'

export function isLocalHttp(c: ApiContext) {
  const url = new URL(c.req.url)
  return url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)
}

export function issueSessionCookie(c: ApiContext, token: string) {
  setCookie(c, COOKIE_NAME, token, {
    path: '/',
    httpOnly: true,
    secure: !isLocalHttp(c),
    sameSite: 'Lax',
    maxAge: SESSION_TTL_MS / 1000,
  })
}

export function clearSessionCookie(c: ApiContext) {
  deleteCookie(c, COOKIE_NAME, {
    path: '/',
    httpOnly: true,
    secure: !isLocalHttp(c),
    sameSite: 'Lax',
  })
}

function candidateTokens(c: ApiContext): string[] {
  const bearer = c.req.header('Authorization')?.match(/^Bearer (\S+)$/i)?.[1]
  return [getCookie(c, COOKIE_NAME), bearer].filter(
    (token): token is string => Boolean(token && /^[\w-]{43}$/.test(token)),
  )
}

export async function lookupSession(c: ApiContext) {
  for (const token of candidateTokens(c)) {
    const hash = await sha256Hex(token)
    const db = c.env.DB
    const now = Date.now()
    const row = await db.prepare(`SELECT ${fields}, s.expires_at FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ?
        AND s.expires_at > ?
        AND u.username_lower IS NOT NULL
        AND u.password_hash IS NOT NULL`)
      .bind(hash, now).first<ProfileRow & { expires_at: number }>()
    if (!row) continue
    if (row.expires_at - now < REFRESH_WINDOW_MS) {
      row.expires_at = now + SESSION_TTL_MS
      issueSessionCookie(c, token)
      c.executionCtx.waitUntil(db.batch([
        db.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?').bind(row.expires_at, hash),
        db.prepare('DELETE FROM sessions WHERE token_hash IN (SELECT token_hash FROM sessions WHERE expires_at <= ? ORDER BY expires_at LIMIT 50)').bind(now),
      ]).catch(() => console.error(JSON.stringify({ event: 'session_refresh_failed', request_id: c.get('requestId') }))))
    }
    c.set('sessionTokenHash', hash)
    return { user: profile(row), expires_at: row.expires_at }
  }
}

export async function revokeSession(c: ApiContext) {
  const hashes = await Promise.all(candidateTokens(c).map(sha256Hex))
  if (hashes.length) {
    await c.env.DB.batch(
      hashes.map(hash => c.env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(hash)),
    )
  }
  clearSessionCookie(c)
}

export const authenticated: MiddlewareHandler<AppEnv> = async (c, next) => {
  const session = await lookupSession(c)
  if (!session) {
    if (getCookie(c, COOKIE_NAME)) clearSessionCookie(c)
    return unauthorized(c)
  }
  c.set('user', session.user)
  await next()
}

// Strict no-guest mode: checks an existing authenticated session only.
export async function bootstrap(c: ApiContext) {
  const session = await lookupSession(c)
  if (!session) {
    if (getCookie(c, COOKIE_NAME)) clearSessionCookie(c)
    return unauthorized(c)
  }
  return success(c, { ...session, restored: true, fallback_token: null })
}
