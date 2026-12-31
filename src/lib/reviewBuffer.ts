import { api } from './api'
import type { SrsReviewEntry } from '../types/api'

function createBuffer(userId: string) {
  const key = 'japseasy_srs_reviews_v1_' + userId
  let entries: SrsReviewEntry[] = []
  let pending: Promise<boolean> | undefined
  try {
    const rows = JSON.parse(localStorage.getItem(key) ?? '[]')
    if (Array.isArray(rows)) entries = rows.filter(row =>
      typeof row?.item_id === 'string' && /^[a-f0-9-]{36}$/i.test(row.item_id) && [1, 2, 3, 4].includes(row.rating))
  } catch { /* Private browsing may only allow an in-memory buffer. */ }

  function persist() {
    try {
      if (entries.length) localStorage.setItem(key, JSON.stringify(entries))
      else localStorage.removeItem(key)
    } catch { /* Retain the in-memory queue. */ }
  }

  async function submit() {
    while (entries.length) {
      const reviews = entries.slice(0, 5)
      await api.submitSrsReview({ reviews })
      entries.splice(0, reviews.length)
      persist()
    }
  }

  return {
    userId,
    get size() { return entries.length },
    has(id: string) { return entries.some(row => row.item_id === id) },
    add(row: SrsReviewEntry) {
      entries.push(row)
      persist()
    },
    flush() {
      // Visibility, navigation and the fifth rating may coincide.
      pending ??= submit().then(() => true, () => false).finally(() => { pending = undefined })
      return pending
    },
  }
}

let current: ReturnType<typeof createBuffer> | undefined

export function reviewBuffer(userId: string) {
  if (current?.userId !== userId) current = createBuffer(userId)
  return current
}
