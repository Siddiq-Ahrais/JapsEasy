import { getUser, profile, type ProfileRow } from '../db/client'
import { invalid, success, failure, type ApiContext } from '../http'
import { UpdatePreferencesRequestSchema } from '../schemas/api'

export async function me(c: ApiContext) {
  const db = c.env.DB
  const { id } = c.get('user')
  const [users, lessons, cards] = await db.batch<ProfileRow | { lessons_completed: number } | { srs_total_count: number, srs_due_count: number }>([
    getUser(db, id),
    db.prepare('SELECT COUNT(completed_at) AS lessons_completed FROM lesson_progress WHERE user_id = ?').bind(id),
    db.prepare(`SELECT count(*) AS srs_total_count, count(*) FILTER (WHERE due_at <= ?) AS srs_due_count
      FROM srs_items WHERE user_id = ?`).bind(Date.now(), id),
  ])
  return success(c, {
    user: profile(users.results[0] as ProfileRow),
    stats: { ...lessons.results[0], ...cards.results[0] },
  })
}

export async function preferences(c: ApiContext) {
  const parsed = UpdatePreferencesRequestSchema.safeParse(c.get('body'))
  if (!parsed.success) return invalid(c)
  const { handle, email_optional, current_jlpt, lang_ui } = parsed.data
  const db = c.env.DB
  const { id } = c.get('user')
  // A recovery hash includes the handle. Changing it requires a fresh upgrade.
  const [update, users] = await db.batch<ProfileRow>([
    db.prepare(`UPDATE users SET lang_ui = COALESCE(?, lang_ui), current_jlpt = COALESCE(?, current_jlpt),
      handle = COALESCE(?, handle), email_optional = CASE WHEN ? THEN ? ELSE email_optional END,
      updated_at = ? WHERE id = ? AND (guest_token_hash IS NULL OR ? IS NULL OR handle = ?)`)
      .bind(lang_ui ?? null, current_jlpt ?? null, handle ?? null, Number(email_optional !== undefined),
        email_optional ?? null, Date.now(), id, handle ?? null, handle ?? null),
    getUser(db, id),
  ])
  if (!update.meta.changes) {
    return failure(c, 409, 'VALIDATION_ERROR', 'Update your recovery credentials when changing this handle.')
  }
  return success(c, { user: profile(users.results[0]) })
}
