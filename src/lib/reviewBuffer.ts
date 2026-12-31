import { api } from './api'
import type { GetSrsDueResponse, SrsReviewEntry } from '../types/api'

// Cache a user's last opened review page separately from the mutation buffer.
export function cacheDue(userId: string, page: GetSrsDueResponse) {
  try { localStorage.setItem('japseasy_due_v1_' + userId, JSON.stringify(page)) }
  catch { /* Offline access is optional if storage is unavailable. */ }
}

export function cachedDue(userId: string) {
  try {
    const page: GetSrsDueResponse = JSON.parse(localStorage.getItem('japseasy_due_v1_' + userId) ?? 'null')
    if (Array.isArray(page?.due_items)) return page
  } catch { /* Ignore unreadable snapshots. */ }
}

export function discardDue(userId: string, id: string) {
  const page = cachedDue(userId)
  if (!page?.due_items.some(item => item.id === id)) return
  cacheDue(userId, { ...page, due_items: page.due_items.filter(item => item.id !== id), due_count: page.due_count - 1 })
}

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
    window.dispatchEvent(new Event('japseasy:pending'))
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
      discardDue(userId, row.item_id)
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
