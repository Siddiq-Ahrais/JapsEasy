import { progressQuery, summarize, type ProgressRow } from '../db/client'
import { JlptLevelSchema, UpsertProgressRequestSchema } from '../schemas/api'
import { invalid, success, type ApiContext } from '../http'

export async function getProgress(c: ApiContext) {
  const level = JlptLevelSchema.optional().safeParse(c.req.query('jlpt'))
  if (!level.success) return invalid(c)
  const { id, current_jlpt } = c.get('user')
  const rows = await progressQuery(c.env.DB, id).all<ProgressRow>()
  const data = summarize(rows.results, current_jlpt)
  if (level.data) data.lessons = data.lessons.filter(lesson => lesson.jlpt_level === level.data)
  return success(c, data)
}

const upsert = `
INSERT INTO lesson_progress (
  user_id, lesson_id, jlpt_level,
  listening_done, shadowing_done, roleplay_done, best_score, completed_at, updated_at
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
ON CONFLICT (user_id, lesson_id) DO UPDATE SET
  listening_done = MAX(lesson_progress.listening_done, excluded.listening_done),
  shadowing_done = MAX(lesson_progress.shadowing_done, excluded.shadowing_done),
  roleplay_done  = MAX(lesson_progress.roleplay_done,  excluded.roleplay_done),
  best_score     = MAX(lesson_progress.best_score,     excluded.best_score),
  completed_at   = CASE
    WHEN lesson_progress.completed_at IS NOT NULL THEN lesson_progress.completed_at
    WHEN MAX(lesson_progress.listening_done, excluded.listening_done) = 1
     AND MAX(lesson_progress.shadowing_done, excluded.shadowing_done) = 1
     AND MAX(lesson_progress.roleplay_done,  excluded.roleplay_done)  = 1
    THEN excluded.updated_at
    ELSE NULL
  END,
  updated_at = excluded.updated_at;`

export async function postProgress(c: ApiContext) {
  const parsed = UpsertProgressRequestSchema.safeParse(c.get('body'))
  if (!parsed.success) return invalid(c)
  const { id, current_jlpt } = c.get('user')
  const { lesson_id, jlpt_level, listening_done, shadowing_done, roleplay_done, score } = parsed.data
  const flags = [listening_done, shadowing_done, roleplay_done].map(value => value ? 1 : 0)
  const now = Date.now()
  const db = c.env.DB
  const [, rows] = await db.batch<ProgressRow>([
    db.prepare(upsert).bind(id, lesson_id, jlpt_level, ...flags, score ?? 0, flags.every(Boolean) ? now : null, now),
    progressQuery(db, id),
  ])
  const { lessons, jlpt_summary } = summarize(rows.results, current_jlpt)
  return success(c, { lesson: lessons.find(item => item.lesson_id === lesson_id), jlpt_summary })
}
