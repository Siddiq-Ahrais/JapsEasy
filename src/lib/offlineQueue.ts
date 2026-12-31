import type { UpsertProgressRequest } from '../types/api'
import type { SessionState } from '../state/useSession'
import { api } from './api'

const snapshotKey = 'japseasy_state_cache_v1'
const key = (id: string) => 'japseasy_progress_queue_v1_' + id

export function subscribeQueue(notify: () => void) {
  window.addEventListener('japseasy:pending', notify)
  window.addEventListener('storage', notify)
  return () => {
    window.removeEventListener('japseasy:pending', notify)
    window.removeEventListener('storage', notify)
  }
}

export function pendingProgress(id: string): UpsertProgressRequest[] {
  try {
    const rows = JSON.parse(localStorage.getItem(key(id)) ?? '[]')
    if (Array.isArray(rows)) return rows.filter(row =>
      /^(?:n5-0[1-6]|n[34]-0[1-5])$/.test(row?.lesson_id) &&
      row.jlpt_level === row.lesson_id.slice(0, 2).toUpperCase())
  } catch { /* Missing or unavailable browser storage. */ }
  return []
}

function persist(id: string, rows: UpsertProgressRequest[]) {
  if (rows.length) localStorage.setItem(key(id), JSON.stringify(rows))
  else localStorage.removeItem(key(id))
  window.dispatchEvent(new Event('japseasy:pending'))
}

function flags(input: UpsertProgressRequest, prev?: Pick<UpsertProgressRequest, 'listening_done' | 'shadowing_done' | 'roleplay_done'>) {
  return {
    listening_done: !!(prev?.listening_done || input.listening_done),
    shadowing_done: !!(prev?.shadowing_done || input.shadowing_done),
    roleplay_done: !!(prev?.roleplay_done || input.roleplay_done),
  }
}

export function queueProgress(id: string, input: UpsertProgressRequest) {
  const rows = pendingProgress(id)
  const prev = rows.find(row => row.lesson_id === input.lesson_id)
  const merged = { ...input, ...flags(input, prev), score: Math.max(input.score ?? 0, prev?.score ?? 0) }
  persist(id, [...rows.filter(row => row !== prev), merged])
}

export async function flushProgress(id: string) {
  for (const row of pendingProgress(id)) {
    await api.record(row)
    // Another tab may have added a step while this request was in flight.
    persist(id, pendingProgress(id).filter(item => JSON.stringify(item) !== JSON.stringify(row)))
  }
}

// Apply pending steps over a server snapshot, including after an offline reload.
export function optimisticProgress(state: SessionState, input: UpsertProgressRequest): SessionState {
  const old = state.lessonsProgress.find(row => row.lesson_id === input.lesson_id)
  const steps = flags(input, old)
  const now = Date.now()
  const lesson = {
    lesson_id: input.lesson_id, jlpt_level: input.jlpt_level, ...steps,
    best_score: Math.max(old?.best_score ?? 0, input.score ?? 0), updated_at: now,
    completed_at: old?.completed_at ?? (Object.values(steps).every(Boolean) ? now : null),
  }
  const lessonsProgress = [...state.lessonsProgress.filter(row => row !== old), lesson]
  const jlptSummary = state.jlptSummary.map(summary => {
    if (summary.jlpt_level !== lesson.jlpt_level) return summary
    const rows = lessonsProgress.filter(row => row.jlpt_level === lesson.jlpt_level)
    const count = rows.reduce((n, row) => n + Number(row.listening_done) + Number(row.shadowing_done) + Number(row.roleplay_done), 0)
    return { ...summary, completed_lessons: rows.filter(row => row.completed_at).length,
      steps_completed: count, mastery_pct: Math.round(100 * count / summary.total_steps),
      avg_best_score: Math.round(rows.reduce((sum, row) => sum + row.best_score, 0) / rows.length) }
  })
  const stats = state.stats && { ...state.stats, lessons_completed: lessonsProgress.filter(row => row.completed_at).length }
  return { ...state, stats, lessonsProgress, jlptSummary }
}

export function saveSnapshot({ user, stats, lessonsProgress, jlptSummary }: SessionState) {
  if (!user || !user.username) return
  try {
    localStorage.setItem(snapshotKey, JSON.stringify({
      user: { ...user, email_optional: null }, stats, lessonsProgress, jlptSummary,
    }))
  } catch { /* Online use still works without local storage. */ }
}

export function clearSnapshot() {
  try {
    localStorage.removeItem(snapshotKey)
  } catch { /* Ignore unavailable storage. */ }
}

export function offlineSnapshot(initial: SessionState): SessionState {
  try {
    const cached = JSON.parse(localStorage.getItem(snapshotKey) ?? 'null')
    if (
      cached?.user?.id &&
      typeof cached.user.username === 'string' &&
      cached.user.username.trim().length >= 3 &&
      Array.isArray(cached.lessonsProgress) &&
      Array.isArray(cached.jlptSummary)
    ) {
      return pendingProgress(cached.user.id).reduce(optimisticProgress, {
        ...initial, user: cached.user, stats: cached.stats,
        lessonsProgress: cached.lessonsProgress, jlptSummary: cached.jlptSummary,
      })
    }
  } catch { /* Ignore an unusable snapshot. */ }
  return initial
}
