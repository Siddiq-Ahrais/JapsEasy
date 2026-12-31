import type { LessonModule } from '../../types/curriculum'

export async function loadLessonById(id: string): Promise<LessonModule | undefined> {
  const level = id.split('-')[0]
  const lessons = level === 'n5' ? (await import('./n5')).N5_LESSONS
    : level === 'n4' ? (await import('./n4')).N4_LESSONS
    : level === 'n3' ? (await import('./n3')).N3_LESSONS : []
  return lessons.find(lesson => lesson.id === id)
}
