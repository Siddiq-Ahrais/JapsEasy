import { Buffer } from 'node:buffer'
import { MAX_WAV_BYTES, speechSeconds } from '../../shared/speech'
import type { SttResponse } from '../../shared/api'
import { failure, invalid, success, type ApiContext } from '../http'

export async function transcribe(c: ApiContext) {
  const unavailable = () => failure(c, 503, 'UPSTREAM_UNAVAILABLE', 'Transcription unavailable.')
  const tooLarge = () => failure(c, 413, 'PAYLOAD_TOO_LARGE', 'Recording exceeds 15 seconds.')
  const exhausted = () => failure(c, 429, 'STT_QUOTA_EXCEEDED', 'Insufficient daily speech seconds.')
  const type = c.req.header('Content-Type')?.split(';')[0].trim().toLowerCase()
  if (type !== 'audio/wav' || c.req.header('Content-Encoding')) {
    return failure(c, 415, 'UNSUPPORTED_AUDIO', 'Expected uncompressed WAV audio.')
  }
  if (Number(c.req.header('Content-Length')) > MAX_WAV_BYTES) return tooLarge()
  const limit = Number(c.env.DAILY_FREE_STT_SEC)
  if (!c.env.AI || c.env.ENABLE_WORKERS_AI !== 'true' || !Number.isSafeInteger(limit) || limit <= 0) {
    return unavailable()
  }

  const reader = c.req.raw.body?.getReader()
  if (!reader) return invalid(c)
  const wav = new Uint8Array(MAX_WAV_BYTES)
  let size = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (size + value.byteLength > MAX_WAV_BYTES) {
      await reader.cancel()
      return tooLarge()
    }
    wav.set(value, size)
    size += value.byteLength
  }
  const audio = wav.subarray(0, size)
  const seconds = speechSeconds(audio)
  if (!seconds) return invalid(c)
  if (seconds > limit) return exhausted()

  // Reserve before inference. Two parallel requests cannot spend the same second.
  const db = c.env.DB
  const uid = c.get('user').id
  const day = new Date().toISOString().slice(0, 10)
  const row = await db.prepare(`INSERT INTO daily_quota (user_id, day_utc, ai_turns, stt_sec)
    VALUES (?, ?, 0, ?) ON CONFLICT(user_id, day_utc) DO UPDATE
    SET stt_sec = stt_sec + excluded.stt_sec
    WHERE stt_sec + excluded.stt_sec <= ? RETURNING stt_sec`)
    .bind(uid, day, seconds, limit).first<{ stt_sec: number }>()
  if (!row) return exhausted()

  let text: string
  try {
    const result = await c.env.AI.run('@cf/openai/whisper-large-v3-turbo', {
      audio: Buffer.from(audio).toString('base64'),
      task: 'transcribe', language: 'ja', vad_filter: true, condition_on_previous_text: false,
    }, { signal: AbortSignal.timeout(15_000) })
    if (typeof result.text !== 'string') throw new Error('Missing transcription')
    text = result.text.trim().slice(0, 320)
  } catch {
    // Release only this request's reservation. Never log audio, text or upstream errors.
    await db.prepare('UPDATE daily_quota SET stt_sec = stt_sec - ? WHERE user_id = ? AND day_utc = ? AND stt_sec >= ?')
      .bind(seconds, uid, day, seconds).run()
    return unavailable()
  }

  return success(c, {
    text, quota: { day_utc: day, stt_sec_used: row.stt_sec, stt_sec_limit: limit },
  } satisfies SttResponse)
}
