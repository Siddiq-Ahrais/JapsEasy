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
