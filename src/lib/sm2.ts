import { computeSm2, type Sm2State } from '../../shared/sm2'
import type { SrsReviewEntry } from '../types/api'

export function intervalPreview(current: Sm2State, rating: SrsReviewEntry['rating']) {
  const { interval_d, due_at } = computeSm2(current, rating, 0)
  return interval_d ? interval_d + 'd' : due_at / 60000 + 'm'
}
