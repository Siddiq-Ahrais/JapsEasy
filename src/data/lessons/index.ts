import type { JlptLevel, LessonModule } from '../../types/curriculum'
import { N5_LESSONS } from './n5'
import { N4_LESSONS } from './n4'
import { N3_LESSONS } from './n3'

export const LESSONS_BY_LEVEL: Record<JlptLevel, LessonModule[]> = {
  N5: N5_LESSONS, N4: N4_LESSONS, N3: N3_LESSONS, N2: [], N1: [],
}
export const ALL_LESSONS = [...N5_LESSONS, ...N4_LESSONS, ...N3_LESSONS]

export function getLessonById(id: string) {
  return ALL_LESSONS.find(lesson => lesson.id === id)
}

export function getLessonsByLevel(level: JlptLevel) {
  return LESSONS_BY_LEVEL[level]
}

export function getNextLessonId(id: string): string | null {
  const index = ALL_LESSONS.findIndex(lesson => lesson.id === id)
  return index < 0 ? null : ALL_LESSONS[index + 1]?.id ?? null
}

// Browser pages import ./load directly to avoid the eager catalog above.
export { loadLessonById } from './load'
