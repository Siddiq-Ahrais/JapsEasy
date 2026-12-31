import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { activeLevels, bands, labels, levelPath, roadmapLevels, useTrack, usePickLevel } from '../data/tracks'
import { JlptSeal } from '../components/ui/JlptSeal'
import { ProgressBar } from '../components/ui/ProgressBar'
import { RoadmapReadiness } from '../components/roadmap/RoadmapPreviewCard'
import { useI18n } from '../i18n/useI18n'
import type { ActiveJlptLevel } from '../types/curriculum'

function ActiveTrack({ level }: { level: ActiveJlptLevel }) {
  const { t } = useI18n()
  const { lessons, completed } = useTrack(level)
  const pick = usePickLevel()
  return (
    <li className="relative pl-10">
      <span className="absolute top-5 -left-4 bg-canvas"><JlptSeal level={level} /></span>
      <div className="relative space-y-4 rounded-[10px] border border-hairline bg-surface p-5 hover:border-indigo">
        <span className="flex items-center gap-3">
          <Link to={levelPath(level)} className="text-lg font-bold after:absolute after:inset-0" onClick={event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            pick(level)
          }}>
            <span className="sr-only">{level} </span>{t(labels[level])}
          </Link>
          <span className="eyebrow">CEFR {bands[level]}</span>
          <ArrowRight size={18} className="ml-auto text-indigo" />
        </span>
        <span className="block text-sm leading-6 text-secondary">{t(level)}</span>
        <ProgressBar value={completed} max={lessons.length} label={t('finished')} />
      </div>
    </li>
  )
}

export function LevelsPage() {
  const { t } = useI18n()
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title">{t('levels')}</h1>
        <Link className="text-link" to="/placement">{t('placement')}<ArrowRight size={16} /></Link>
      </header>
      <ol className="ml-4 space-y-4 border-l border-hairline">
        {activeLevels.map(level => <ActiveTrack key={level} level={level} />)}
      </ol>
      <section id="roadmap" className="space-y-4">
        <h2 className="text-2xl font-bold">{t('plannedTracks')}</h2>
        <p className="text-secondary">{t('plannedHint')}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {roadmapLevels.map(level => (
            <Link to={levelPath(level)} key={level} className="grid gap-4 rounded-[10px] border border-hairline bg-subtle p-5 hover:border-secondary">
              <div className="flex items-center gap-3 text-secondary">
                <strong className="rounded border-2 px-2 py-1 text-xs tracking-wider">{level} · ROADMAP</strong>
                <span className="text-sm">{bands[level]}</span><ArrowRight className="ml-auto" size={18} />
              </div>
              <h3 className="text-lg font-bold">{t(labels[level])}</h3>
              <p className="text-sm leading-6">{t(level)}</p>
              <RoadmapReadiness level={level} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
