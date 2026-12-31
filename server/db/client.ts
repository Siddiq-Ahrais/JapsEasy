import type { z } from 'zod'
import { JlptLevelSchema, type JlptMasterySummarySchema, type LessonProgressItemSchema, type JlptLevel } from '../schemas/api'
import type { AuthUser } from '../types'

export const fields = 'u.id, u.username, u.handle, u.email_optional, u.lang_ui, u.current_jlpt, u.created_at, u.updated_at, u.guest_token_hash IS NOT NULL AS upgraded'
export type ProfileRow = AuthUser & { upgraded: number }

export function profile(row: ProfileRow) {
  const { id, username, handle, email_optional, lang_ui, current_jlpt, created_at, updated_at } = row
  return {
    id, username: username ?? null, handle, email_optional, lang_ui, current_jlpt, created_at, updated_at,
    has_recovery_upgrade: Boolean(row.upgraded),
  }
}

export function getUser(db: D1Database, id: string) {
  return db.prepare(`SELECT ${fields} FROM users u WHERE u.id = ?`).bind(id)
}

type Lesson = z.infer<typeof LessonProgressItemSchema>
type Summary = z.infer<typeof JlptMasterySummarySchema>
type Flag = 'listening_done' | 'shadowing_done' | 'roleplay_done'
export type ProgressRow = Omit<Lesson, Flag> & Record<Flag, number>

export function progressQuery(db: D1Database, id: string) {
  return db.prepare(`SELECT lesson_id, jlpt_level, listening_done, shadowing_done, roleplay_done,
    best_score, completed_at, updated_at FROM lesson_progress WHERE user_id = ? ORDER BY lesson_id`).bind(id)
}

const totals = { N5: 6, N4: 5, N3: 5, N2: 4, N1: 4 }

export function summarize(rows: ProgressRow[], current: JlptLevel) {
  const lessons: Lesson[] = rows.map(row => ({
    ...row, listening_done: Boolean(row.listening_done),
    shadowing_done: Boolean(row.shadowing_done), roleplay_done: Boolean(row.roleplay_done),
  }))
  const jlpt_summary: Summary[] = []
  for (const level of JlptLevelSchema.options) {
    const track = rows.filter(row => row.jlpt_level === level)
    const steps = track.reduce((sum, row) => sum + row.listening_done + row.shadowing_done + row.roleplay_done, 0)
    const score = track.reduce((sum, row) => sum + row.best_score, 0)
    const total = totals[level]
    const active = level !== 'N2' && level !== 'N1'
    jlpt_summary.push({
      jlpt_level: level, track_status: active ? 'active' : 'roadmap',
      total_lessons: total, completed_lessons: track.filter(row => row.completed_at !== null).length,
      steps_completed: steps, total_steps: total * 3, mastery_pct: Math.round(100 * steps / (total * 3)),
      avg_best_score: track.length ? Math.round(score / track.length) : 0,
      unlocked: active && (level === 'N5' || level === current || jlpt_summary.at(-1)!.mastery_pct >= 70),
    })
  }
  return { lessons, jlpt_summary }
}
