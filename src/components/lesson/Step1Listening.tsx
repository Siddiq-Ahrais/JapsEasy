import { readChoice, readFurigana, readRate } from '../../lib/storage'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Square } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { useSession } from '../../state/useSession'
import { useDictionary } from '../../lib/dictionary'
import { pauseSpeaking, speakJapanese, stopSpeaking, useJapaneseVoice } from '../../lib/tts'
import type { LessonModule, TokenSegment } from '../../types/curriculum'
import { AnnotatedLine } from '../japanese/AnnotatedLine'
import { DictionaryDrawer } from '../japanese/DictionaryDrawer'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { SegmentedControl } from '../ui/SegmentedControl'

const passes = ['noText', 'script', 'meaning'] as const
const rates = { N5: 0.85, N4: 0.95, N3: 1 }
type Props = { lesson: LessonModule, onComplete: (saved: boolean) => void }

export function Step1Listening({ lesson, onComplete }: Props) {
  const { t } = useI18n()
  const { recordStepProgress } = useSession()
  const voice = useJapaneseVoice()
  useDictionary()
  const [pass, setPass] = useState<typeof passes[number]>('noText')
  const [furigana, setFurigana] = useState(() => readFurigana(lesson.jlpt_level))
  const [romaji, setRomaji] = useState(() => readChoice('romaji', ['off', 'on'], 'off') === 'on')
  const [token, setToken] = useState<TokenSegment>()
  const [line, setLine] = useState(0)
  const [rate, setRate] = useState(() => readRate(rates[lesson.jlpt_level]))
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'failed'>('idle')
  const [saving, setSaving] = useState(false)
  const mounted = useRef(false)
  const { turns, speakers } = lesson
  const speaker = (index: number) => speakers.find(s => s.id === turns[index].speakerId)!
  const paused = state === 'paused'
  const playing = paused || state === 'playing'

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      stopSpeaking()
    }
  }, [])

  function stop() {
    stopSpeaking()
    setState('idle')
  }

  function play(index: number, sequence = false) {
    setLine(index)
    setState('playing')
    speakJapanese(turns[index].dualRegister.teineigo.text_ja, {
      rate, pitch: speaker(index).ttsHint.pitch,
      onError: () => setState('failed'),
      onEnd: () => {
        if (sequence && index + 1 < turns.length) play(index + 1, true)
        else setState('idle')
      },
    })
  }

  function move(index: number) {
    stop()
    setLine(index)
    if (voice) play(index)
  }

  async function finish() {
    stop()
    setSaving(true)
    const saved = await recordStepProgress({
      lesson_id: lesson.id, jlpt_level: lesson.jlpt_level, listening_done: true,
    }).then(() => true, () => false)
    if (mounted.current) onComplete(saved)
  }

  return (
    <section className="space-y-5">
      <SegmentedControl label={t('passes')} value={pass} onChange={setPass}
        options={passes.map((value, i) => ({ value, label: <span className="block py-1 sm:px-3">{i + 1} · {t(value)}</span> }))} />
      <Card className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div aria-live="polite">
            <strong className="text-xl">{t('speaker')} {turns[line].speakerId}</strong>
            <p className="mt-1 text-sm text-secondary tabular-nums">{t('line')} {line + 1} / {turns.length}</p>
          </div>
          <label className="flex items-center gap-2 text-xs font-semibold text-secondary">
            {t('speed')}
            <select value={rate} className="rounded-lg border border-hairline bg-surface p-2 text-sm text-ink tabular-nums"
              onChange={event => { stop(); setRate(Number(event.target.value)) }}>
              {[0.75, 0.85, 0.95, 1, 1.15].map(n => <option key={n} value={n}>{n === 1 ? '1.0' : n}x</option>)}
            </select>
          </label>
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          {turns.map((turn, i) => <span key={turn.turnNo} className={`h-1 flex-1 rounded ${line === i ? 'bg-indigo' : 'bg-hairline'}`} />)}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-3">
          <button className="p-2 disabled:opacity-40" aria-label={t('prev')} disabled={line === 0} onClick={() => move(line - 1)}><ChevronLeft size={18} /></button>
          <Button disabled={!voice} onClick={() => {
            if (!playing) play(0, true)
            else if (pauseSpeaking(!paused)) setState(paused ? 'playing' : 'paused')
            else stop()
          }}>
            {state === 'playing' ? <Pause size={16} /> : <Play size={16} />}
            {t(paused ? 'continueAudio' : playing ? 'pause' : 'playAll')}
          </Button>
          <button aria-label={t('stop')} className="p-2 disabled:opacity-40" disabled={!playing} onClick={stop}><Square size={16} /></button>
          <button aria-label={t('replay')} className="p-2 disabled:opacity-40" disabled={!voice} onClick={() => play(line)}><RotateCcw size={16} /></button>
          <button className="p-2 disabled:opacity-40" aria-label={t('next')} disabled={line === turns.length - 1} onClick={() => move(line + 1)}><ChevronRight size={18} /></button>
        </div>
        <p className="text-center text-sm leading-6 text-secondary">{t(pass === 'noText' ? 'listenHint' : 'lookupHint')}</p>
        {(!voice || state === 'failed') && <p role="status" className="text-center text-sm text-secondary">{t('ttsMissing')}</p>}
      </Card>
      {pass !== 'noText' && <>
        <div className="flex gap-5 text-sm font-semibold">
          <label><input type="checkbox" checked={furigana} onChange={e => setFurigana(e.target.checked)} /> Furigana</label>
          <label><input type="checkbox" checked={romaji} onChange={e => setRomaji(e.target.checked)} /> Romaji</label>
        </div>
        <Card className="divide-y divide-hairline overflow-hidden">
          {turns.map((turn, i) => <AnnotatedLine key={turn.turnNo} turn={turn} speaker={speaker(i).name_romaji}
            register="teineigo" active={line === i} furigana={furigana} romaji={romaji} translations={pass === 'meaning'}
            canPlay={voice} onReplay={() => play(i)} onLookup={word => { stop(); setToken(word) }} />)}
        </Card>
      </>}
      <Button onClick={finish} disabled={saving}>{t('completeListen')}<ArrowRight size={17} /></Button>
      {token && <DictionaryDrawer token={token} onClose={() => setToken(undefined)} />}
    </section>
  )
}
