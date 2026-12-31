export type TurnstileAction = 'login' | 'register'

export interface TurnstileConfig {
  secret?: string
  hostnamesCsv?: string
  fetchImpl?: typeof fetch
}

export interface TurnstileVerifyResult {
  ok: boolean
  reason?: string
}

interface SiteverifyPayload {
  success?: boolean
  action?: string
  hostname?: string
  'error-codes'?: string[]
}

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export function parseAllowedHostnames(csv?: string): Set<string> {
  return new Set(
    (csv ?? '')
      .split(',')
      .map(h => h.trim().toLowerCase())
      .filter(Boolean),
  )
}

export async function verifyTurnstileToken(
  token: string,
  expectedAction: TurnstileAction,
  remoteIp: string | undefined,
  config: TurnstileConfig,
): Promise<TurnstileVerifyResult> {
  const expectedHostnames = parseAllowedHostnames(config.hostnamesCsv)
  const secret = config.secret?.trim()

  if (
    typeof token !== 'string' ||
    token.length === 0 ||
    token.length > 2048 ||
    !secret ||
    expectedHostnames.size === 0
  ) {
    return { ok: false, reason: 'missing_config_or_token' }
  }

  const form = new URLSearchParams({
    secret,
    response: token,
  })
  if (remoteIp) form.set('remoteip', remoteIp)

  const runFetch = config.fetchImpl ?? fetch
  let result: SiteverifyPayload
  try {
    const response = await runFetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: form,
    })
    if (!response.ok) return { ok: false, reason: `siteverify_http_${response.status}` }
    result = (await response.json()) as SiteverifyPayload
  } catch {
    // Fail closed on network, timeout, or non-JSON siteverify errors.
    return { ok: false, reason: 'siteverify_unreachable' }
  }

  const hostname = typeof result.hostname === 'string' ? result.hostname.trim().toLowerCase() : ''
  if (
    result.success !== true ||
    result.action !== expectedAction ||
    !expectedHostnames.has(hostname)
  ) {
    return { ok: false, reason: 'siteverify_rejected' }
  }

  return { ok: true }
}
