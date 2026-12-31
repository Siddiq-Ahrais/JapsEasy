import { Hono } from 'hono'
import { authenticated } from '../auth/session'
import { computeSm2, type Sm2State } from '../db/sm2'
import { failure, invalid, success, type ApiContext } from '../http'
import {
  DeleteSrsItemRequestSchema, GetSrsDueRequestSchema, GetSrsItemsRequestSchema,
  SaveSrsItemsRequestSchema, SubmitSrsReviewRequestSchema,
} from '../schemas/api'
import type { AppEnv } from '../types'
import type { SrsItem, GetSrsDueResponse } from '../../shared/api'

export const srsRoutes = new Hono<AppEnv>()
const columns = `id, lesson_id, jlpt_level, surface_ja, reading, romaji, gloss_en, gloss_id,
  register_note, due_at, interval_d, ease, reps, lapses, created_at, updated_at`

async function list(c: ApiContext, due: boolean) {
  const query = (due ? GetSrsDueRequestSchema : GetSrsItemsRequestSchema).safeParse(c.req.query())
  if (!query.success) return invalid(c)
  const { jlpt, limit } = query.data
  const db = c.env.DB
  const now = Date.now()
  const where = 'user_id = ?' + (jlpt ? ' AND jlpt_level = ?' : '')
  const params = jlpt ? [c.get('user').id, jlpt] : [c.get('user').id]
  const items = due
    ? db.prepare(`SELECT ${columns} FROM srs_items INDEXED BY idx_srs_items_user_due
        WHERE ${where} AND due_at <= ? ORDER BY due_at ASC LIMIT ?`).bind(...params, now, limit)
    : db.prepare(`SELECT ${columns} FROM srs_items WHERE ${where}
        ORDER BY updated_at DESC, id LIMIT ?`).bind(...params, limit)
  const [rows, counts] = await db.batch([
    items,
    db.prepare(`SELECT COUNT(*) AS total_count, COUNT(CASE WHEN due_at <= ? THEN 1 END) AS due_count,
      MIN(CASE WHEN due_at > ? THEN due_at END) AS next_due_at FROM srs_items WHERE ${where}`)
      .bind(now, now, ...params),
  ])
  const { total_count, due_count, next_due_at } = counts.results[0] as Omit<GetSrsDueResponse, 'due_items'>
  return success(c, due
    ? { due_items: rows.results, total_count, due_count, next_due_at }
    : { items: rows.results, total_count, due_count })
}

srsRoutes.get('/due', authenticated, c => list(c, true))
srsRoutes.get('/items', authenticated, c => list(c, false))

srsRoutes.post('/items', authenticated, async c => {
  const parsed = SaveSrsItemsRequestSchema.safeParse(c.get('body'))
  if (!parsed.success) return invalid(c)
  const { lesson_id, jlpt_level, items } = parsed.data
  const uid = c.get('user').id
  const now = Date.now()
  const unique = new Map(items.map(item => [item.surface_ja, item]))
  // RETURNING reads the existing ID and schedule on conflicts in the same transaction.
  const upsert = c.env.DB.prepare(`INSERT INTO srs_items
    (id, user_id, lesson_id, jlpt_level, surface_ja, reading, romaji, gloss_en, gloss_id,
     register_note, due_at, interval_d, ease, reps, lapses, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 2.5, 0, 0, ?, ?)
    ON CONFLICT(user_id, lesson_id, surface_ja) DO UPDATE SET
      reading = excluded.reading, romaji = excluded.romaji, gloss_en = excluded.gloss_en,
      gloss_id = excluded.gloss_id, register_note = excluded.register_note, updated_at = excluded.updated_at
    RETURNING ${columns}`)
  const saved = await c.env.DB.batch<SrsItem>(Array.from(unique.values(), item =>
    upsert.bind(crypto.randomUUID(), uid, lesson_id, jlpt_level, item.surface_ja, item.reading,
      item.romaji, item.gloss_en, item.gloss_id, item.register_note, now, now, now)))
  return success(c, { saved_count: saved.length, items: saved.map(row => row.results[0]) })
})

srsRoutes.post('/review', authenticated, async c => {
  const parsed = SubmitSrsReviewRequestSchema.safeParse(c.get('body'))
  if (!parsed.success) return invalid(c)
  const db = c.env.DB
  const uid = c.get('user').id
  // The last rating for a card wins. A duplicate cannot advance it twice.
  const ratings = new Map(parsed.data.reviews.map(row => [row.item_id, row.rating]))
  const placeholders = Array(ratings.size).fill('?').join(',')
  const owned = await db.prepare(`SELECT id, interval_d, ease, reps, lapses FROM srs_items
    WHERE user_id = ? AND id IN (${placeholders})`).bind(uid, ...ratings.keys()).all<Sm2State & { id: string }>()
  const states = new Map(owned.results.map(row => [row.id, row]))
  const now = Date.now()
  const update = db.prepare(`UPDATE srs_items SET due_at = ?, interval_d = ?, ease = ?, reps = ?, lapses = ?, updated_at = ?
    WHERE id = ? AND user_id = ? RETURNING id AS item_id, due_at, interval_d, ease, reps, lapses`)
  const statements: D1PreparedStatement[] = []
  for (const [id, rating] of ratings) {
    const state = states.get(id)
    if (!state) continue
    const next = computeSm2(state, rating, now)
    statements.push(update.bind(next.due_at, next.interval_d, next.ease, next.reps, next.lapses, now, id, uid))
  }
  statements.push(db.prepare('SELECT COUNT(*) AS remaining FROM srs_items WHERE user_id = ? AND due_at <= ?').bind(uid, now))
  const rows = await db.batch(statements)
  const { remaining: remaining_due_count } = rows.pop()!.results[0] as { remaining: number }
  const results = rows.flatMap(row => row.results)
  return success(c, { updated_count: results.length, results, remaining_due_count })
})

srsRoutes.delete('/items/:id', authenticated, async c => {
  const parsed = DeleteSrsItemRequestSchema.safeParse(c.req.param())
  if (!parsed.success) return invalid(c)
  const { id } = parsed.data
  const result = await c.env.DB.prepare('DELETE FROM srs_items WHERE id = ? AND user_id = ?')
    .bind(id, c.get('user').id).run()
  if (!result.meta.changes) return failure(c, 404, 'NOT_FOUND', 'Card not found.')
  return success(c, { deleted: true, id })
})
