import { expect, it } from 'vitest'
import { computeSm2 } from '../server/db/sm2'
import { intervalPreview } from '../src/lib/sm2'

const start = { reps: 0, lapses: 0, interval_d: 0, ease: 2.5 }
const now = 123456789

it('Again resets repetitions, floors ease and schedules ten minutes', () => {
  expect(computeSm2({ ...start, reps: 3, ease: 1.35, lapses: 1, interval_d: 9 }, 1, now))
    .toEqual({ reps: 0, lapses: 2, interval_d: 0, ease: 1.3, due_at: now + 600000 })
  expect(intervalPreview(start, 1)).toBe('10m')
})

it('Hard applies a gentle interval increase and an ease penalty', () => {
  expect(computeSm2({ ...start, interval_d: 10 }, 2, now)).toMatchObject({ interval_d: 12, ease: 2.35, reps: 1 })
  expect(intervalPreview(start, 2)).toBe('1d')
})

it.each([3, 4] as const)('matches the scheduled interval to the preview for rating %i', rating => {
  let current = start
  for (const days of rating === 3 ? [1, 6, 15] : [4, 10, Math.round(10 * 2.8 * 1.3)]) {
    expect(intervalPreview(current, rating)).toBe(days + 'd')
    const next = computeSm2(current, rating, now)
    expect(next.due_at).toBe(now + days * 86400000)
    current = next
  }
  expect(computeSm2({ ...current, ease: 3.48 }, 4, now).ease).toBe(3.5)
})
