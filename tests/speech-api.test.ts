import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { app } from '../server/app'
import { sha256Hex } from '../server/auth/session'
import { SttResponseSchema } from '../server/schemas/api'
import { encodeSpeech, MAX_WAV_BYTES, SAMPLE_RATE, speechSeconds } from '../shared/speech'
import { api } from '../src/lib/api'

const token = 't'.repeat(43)
const dbs: DatabaseSync[] = []
afterEach(() => {
  for (const db of dbs.splice(0)) db.close()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function fixture(limit = 180) {
  // Exercise the actual schema and D1 upsert with an in-memory SQLite connection.
  const db = new DatabaseSync(':memory:')
  dbs.push(db)
  for (const file of ['0001_init', '0002_username_password_auth', '0003_revoke_legacy_guest_sessions']) {
    db.exec(readFileSync('migrations/' + file + '.sql', 'utf8'))
  }
  db.exec(`INSERT INTO users (id, handle, username, username_lower, password_hash, created_at, updated_at)
    VALUES ('learner','student','student','student','test',0,0)`)
  db.prepare('INSERT INTO sessions VALUES (?, ?, ?, ?)').run(await sha256Hex(token), 'learner', Date.now() + 1e9, 0)
  const DB = {
    prepare: (sql: string) => ({
      bind: (...args: (string | number)[]) => ({
        first: async () => db.prepare(sql).get(...args) ?? null,
        run: async () => db.prepare(sql).run(...args),
      }),
    }),
  }
  const run = vi.fn<(model: string, params: { audio: string }) => Promise<{ text: string }>>()
    .mockResolvedValue({ text: '  こんにちは。 ' })
  const env = { DB, AI: { run }, ENABLE_WORKERS_AI: 'true', DAILY_FREE_STT_SEC: String(limit) }
  const audio = encodeSpeech(new Float32Array(SAMPLE_RATE + 1).fill(0.25))
  function post(body: BodyInit = audio, headers: Record<string, string> = {}, path = '/api/stt') {
    return app.request('https://learn.test' + path, {
      method: 'POST', body, headers: { 'content-type': 'audio/wav', authorization: 'Bearer ' + token, ...headers },
    }, env)
  }
  const usage = () => db.prepare('SELECT stt_sec, ai_turns FROM daily_quota').get()
  return { post, run, env, usage, audio, db }
}

describe('Japanese transcription', () => {
  it('validates PCM and computes seconds from sample count, even for a partial last second', () => {
    const capped = encodeSpeech(new Float32Array(16 * SAMPLE_RATE))
    expect(capped.length).toBe(MAX_WAV_BYTES)
    expect(speechSeconds(capped)).toBe(15)
    expect(speechSeconds(capped.slice(0, -2))).toBe(0)
    expect(speechSeconds(encodeSpeech(new Float32Array()))).toBe(0)
    expect(speechSeconds(encodeSpeech(new Float32Array(SAMPLE_RATE)))).toBe(1)
    expect(speechSeconds(encodeSpeech(new Float32Array(SAMPLE_RATE + 1)))).toBe(2)
    for (const pos of [0, 4, 12, 20, 22, 24, 28, 32, 34, 36, 40]) {
      const copy = capped.slice()
      copy[pos] ^= 1
      expect(speechSeconds(copy)).toBe(0)
    }
  })

  it('rejects requests without a session and cross-origin posts before inference', async () => {
    const { post, run, usage } = await fixture()
    expect((await post(undefined, { authorization: '' })).status).toBe(401)
    expect((await post(undefined, { origin: 'https://other.test' })).status).toBe(403)
    expect(run).not.toHaveBeenCalled()
    expect(usage()).toBeUndefined()
  })

  it('rejects bad audio, enforces the actual stream bound and preserves the JSON limit', async () => {
    const { post, run, usage } = await fixture()
    expect((await post('xxx')).status).toBe(400)
    expect((await post('xxx', { 'content-type': 'audio/ogg' })).status).toBe(415)
    expect((await post(new Uint8Array(MAX_WAV_BYTES + 1))).status).toBe(413)
    expect((await post(undefined, { 'content-length': String(MAX_WAV_BYTES + 1) })).status).toBe(413)
    expect((await post(undefined, { 'content-type': 'application/json' }, '/api/chat/turn')).status).toBe(413)
    expect(usage()).toBeUndefined()
    expect(run).not.toHaveBeenCalled()
  })

  it('sends Japanese WAV only to Whisper and returns trimmed text without logging it', async () => {
    const { post, run, audio, usage } = await fixture()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const response = await post()
    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('no-store')
    const data = SttResponseSchema.parse((await response.json() as { data: unknown }).data)
    expect(data.text).toBe('こんにちは。')
    expect(data.quota.stt_sec_used).toBe(2)
    expect(usage()).toEqual({ stt_sec: 2, ai_turns: 0 })
    const [model, params] = run.mock.calls[0]
    expect(model).toBe('@cf/openai/whisper-large-v3-turbo')
    expect(params).toMatchObject({ task: 'transcribe', language: 'ja', vad_filter: true })
    expect(params.audio).toBe(Buffer.from(audio).toString('base64'))
    expect(JSON.stringify(log.mock.calls)).not.toContain(data.text)
    expect(JSON.stringify(log.mock.calls)).not.toContain(params.audio)
  })

  it('allows only one of two competing clips, preserving chat usage', async () => {
    const { post, run, usage, db } = await fixture(3)
    db.prepare('INSERT INTO daily_quota VALUES (?,?,?,?)').run('learner', new Date().toISOString().slice(0, 10), 8, 1)
    const responses = await Promise.all([post(), post()])
    expect(responses.map(r => r.status).sort()).toEqual([200, 429])
    expect(run).toHaveBeenCalledTimes(1)
    expect(usage()).toEqual({ stt_sec: 3, ai_turns: 8 })
  })

  it('checks the first clip too and does not spend quota when AI is disabled', async () => {
    const { post, env, run, usage } = await fixture(1)
    expect((await post()).status).toBe(429)
    env.ENABLE_WORKERS_AI = 'false'
    expect((await post()).status).toBe(503)
    expect(run).not.toHaveBeenCalled()
    expect(usage()).toBeUndefined()
  })

  it('releases only the failed reservation and does not expose provider details', async () => {
    const { post, run, usage } = await fixture()
    await post()
    run.mockRejectedValueOnce(new Error('private provider detail'))
    const response = await post()
    expect(response.status).toBe(503)
    expect(await response.text()).not.toContain('private provider detail')
    expect(usage()).toEqual({ stt_sec: 2, ai_turns: 0 })
  })

  it('keeps the speech request independent of chat BYOK and never queues it offline', async () => {
    const fetch = vi.fn<(url: string, options: RequestInit) => Promise<Response>>()
      .mockResolvedValue(Response.json({ ok: true, data: { text: 'はい' } }))
    vi.stubGlobal('fetch', fetch)
    vi.stubGlobal('navigator', { onLine: true })
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ provider: 'groq', apiKey: 'test' }) })
    const audio = new Blob([encodeSpeech(new Float32Array(80))], { type: 'audio/wav' })
    const { signal } = new AbortController()
    await api.transcribe(audio, signal)
    const [path, options] = fetch.mock.calls[0]
    expect(path).toBe('/api/stt')
    expect(options.body).toBe(audio)
    expect(options.signal).toBe(signal)
    const headers = new Headers(options.headers)
    expect(headers.get('content-type')).toBe('audio/wav')
    expect(headers.has('X-BYOK-Key')).toBe(false)
    vi.stubGlobal('navigator', { onLine: false })
    await expect(api.transcribe(audio, signal)).rejects.toThrow('Offline')
    expect(fetch).toHaveBeenCalledTimes(1)
  })
})
