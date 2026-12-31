import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, ClipboardCheck, Layers, PenTool } from 'lucide-react'
import { useSession } from '../state/useSession'
import { useI18n } from '../i18n/useI18n'
import { readChoice, saveChoice } from '../lib/storage'
import { activeLevels, bands, labels, levelPath, lessonPath, usePickLevel, useTrack } from '../data/tracks'
import { JlptSeal } from '../components/ui/JlptSeal'
import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'

export function HomePage() {
  const { t, lang } = useI18n()
  const { stats, quota, activeJlpt, isApiOffline } = useSession()
  const [dismissed, setDismissed] = useState(() => readChoice('onboarding', ['done', 'new'] as const, 'new') === 'done')
  const pick = usePickLevel()
  const active = activeJlpt === 'N1' || activeJlpt === 'N2' ? 'N3' : activeJlpt
  const { lessons, completed, next, progress } = useTrack(active)
  const row = next && progress.get(next.id)
  const started = row?.listening_done || row?.shadowing_done || row?.roleplay_done

  if (!dismissed && !stats?.lessons_completed) return (
    <section className="py-3 sm:py-8">
      <p className="jp-text mb-3 text-sm font-bold tracking-[0.24em] text-vermilion" lang="ja">日本語会話</p>
      <h1 className="page-title max-w-xl">{t('intro')}</h1>
      <p className="mt-4 max-w-lg leading-7 text-secondary">{t('introHint')}</p>
      <div className="my-7 grid gap-3 md:grid-cols-3">
        {activeLevels.map(level => (
          <button key={level} onClick={() => pick(level)}
            className="group flex flex-col gap-3 rounded-[10px] border border-hairline bg-surface p-5 text-left hover:border-indigo sm:gap-5">
            <span className="flex w-full items-center gap-3">
              <JlptSeal level={level} />
              <span className="text-lg font-bold">{t(labels[level])}</span>
              <ArrowRight size={18} className="ml-auto text-indigo motion-safe:transition-transform group-hover:translate-x-1" />
            </span>
            <span className="flex-1 text-sm leading-6 text-secondary">{t(level)}</span>
            <span className="eyebrow tabular-nums">CEFR {bands[level]}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <Link className="action py-3" to="/placement"><ClipboardCheck size={18} />{t('quickCheck')}</Link>
        <Link className="text-link" to="/writing"><PenTool size={16} />{t('navWriting')}</Link>
        <Link className="text-link" to="/daily-drill"><CalendarCheck size={16} />{t('navDailyDrill')}</Link>
        <Link className="text-link" to="/levels#roadmap">{t('previewLink')}</Link>
      </div>
      <button className="mt-8 text-sm text-secondary hover:underline" onClick={() => {
        saveChoice('onboarding', 'done')
        setDismissed(true)
      }}>{t('dismiss')}</button>
    </section>
  )

  return (
    <section className="mx-auto max-w-3xl space-y-6 py-4">
      <h1 className="page-title">{t('hub')}</h1>
      <Card className="space-y-6 p-5 sm:p-8">
        <Link className="flex items-center gap-3 font-bold" to={levelPath(active)}>
          <JlptSeal level={active} />{t(labels[active])}<ArrowRight size={17} />
        </Link>
        <ProgressBar label={t('finished')} value={completed} max={lessons.length} />
        {next && <h2 className="text-xl font-bold">{next[`title_${lang}`]}</h2>}
        <Link className="action" to={lessonPath((next ?? lessons[0]).id)}>
          {t(!next ? 'review' : started ? 'resume' : 'start')}<ArrowRight size={17} />
        </Link>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/writing" className="flex items-center gap-3 rounded-[10px] border border-hairline bg-surface p-5 hover:border-indigo">
          <PenTool size={18} className="text-indigo" />
          <div className="min-w-0">
            <strong className="block">{t('navWriting')}</strong>
            <span className="text-xs text-secondary">{t('homeWritingHint')}</span>
          </div>
          <ArrowRight size={16} className="ml-auto shrink-0 text-indigo" />
        </Link>
        <Link to="/daily-drill" className="flex items-center gap-3 rounded-[10px] border border-hairline bg-surface p-5 hover:border-indigo">
          <CalendarCheck size={18} className="text-indigo" />
          <div className="min-w-0">
            <strong className="block">{t('navDailyDrill')}</strong>
            <span className="text-xs text-secondary">{t('homeDailyHint')}</span>
          </div>
          <ArrowRight size={16} className="ml-auto shrink-0 text-indigo" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/srs" className="flex items-center gap-3 rounded-[10px] border border-hairline bg-surface p-5 hover:border-indigo">
          <Layers size={18} />{t('due')}<strong className="ml-auto tabular-nums">{stats?.srs_due_count ?? '—'}</strong>
        </Link>
        <Card className="flex items-center justify-between gap-3 p-5">
          {t('daily')}<strong className="tabular-nums">{quota && !isApiOffline ? `${quota.ai_turns_remaining}/${quota.ai_turns_limit}` : '—'}</strong>
        </Card>
      </div>
      <Link to="/levels" className="text-link">{t('levels')}<ArrowRight size={16} /></Link>
    </section>
  )
}
