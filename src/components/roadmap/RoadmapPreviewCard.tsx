import { useState } from 'react'
import { ArrowRight, Bookmark } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { RoadmapModule } from '../../types/curriculum'
import { lessonPath, useTrack } from '../../data/tracks'
import { useSession } from '../../state/useSession'
import { useI18n } from '../../i18n/useI18n'
import { readChoice, saveChoice } from '../../lib/storage'
import { ProgressBar } from '../ui/ProgressBar'
import { Card } from '../ui/Card'

export function RoadmapPreviewCard({ module }: { module: RoadmapModule }) {
  const { t, lang } = useI18n()
  return (
    <Card className="space-y-4 p-5 sm:p-6">
      <div className="flex justify-between gap-2 text-xs font-bold text-secondary tabular-nums">
        <span>{module.id.toUpperCase()}</span>
        <span>{module.estimatedHours - 1}–{module.estimatedHours} {t('hours')}</span>
      </div>
      <h3 className="text-lg font-bold">{module[`title_${lang}`]}</h3>
      <p className="text-sm leading-6">{module[`summary_${lang}`]}</p>
      <h4 className="text-sm font-bold">{t('milestones')}</h4>
      <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-secondary">
        {module[`canDoMilestones_${lang}`].map(goal => <li key={goal}>{goal}</li>)}
      </ul>
      <div className="flex flex-wrap gap-2">
        {module.grammarPreview.map(tag => <span className="rounded bg-subtle px-2 py-1 text-sm" key={tag}>{tag}</span>)}
      </div>
    </Card>
  )
}

export function RoadmapReadiness({ level, detail = false }: { level: 'N2' | 'N1', detail?: boolean }) {
  const { t } = useI18n()
  const { activeJlpt } = useSession()
  const active = activeJlpt === 'N2' || activeJlpt === 'N1' ? 'N3' : activeJlpt
  const { completed } = useTrack('N3')
  const { next, lessons } = useTrack(active)
  const key = `roadmap_${level}` as const
  const [saved, setSaved] = useState(() => readChoice(key, ['yes', 'no'] as const, 'no') === 'yes')
  const ready = level === 'N2' && completed >= 4

  return (
    <div className="space-y-4">
      <div className={ready ? 'text-sage' : 'text-secondary'}>
        <ProgressBar label={ready ? t('n3progress') + ' · ' + t('ready') : t('n3progress')} value={completed} max={5} />
      </div>
      {detail && <div className="flex flex-wrap items-center gap-4">
        <button aria-pressed={saved} className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface p-3 text-sm font-semibold hover:border-indigo" onClick={() => {
          saveChoice(key, saved ? 'no' : 'yes')
          setSaved(!saved)
        }}>
          <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />{t(saved ? 'saved' : 'bookmark')}
        </button>
        <Link className="text-link" to={lessonPath((next ?? lessons[0]).id)}>
          {t('backTrack', { level: active })}<ArrowRight size={16} />
        </Link>
      </div>}
    </div>
  )
}
