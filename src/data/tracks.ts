import { useNavigate } from 'react-router-dom'
import { saveChoice } from '../lib/storage'
import { useSession } from '../state/useSession'
import { lessonSummaries } from './lessons/catalog'
import type { ActiveJlptLevel, JlptLevel } from '../types/curriculum'

export const activeLevels = ['N5', 'N4', 'N3'] as const
export const roadmapLevels = ['N2', 'N1'] as const
export const bands = { N5: 'A1', N4: 'A2', N3: 'B1', N2: 'B1–B2', N1: 'B2–C1' } as const
export const labels = { N5: 'beginner', N4: 'elementary', N3: 'intermediate', N2: 'advanced', N1: 'expert' } as const
export const levelPath = (level: JlptLevel) => '/levels/' + level.toLowerCase()
export const lessonPath = (id: string) => '/lessons/' + id + '?step=listen'

export function usePickLevel() {
  const navigate = useNavigate()
  const { updatePreferences } = useSession()
  return (level: ActiveJlptLevel) => {
    saveChoice('onboarding', 'done')
    void updatePreferences({ current_jlpt: level }).catch(() => { /* The selection is saved locally. */ })
    navigate(levelPath(level))
  }
}

export function useTrack(level: ActiveJlptLevel) {
  const { lessonsProgress, jlptSummary } = useSession()
  const lessons = lessonSummaries.filter(lesson => lesson.jlpt_level === level)
  const progress = new Map(lessonsProgress.map(row => [row.lesson_id, row]))
  const remaining = lessons.filter(lesson => !progress.get(lesson.id)?.completed_at)
  const completed = jlptSummary.find(row => row.jlpt_level === level)?.completed_lessons ?? lessons.length - remaining.length
  return { lessons, completed, next: remaining[0], progress }
}
