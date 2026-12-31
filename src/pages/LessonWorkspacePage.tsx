import { useEffect, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { loadLessonById } from '../data/lessons/load'
import { useI18n } from '../i18n/useI18n'
import type { LessonModule } from '../types/curriculum'
import { LessonShell } from '../components/layout/LessonShell'
import { Step1Listening } from '../components/lesson/Step1Listening'
import { Step2Shadowing } from '../components/lesson/Step2Shadowing'
import { Step3Roleplay } from '../components/lesson/Step3Roleplay'
import { Card } from '../components/ui/Card'

function Workspace({ id }: { id: string }) {
  const { lang, t } = useI18n()
  const [lesson, setLesson] = useState<LessonModule | null>()
  const [query, setQuery] = useSearchParams()
  const [unsaved, setUnsaved] = useState(false)
  const step = query.get('step')
  useEffect(() => {
    let live = true
    loadLessonById(id).then(value => { if (live) setLesson(value ?? null) },
      () => { if (live) setLesson(null) })
    return () => { live = false }
  }, [id])
  useEffect(() => { window.scrollTo(0, 0) }, [step])
  if (step !== 'listen' && step !== 'shadow' && step !== 'roleplay' && step !== 'cards') {
    return <Navigate replace to="?step=listen" />
  }
  if (lesson === undefined) return <p role="status">{t('loading')}</p>
  if (!lesson) return <Card className="space-y-4 p-5"><p>{t('unavailable')}</p><Link className="text-link" to="/levels">{t('levels')}</Link></Card>
  function complete(saved: boolean) {
    setUnsaved(!saved)
    setQuery({ step: step === 'listen' ? 'shadow' : step === 'shadow' ? 'roleplay' : 'cards' })
  }

  return (
    <>
      <p className="eyebrow">{t(`${step}Title`)}</p>
      <h1 className="text-2xl font-bold sm:text-3xl">{lesson[`title_${lang}`]}</h1>
      {unsaved && <p role="status" className="text-sm text-ochre">{t('unsaved')}</p>}
      {step === 'listen' && <Step1Listening lesson={lesson} onComplete={complete} />}
      {step === 'shadow' && <Step2Shadowing lesson={lesson} onComplete={complete} />}
      {step === 'roleplay' && <Step3Roleplay lesson={lesson} onComplete={complete} />}
      {step === 'cards' && (
        <Card className="space-y-4 p-6">
          <p>{t('soonStep', { number: 7 })}</p>
          <Link className="text-link" to="?step=listen">{t('listenTitle')}</Link>
        </Card>
      )}
    </>
  )
}

export function LessonWorkspacePage() {
  const { lessonId = '' } = useParams()
  return <LessonShell><Workspace key={lessonId} id={lessonId} /></LessonShell>
}
