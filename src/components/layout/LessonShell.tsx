import { ArrowLeft, BookText } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useI18n } from '../../i18n/useI18n'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { JlptSeal } from '../ui/JlptSeal'
import { LanguageSwitch } from './LanguageSwitch'
import { OfflineBanner } from './OfflineBanner'

const steps = ['listen', 'shadow', 'roleplay', 'cards'] as const

export function LessonShell() {
  const { lessonId = '' } = useParams()
  const [query] = useSearchParams()
  const { t } = useI18n()
  const current = steps.find(step => step === query.get('step')) ?? 'listen'
  if (!/^(n5-0[1-6]|n[34]-0[1-5])$/.test(lessonId)) {
    return <main className="mx-auto max-w-3xl p-5"><NotFoundPage /></main>
  }
  const [track, number] = lessonId.split('-')
  const level = track.toUpperCase() as 'N5' | 'N4' | 'N3'
  return (
    <>
      <header className="sticky top-0 border-b border-hairline bg-canvas">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 px-3 lg:px-6">
          <div className="flex h-14 items-center gap-2 text-sm font-bold tabular-nums">
            <Link to={'/levels/' + track} aria-label={t('back') + ' ' + level} className="p-1"><ArrowLeft size={20} /></Link>
            <JlptSeal level={level} />{t('lesson', { number })}
          </div>
          <nav aria-label={t('steps')} className="order-last flex w-full justify-between pb-2 text-xs font-semibold lg:order-none lg:w-auto lg:gap-2 lg:pb-0">
            {steps.map((step, index) => (
              <Link key={step} to={'?step=' + step} aria-current={step === current ? 'step' : undefined}
                className="rounded-lg px-1 py-2 text-secondary tabular-nums aria-[current=step]:bg-indigo-soft aria-[current=step]:text-indigo sm:px-3">
                {index + 1} {t(step)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/dictionary" aria-label={t('dictionary')} className="p-1"><BookText size={19} /></Link>
            <LanguageSwitch />
          </div>
        </div>
      </header>
      <OfflineBanner />
      <main className="mx-auto max-w-3xl space-y-4 px-5 py-10">
        <h1 className="page-title">{t(`${current}Title`)}</h1>
        <p>{t('lessonNote')}</p>
        {current === 'roleplay' && <p className="text-sm text-secondary">{t('aiNotice')}</p>}
        <Link className="text-link" to="/credits">{t('credits')}</Link>
      </main>
    </>
  )
}
