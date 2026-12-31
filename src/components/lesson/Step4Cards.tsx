import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { getNextLessonId } from '../../data/lessons/catalog'
import { lessonPath, useTrack } from '../../data/tracks'
import { useI18n } from '../../i18n/useI18n'
import { api } from '../../lib/api'
import { useSession } from '../../state/useSession'
import type { LessonModule } from '../../types/curriculum'
import type { SrsItemCreateInput } from '../../types/api'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { JlptSeal } from '../ui/JlptSeal'
import { ProgressBar } from '../ui/ProgressBar'

type Candidate = { source: 'fromRole' | 'fromLesson', item: SrsItemCreateInput }

function candidates(lesson: LessonModule, key: string) {
  const pool = new Map<string, Candidate>()
  const options = Object.values(lesson.roleplay.fallbackTree.nodes).flatMap(node => node.options)
  try {
    const fixes = JSON.parse(sessionStorage.getItem(key) ?? '[]')
    for (const row of Array.isArray(fixes) ? fixes.slice(0, 3) : []) {
      if (row?.lesson_id !== lesson.id || typeof row.fix !== 'string' || typeof row.user_text_ja !== 'string') continue
      const text = row.user_text_ja.trim()
      const fix = row.fix.trim()
      if (!text || !fix || fix.toLowerCase() === 'ok') continue
      // The assistant's JA/EN is a partner reply, not a translation of the learner's line.
      const match = options.find(option => option.userPrompt_ja === text)
      const variant = lesson.turns.flatMap(turn => [turn.dualRegister.teineigo, turn.dualRegister.futsuukei])
        .find(line => line.text_ja === text)
      const surface = text.slice(0, 120)
      pool.set(surface, { source: 'fromRole', item: {
        surface_ja: surface, reading: variant?.reading_kana ?? '', romaji: match?.userPrompt_romaji ?? variant?.romaji ?? '',
        gloss_en: match?.userPrompt_en ?? fix.slice(0, 200),
        gloss_id: match?.userPrompt_id ?? (fix.includes('です') ? 'Gunakan akhiran sopan seperti です atau ます.'
          : fix.includes('casual') ? 'Gunakan ragam santai saat berbicara dengan teman.'
          : 'Coba perbaiki jawabanmu sesuai catatan koreksi.'),
        register_note: fix.slice(0, 240),
      } })
    }
  } catch { /* The lesson phrases remain usable without session storage. */ }

  for (const phrase of lesson.starterSrsPhrases) {
    const { surface_ja, reading, romaji, gloss_en, gloss_id, register_note } = phrase
    if (!pool.has(surface_ja)) pool.set(surface_ja, {
      source: 'fromLesson', item: { surface_ja, reading, romaji, gloss_en, gloss_id, register_note },
    })
  }
  return Array.from(pool.values())
}

function Summary({ lesson }: { lesson: LessonModule }) {
  const { t } = useI18n()
  const { lessons, completed } = useTrack(lesson.jlpt_level)
  const next = getNextLessonId(lesson.id)
  return (
    <Card className="space-y-5 p-5 sm:p-7">
      <h2 className="flex items-center gap-3 text-xl font-bold">
        <JlptSeal level={lesson.jlpt_level} />{t('completeLesson')}<Check className="text-sage" size={20} />
      </h2>
      <ProgressBar label={t('trackProgress', { level: lesson.jlpt_level })} value={completed} max={lessons.length} />
      <div className="flex flex-wrap items-center gap-4">
        <Link className="action" to={next ? lessonPath(next) : '/levels'}>{t(next ? 'nextLesson' : 'levels')}<ArrowRight size={16} /></Link>
        <Link className="text-link" to="/srs">{t('reviewDue')}</Link>
      </div>
    </Card>
  )
}

export function Step4Cards({ lesson }: { lesson: LessonModule }) {
  const { t } = useI18n()
  const { refreshSrsStats, isLoading } = useSession()
  const key = 'japseasy_roleplay_fixes_' + lesson.id
  const [pool] = useState(() => candidates(lesson, key))
  const [selected, setSelected] = useState(() => pool.slice(0, 3))
  const [blocked, setBlocked] = useState<Candidate>()
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed' | 'done'>('idle')

  function toggle(card: Candidate) {
    const remove = selected.includes(card)
    if (!remove && selected.length === 3) return setBlocked(card)
    setBlocked(undefined)
    setSelected(remove ? selected.filter(item => item !== card) : [...selected, card])
  }

  async function finish() {
    if (selected.length) {
      setStatus('saving')
      try {
        await api.saveSrsItems({
          lesson_id: lesson.id, jlpt_level: lesson.jlpt_level, items: selected.map(card => card.item),
        })
      } catch {
        setStatus('failed')
        return
      }
      try { sessionStorage.removeItem(key) } catch { /* Save already succeeded. */ }
      void refreshSrsStats()
    }
    setStatus('done')
    window.scrollTo(0, 0)
  }

  if (status === 'done') return <Summary lesson={lesson} />
  return (
    <section className="space-y-4">
      <h2 className="font-bold tabular-nums" aria-live="polite">{t('selected')} · {selected.length} / 3</h2>
      {pool.map(card => {
        const { item } = card
        return (
          <label key={item.surface_ja} className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-hairline bg-surface p-4 has-checked:border-indigo sm:p-5">
            <input type="checkbox" className="mt-1 size-5 shrink-0 accent-indigo" checked={selected.includes(card)}
              disabled={status === 'saving'} onChange={() => toggle(card)} />
            <span className="min-w-0 space-y-1 text-sm leading-6 [overflow-wrap:anywhere]">
              <span className="eyebrow block">{t(card.source)}</span>
              {blocked === card && <span role="status" className="block text-sm text-ochre">{t('capHint')}</span>}
              <span className="jp-text block text-xl font-medium" lang="ja">{item.surface_ja}</span>
              <span className="block text-secondary">{[item.reading, item.romaji].filter(Boolean).join(' · ')}</span>
              <span className="block" lang="en"><b>EN</b> · {item.gloss_en}</span>
              <span className="block" lang="id"><b>ID</b> · {item.gloss_id}</span>
              {item.register_note && item.register_note !== item.gloss_en &&
                <span className="block border-l-2 border-ochre pl-3 text-secondary">{item.register_note}</span>}
            </span>
          </label>
        )
      })}
      {status === 'failed' && <p role="status" className="text-ochre">{t('srsFailed')}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={status === 'saving' || (isLoading && !!selected.length)} onClick={finish}>
          {t(selected.length ? 'saveFinish' : 'skipCards')}
        </Button>
        <Link className="text-link" to="/levels">{t('levels')}</Link>
      </div>
    </section>
  )
}
