import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PLACEMENT_QUESTIONS as questions, recommendLevel } from '../data/placement'
import { activeLevels, usePickLevel } from '../data/tracks'
import { Card } from '../components/ui/Card'
import { JlptSeal } from '../components/ui/JlptSeal'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { useI18n } from '../i18n/useI18n'

export function PlacementPage() {
  const { t, lang } = useI18n()
  const [answers, setAnswers] = useState<number[]>([])
  const pick = usePickLevel()
  const question = questions[answers.length]
  const score = answers.filter((answer, index) => questions[index].correctIndex === answer).length
  const level = recommendLevel(score)

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-bold">{t('placement')}</h1>
        {question && <Link className="text-link" to="/levels">{t('skip')}</Link>}
      </header>
      {question ? (
        <Card className="space-y-6 p-5 sm:p-8">
          <ProgressBar label={t('question')} value={answers.length + 1} max={questions.length} />
          <h2 aria-live="polite" className="text-lg leading-9 font-semibold">{question[`prompt_${lang}`]}</h2>
          <div className="grid gap-3">
            {question.options.map((option, index) => (
              <button key={index} type="button" className="flex items-center gap-3 rounded-lg border border-hairline p-4 text-left hover:border-indigo hover:bg-indigo-soft"
                onClick={() => setAnswers([...answers, index])}>
                <span className="text-xs font-bold text-secondary">{'ABC'[index]}</span>
                <span className="jp-text">{option[lang]}</span>
              </button>
            ))}
          </div>
        </Card>
      ) : (
        <Card className="space-y-6 p-5 sm:p-8">
          <ProgressBar label={t('score')} value={score} max={questions.length} />
          <h2 aria-live="polite" className="flex items-center gap-3 text-xl font-bold">{t('result')} <JlptSeal level={level} /></h2>
          <p className="leading-7">{t(`why${level}`)}</p>
          <Button onClick={() => pick(level)}>{t('begin', { level })}<ArrowRight size={16} /></Button>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {t('pickOther')}
            {activeLevels.filter(item => item !== level).map(item => (
              <button key={item} onClick={() => pick(item)} className="rounded-lg border border-hairline px-4 py-3 font-bold hover:bg-subtle">{item}</button>
            ))}
          </div>
          <details className="border-t border-hairline pt-5">
            <summary className="cursor-pointer font-semibold text-indigo">{t('checkAnswers')}</summary>
            {questions.map((q, i) => (
              <div key={q.id} className="mt-5 space-y-2 text-sm leading-7">
                <p className="font-bold">{i + 1}. {q[`prompt_${lang}`]}</p>
                {answers[i] !== q.correctIndex && <p className="text-secondary">{t('yourAnswer')} · {q.options[answers[i]][lang]}</p>}
                <p className="text-sage">{t('answer')} · {q.options[q.correctIndex][lang]}</p>
                <p>{q[`explanation_${lang}`]}</p>
              </div>
            ))}
          </details>
        </Card>
      )}
    </section>
  )
}
