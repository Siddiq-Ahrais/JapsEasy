import type { Context } from 'hono'
import type { z } from 'zod'
import type { AppEnv } from './types'
import type { ApiErrorSchema, ApiSuccess } from './schemas/api'

export type ApiContext = Context<AppEnv>
type Code = z.infer<typeof ApiErrorSchema>['error']['code']

export function success<T>(c: ApiContext, data: T, status: 200 | 201 | 503 = 200) {
  return c.json({ ok: true, data, request_id: c.get('requestId') } satisfies ApiSuccess<T>, status)
}

export function failure(c: ApiContext, status: 400 | 401 | 403 | 404 | 409 | 413 | 415 | 429 | 500 | 503, code: Code, message: string) {
  return c.json({ ok: false, error: { code, message }, request_id: c.get('requestId') }, status)
}

export function invalid(c: ApiContext) {
  return failure(c, 400, 'VALIDATION_ERROR', 'Invalid request fields.')
}

export function unauthorized(c: ApiContext) {
  return failure(c, 401, 'UNAUTHORIZED', 'A valid session or recovery credential is required.')
}
