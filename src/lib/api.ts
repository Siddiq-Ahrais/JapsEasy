import { readByok } from './byok'
import type {
  ActiveMvpJlpt, GetSrsDueResponse, GetSrsItemsResponse, SaveSrsItemsRequest, SaveSrsItemsResponse,
  SubmitSrsReviewRequest, SubmitSrsReviewResponse, DeleteSrsItemResponse,
  ChatStartRequest, ChatStartResponse, ChatTurnRequest, ChatTurnResponse,
  ApiError, ApiSuccess, AuthConfigResponse, AuthLoginRequest, AuthLogoutResponse,
  AuthRegisterRequest, AuthSessionResponse, MeResponse,
  GetProgressResponse, UpsertProgressRequest, UpsertProgressResponse, QuotaResponse,
  UpdatePreferencesRequest, UpdatePreferencesResponse, SttResponse,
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

async function request<T>(path: string, method = 'GET', body?: unknown, signal?: AbortSignal): Promise<T> {
  if (!navigator.onLine) throw new ApiFailure(0, 'Offline')
  const headers = new Headers({ Accept: 'application/json' })
  const byok = path === 'quota' || path === 'chat/turn' ? readByok() : null
  if (byok) {
    headers.set('X-BYOK-Provider', byok.provider)
    if (path === 'quota') headers.set('X-BYOK-Enabled', 'true')
    else {
      if (location.protocol !== 'https:' && !['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname)) {
        throw new ApiFailure(400, 'HTTPS required', 'BYOK_AUTH_FAILED')
      }
      headers.set('X-BYOK-Key', byok.apiKey)
    }
  }
  if (fallback) headers.set('Authorization', 'Bearer ' + fallback)
  const audio = path === 'stt' && body instanceof Blob
  if (body !== undefined) headers.set('Content-Type', audio ? 'audio/wav' : 'application/json')
  const response = await fetch('/api/' + path, {
    keepalive: path === 'srs/review',
    method, headers, redirect: 'error', credentials: 'include',
    body: audio ? body : JSON.stringify(body),
    signal: signal ?? AbortSignal.timeout(path === 'chat/turn' ? 25000 : 10000),
  })
  const result = await response.json().catch(() => null) as ApiSuccess<T> | ApiError | null
  if (result?.ok === false) throw new ApiFailure(response.status, result.error.message, result.error.code)
  if (!response.ok || !result?.ok) throw new ApiFailure(response.status, 'API unavailable')
  return result.data
}

type SrsQuery = { limit?: number, jlpt?: ActiveMvpJlpt }

function srsQuery({ limit, jlpt }: SrsQuery) {
  const params = new URLSearchParams()
  if (limit !== undefined) params.set('limit', String(limit))
  if (jlpt) params.set('jlpt', jlpt)
  return params.size ? '?' + params.toString() : ''
}

async function persistSession(session: AuthSessionResponse): Promise<MeResponse> {
  // Probe cookie persistence before storing or forwarding the Bearer fallback.
  if (session.fallback_token) remember(null)
  try {
    return await request<MeResponse>('me')
  } catch (error) {
    if (!(error instanceof ApiFailure) || error.status !== 401 || !session.fallback_token) throw error
    remember(session.fallback_token)
    return request<MeResponse>('me')
  }
}

export const api = {
  clearFallbackToken: () => remember(null),
  authConfig: () => request<AuthConfigResponse>('auth/config'),
  me: () => request<MeResponse>('me'),
  async login(body: AuthLoginRequest) {
    const session = await request<AuthSessionResponse>('auth/login', 'POST', body)
    return persistSession(session)
  },
  async register(body: AuthRegisterRequest) {
    const session = await request<AuthSessionResponse>('auth/register', 'POST', body)
    return persistSession(session)
  },
  async logout() {
    try {
      return await request<AuthLogoutResponse>('auth/logout', 'POST', {})
    } finally {
      remember(null)
    }
  },
  getSrsDue: (query: SrsQuery = {}) => request<GetSrsDueResponse>('srs/due' + srsQuery(query)),
  getSrsItems: (query: SrsQuery = {}) => request<GetSrsItemsResponse>('srs/items' + srsQuery(query)),
  saveSrsItems: (body: SaveSrsItemsRequest) => request<SaveSrsItemsResponse>('srs/items', 'POST', body),
  submitSrsReview: (body: SubmitSrsReviewRequest) => request<SubmitSrsReviewResponse>('srs/review', 'POST', body),
  deleteSrsItem: (id: string) => request<DeleteSrsItemResponse>('srs/items/' + encodeURIComponent(id), 'DELETE'),
  preferences: (body: UpdatePreferencesRequest) =>
    request<UpdatePreferencesResponse>('me/preferences', 'PATCH', body),
  progress: () => request<GetProgressResponse>('progress'),
  record: (body: UpsertProgressRequest) => request<UpsertProgressResponse>('progress', 'POST', body),
  chatStart: (body: ChatStartRequest) => request<ChatStartResponse>('chat/start', 'POST', body),
  chatTurn: (body: ChatTurnRequest) => request<ChatTurnResponse>('chat/turn', 'POST', body),
  quota: () => request<QuotaResponse>('quota'),
  transcribe: (wav: Blob, signal: AbortSignal) => request<SttResponse>('stt', 'POST', wav, signal),
}
