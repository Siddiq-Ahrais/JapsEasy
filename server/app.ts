import { Hono } from 'hono'
import type { AppEnv } from './types'
import { failure, success } from './http'
import { authenticated, bootstrap } from './auth/session'
import { authRoutes } from './routes/auth'
import { me, preferences } from './routes/me'
import { getProgress, postProgress } from './routes/progress'
import { quota } from './routes/quota'
import { srsRoutes } from './routes/srs'
import { chatRoutes } from './routes/chat'
import { transcribe } from './routes/stt'

export const app = new Hono<AppEnv>().basePath('/api')

const limit = 16 * 1024
app.use('*', async (c, next) => {
  const id = crypto.randomUUID()
  c.set('requestId', id)
  c.header('X-Request-Id', id)
  c.header('Cache-Control', 'no-store')

  const mutation = ['POST', 'PATCH', 'DELETE'].includes(c.req.method)
  if (mutation) {
    const origin = c.req.header('origin')
    if (origin && origin !== new URL(c.req.url).origin) {
      return failure(c, 403, 'FORBIDDEN_ORIGIN', 'Cross-origin mutation rejected.')
    }
  }
  // Only this authenticated route consumes its own bounded binary stream.
  const audio = c.req.method === 'POST' && c.req.path === '/api/stt'
  if (mutation && !audio) {
    const tooLarge = () => failure(c, 413, 'PAYLOAD_TOO_LARGE', 'Request body exceeds 16 KiB.')
    if (Number(c.req.header('content-length')) > limit) return tooLarge()

    // Bound the actual stream as well, including requests without Content-Length.
    const reader = c.req.raw.body?.getReader()
    if (reader) {
      const decoder = new TextDecoder()
      let size = 0
      let text = ''
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        size += value.byteLength
        if (size > limit) {
          await reader.cancel()
          return tooLarge()
        }
        text += decoder.decode(value, { stream: true })
      }
      text += decoder.decode()
      try {
        if (text) c.set('body', JSON.parse(text))
      } catch {
        return failure(c, 400, 'BAD_REQUEST', 'Invalid JSON.')
      }
    }
  }
  await next()
  console.log(JSON.stringify({ request_id: id, method: c.req.method, status: c.res.status }))
})

app.get('/health', async c => {
  const start = Date.now()
  const connected = await c.env.DB.prepare('SELECT 1 AS ok').first('ok').then(v => v === 1, () => false)
  return success(c, {
    status: connected ? 'ok' : 'degraded', service: 'japseasy-api', version: c.env.APP_VERSION,
    d1: { connected, latency_ms: Date.now() - start },
    workers_ai_bound: 'AI' in c.env && Boolean(c.env.AI), timestamp_utc: new Date().toISOString(),
  }, connected ? 200 : 503)
})
app.route('/auth', authRoutes)
app.post('/session/bootstrap', bootstrap)
app.get('/me', authenticated, me)
app.patch('/me/preferences', authenticated, preferences)
app.get('/progress', authenticated, getProgress)
app.post('/progress', authenticated, postProgress)
app.get('/quota', authenticated, quota)
app.post('/stt', authenticated, transcribe)
app.route('/chat', chatRoutes)
app.route('/srs', srsRoutes)

app.notFound(c => failure(c, 404, 'NOT_FOUND', 'API route not found.'))
app.onError((error, c) => {
  if (error.message.includes('UNIQUE constraint failed: users.username_lower')) {
    return failure(c, 409, 'USERNAME_TAKEN', 'Username is already taken.')
  }
  if (error.message.includes('UNIQUE constraint failed: users.')) {
    return failure(c, 409, 'VALIDATION_ERROR', 'Profile details unavailable.')
  }
  console.error(JSON.stringify({
    level: 'error', event: 'api_error', request_id: c.get('requestId'),
    method: c.req.method, error_name: error.name,
  }))
  return failure(c, 500, 'INTERNAL_ERROR', 'Unexpected server error.')
})
