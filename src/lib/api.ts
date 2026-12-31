import type {
  ApiError, ApiSuccess, SessionBootstrapRequest, SessionBootstrapResponse, MeResponse,
  GetProgressResponse, UpsertProgressRequest, UpsertProgressResponse, QuotaResponse,
  UpdatePreferencesRequest, UpdatePreferencesResponse,
} from '../types/api'

export class ApiFailure extends Error {
  constructor(readonly status: number, message: string, readonly code?: string) {
    super(message)
  }
}

const key = 'japseasy_fallback'
let fallback: string | null = null
try { fallback = sessionStorage.getItem(key) } catch { /* memory only */ }

function remember(token: string | null) {
  fallback = token
  try {
    if (token) sessionStorage.setItem(key, token)
    else sessionStorage.removeItem(key)
  } catch { /* storage disabled */ }
}

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const headers = new Headers({ Accept: 'application/json' })
  if (fallback) headers.set('Authorization', 'Bearer ' + fallback)
  if (body !== undefined) headers.set('Content-Type', 'application/json')
  const response = await fetch('/api/' + path, {
    method, headers, credentials: 'include', body: JSON.stringify(body), signal: AbortSignal.timeout(10000),
  })
  const result = await response.json().catch(() => null) as ApiSuccess<T> | ApiError | null
  if (result?.ok === false) throw new ApiFailure(response.status, result.error.message, result.error.code)
  if (!response.ok || !result?.ok) throw new ApiFailure(response.status, 'API unavailable')
  return result.data
}

export const api = {
  async bootstrap(body: SessionBootstrapRequest = {}) {
    const session = await request<SessionBootstrapResponse>('session/bootstrap', 'POST', body)
    // Probe cookie persistence before storing or forwarding the fallback.
    if (session.fallback_token) remember(null)
    try {
      return await request<MeResponse>('me')
    } catch (error) {
      if (!(error instanceof ApiFailure) || error.status !== 401 || !session.fallback_token) throw error
      remember(session.fallback_token)
      return request<MeResponse>('me')
    }
  },
  preferences: (body: UpdatePreferencesRequest) =>
    request<UpdatePreferencesResponse>('me/preferences', 'PATCH', body),
  progress: () => request<GetProgressResponse>('progress'),
  record: (body: UpsertProgressRequest) => request<UpsertProgressResponse>('progress', 'POST', body),
  quota: () => request<QuotaResponse>('quota'),
}
