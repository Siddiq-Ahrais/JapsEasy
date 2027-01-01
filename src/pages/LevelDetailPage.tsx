import { CheckCircle2, Circle, ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import { activeLevels, bands, labels, lessonPath, roadmapLevels, useTrack } from '../data/tracks'
import { ROADMAP_MODULES } from '../data/roadmap'
import { JlptSeal } from '../components/ui/JlptSeal'
import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { RoadmapPreviewCard, RoadmapReadiness } from '../components/roadmap/RoadmapPreviewCard'
import type { ActiveJlptLevel } from '../types/curriculum'

const steps = [['listen', 'listening_done'], ['shadow', 'shadowing_done'], ['roleplay', 'roleplay_done']] as const

function Modules({ level }: { level: ActiveJlptLevel }) {
  const { t, lang } = useI18n()
  const { lessons, completed, progress } = useTrack(level)
  return (
    <>
      <ProgressBar label={t('finished')} value={completed} max={lessons.length} />
      <ol className="space-y-4">
        {lessons.map(lesson => {
          const row = progress.get(lesson.id)
          return (
            <li key={lesson.id}>
              <Card className="space-y-4 p-5 sm:p-6">
                <div className="flex justify-between gap-2 text-sm font-semibold text-secondary tabular-nums">
                  <span>{t('lesson', { number: lesson.order })}</span>
                  <span>{lesson.estimatedMinutes} {t('minutes')}</span>
                </div>
                <h2 className="text-xl font-bold">{lesson[`title_${lang}`]}</h2>
                <p className="leading-7">{lesson[`subtitle_${lang}`]}</p>
                <p className="border-l-2 border-ochre pl-3 text-sm leading-6 text-secondary">
                  <strong>{t('bridge')}</strong> · {lesson[`animeBridgeHighlight_${lang}`]}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    {steps.map(([name, field]) => {
                      const done = row?.[field]
                      const Icon = done ? CheckCircle2 : Circle
                      return <span key={name} className={`inline-flex items-center gap-1 ${done ? 'text-sage' : 'text-secondary'}`}>
                        <Icon size={15} />{t(name)}<span className="sr-only"> {t(done ? 'doneStep' : 'openStep')}</span>
                      </span>
                    })}
                  </div>
                  <Link className="action" to={lessonPath(lesson.id)}>
                    {t(row?.completed_at ? 'review' : row ? 'resume' : 'start')}<ArrowRight size={16} />
                  </Link>
                </div>
              </Card>
            </li>
          )
        })}
      </ol>
    </>
  )
}

export function LevelDetailPage() {
  const { jlpt } = useParams()
  const { t, lang } = useI18n()
  const level = [...activeLevels, ...roadmapLevels].find(item => item.toLowerCase() === jlpt)
  if (!level) return <Navigate replace to="/levels" />
  const modules = ROADMAP_MODULES.filter(m => m.jlpt_level === level)
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link className="text-link" to="/levels"><ArrowLeft size={16} />{t('levels')}</Link>
      <header className="space-y-3">
        <h1 className="flex flex-wrap items-center gap-3 text-2xl font-bold">
          <JlptSeal level={level} />{t(labels[level])}<span className="eyebrow">CEFR {bands[level]}</span>
        </h1>
        <p className="leading-7 text-secondary">{t(level)}</p>
      </header>
      {level === 'N2' || level === 'N1' ? (
        <>
          <section className="space-y-4 rounded-[10px] border border-hairline bg-subtle p-5">
            <h2 className="eyebrow">Roadmap · {t('plannedTracks')}</h2>
            <p>{t('plannedHint')}</p>
            <p className="rounded-lg border border-hairline bg-surface px-3 py-2 text-xs leading-5 text-secondary">
              {t(level === 'N2' ? 'cefrDec2025N2' : 'cefrDec2025N1')}
            </p>
            <div className="space-y-2 border-t border-hairline pt-3">
              <p className="text-xs font-semibold text-sage">{t('n2n1ReadyBadge')}</p>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link className="text-link" to={`/dictionary?level=${level}`}>
                  {t('exploreN2N1Dict', { level })}<ArrowRight size={15} />
                </Link>
                <Link className="text-link" to={`/writing?level=${level}`}>
                  {t('exploreN2N1Write', { level })}<ArrowRight size={15} />
                </Link>
                <Link className="text-link" to={`/daily-drill?track=${level}`}>
                  {t('exploreN2N1Drill', { level })}<ArrowRight size={15} />
                </Link>
              </div>
            </div>
            <p className="text-sm leading-6 text-secondary tabular-nums">{modules[0].prerequisiteRule[`description_${lang}`]}</p>
            <RoadmapReadiness key={level} level={level} detail />
          </section>
          <div className="grid gap-4 md:grid-cols-2">
            {modules.map(module => <RoadmapPreviewCard key={module.id} module={module} />)}
          </div>
        </>
      ) : <Modules level={level} />}
    </div>
  )
}
