import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { hashPassword, verifyPassword } from '../server/auth/password'
import { parseAllowedHostnames, verifyTurnstileToken } from '../server/auth/turnstile'
import { AuthLoginRequestSchema, AuthRegisterRequestSchema } from '../server/schemas/api'

describe('username + password + Turnstile auth schemas', () => {
  it('accepts valid username, password, and CAPTCHA token without email', () => {
    const reg = AuthRegisterRequestSchema.safeParse({
      username: 'sakura_n5',
      password: 'strong-password-123',
      cf_turnstile_response: 'tok_abc123',
      lang_ui: 'id',
      current_jlpt: 'N5',
    })
    expect(reg.success).toBe(true)

    const login = AuthLoginRequestSchema.safeParse({
      username: 'sakura_n5',
      password: 'strong-password-123',
      cf_turnstile_response: 'tok_abc123',
    })
    expect(login.success).toBe(true)
  })

  it('rejects email fields, short passwords, and malformed usernames', () => {
    expect(
      AuthRegisterRequestSchema.safeParse({
        username: 'sakura_n5',
        email: 'no-email@example.com',
        password: 'strong-password-123',
        cf_turnstile_response: 'tok_abc123',
      }).success,
    ).toBe(false)

    expect(
      AuthLoginRequestSchema.safeParse({
        username: 'ab',
        password: 'strong-password-123',
        cf_turnstile_response: 'tok_abc123',
      }).success,
    ).toBe(false)

    expect(
      AuthRegisterRequestSchema.safeParse({
        username: 'sakura_n5',
        password: 'short77',
        cf_turnstile_response: 'tok_abc123',
      }).success,
    ).toBe(false)
  })
})

describe('PBKDF2 password hashing', () => {
  it('hashes with unique salts and verifies matching vs wrong passwords', async () => {
    const a = await hashPassword('nihongo-2026', 'pepper-secret')
    const b = await hashPassword('nihongo-2026', 'pepper-secret')
    expect(a.salt).not.toBe(b.salt)
    expect(a.hash).not.toBe(b.hash)
    expect(a.hash).toMatch(/^pbkdf2_sha256\$100000\$[0-9a-f]{64}$/)

    expect(await verifyPassword('nihongo-2026', a.salt, a.hash, 'pepper-secret')).toBe(true)
    expect(await verifyPassword('wrong-password', a.salt, a.hash, 'pepper-secret')).toBe(false)
    expect(await verifyPassword('nihongo-2026', a.salt, a.hash, 'wrong-pepper')).toBe(false)
    expect(await verifyPassword('nihongo-2026', null, null, 'pepper-secret')).toBe(false)
  })
})

describe('Cloudflare Turnstile server-side siteverify', () => {
  it('fails closed when token, secret, or hostnames are missing', async () => {
    const fetchMock = vi.fn()
    const base = { secret: 'sec', hostnamesCsv: 'japseasy.pages.dev', fetchImpl: fetchMock as unknown as typeof fetch }

    expect((await verifyTurnstileToken('', 'login', '1.2.3.4', base)).ok).toBe(false)
    expect((await verifyTurnstileToken('tok', 'login', '1.2.3.4', { ...base, secret: '' })).ok).toBe(false)
    expect((await verifyTurnstileToken('tok', 'login', '1.2.3.4', { ...base, hostnamesCsv: '' })).ok).toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('accepts only success=true with matching action and allowed hostname', async () => {
    const mockFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ success: true, action: 'register', hostname: 'japseasy.pages.dev' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )

    const ok = await verifyTurnstileToken('tok_good', 'register', '203.0.113.10', {
      secret: 'secret_val',
      hostnamesCsv: 'japseasy.pages.dev',
      fetchImpl: mockFetch as unknown as typeof fetch,
    })
    expect(ok.ok).toBe(true)

    // Wrong action rejected
    const wrongAction = await verifyTurnstileToken('tok_good', 'login', '203.0.113.10', {
      secret: 'secret_val',
      hostnamesCsv: 'japseasy.pages.dev',
      fetchImpl: mockFetch as unknown as typeof fetch,
    })
    expect(wrongAction.ok).toBe(false)

    // Unapproved hostname rejected (e.g., localhost rejected against prod allowlist)
    const localHostFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ success: true, action: 'login', hostname: 'localhost' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )
    const wrongHost = await verifyTurnstileToken('tok_local', 'login', undefined, {
      secret: 'secret_val',
      hostnamesCsv: 'japseasy.pages.dev',
      fetchImpl: localHostFetch as unknown as typeof fetch,
    })
    expect(wrongHost.ok).toBe(false)

    // Network/HTTP failure fails closed
    const failingFetch = vi.fn(async () => new Response('error', { status: 502 }))
    const failed = await verifyTurnstileToken('tok_fail', 'login', undefined, {
      secret: 'secret_val',
      hostnamesCsv: 'japseasy.pages.dev',
      fetchImpl: failingFetch as unknown as typeof fetch,
    })
    expect(failed.ok).toBe(false)
  })

  it('keeps localhost and 127.0.0.1 out of production wrangler.jsonc TURNSTILE_HOSTNAMES', () => {
    const raw = readFileSync('wrangler.jsonc', 'utf8')
    const match = raw.match(/"TURNSTILE_HOSTNAMES"\s*:\s*"([^"]+)"/)
    expect(match).not.toBeNull()
    const hosts = parseAllowedHostnames(match![1])
    expect(hosts.has('japseasy.pages.dev')).toBe(true)
    expect(hosts.has('localhost')).toBe(false)
    expect(hosts.has('127.0.0.1')).toBe(false)
  })
})

describe('strict no-guest session regression guards', () => {
  it('enforces non-null username_lower and password_hash in session lookup SQL', () => {
    const sqlFile = readFileSync('server/auth/session.ts', 'utf8')
    expect(sqlFile).toContain('u.username_lower IS NOT NULL')
    expect(sqlFile).toContain('u.password_hash IS NOT NULL')
  })

  it('ignores legacy guest snapshots without username in offlineSnapshot', async () => {
    const store = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: store.get.bind(store),
      setItem: store.set.bind(store),
      removeItem: store.delete.bind(store),
    })
    try {
      const { offlineSnapshot } = await import('../src/lib/offlineQueue')
      const empty = {
        user: null, stats: null, quota: null, lessonsProgress: [], jlptSummary: [],
        isLoading: false, isApiOffline: false,
      }
      store.set('japseasy_state_cache_v1', JSON.stringify({
        user: { id: 'legacy-1', username: null, handle: 'Guest-legacy', email_optional: null, has_recovery_upgrade: false, lang_ui: 'id', current_jlpt: 'N5', created_at: 1, updated_at: 1 },
        stats: { lessons_completed: 0, srs_due_count: 0, srs_total_count: 0 },
        lessonsProgress: [],
        jlptSummary: [],
      }))
      expect(offlineSnapshot(empty).user).toBeNull()
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
