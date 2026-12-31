import { numericAudioRates, readChoice, readFurigana, readRate, readScriptColors } from '../../lib/storage'
import { memo, useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Mic, MicOff, Play, Repeat1, Square } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { useSession } from '../../state/useSession'
import { useDictionary } from '../../lib/dictionary'
import type { ReadingRange } from '../../lib/japaneseScript'
import {
  evaluateJapaneseSpeech,
  isSttSupported,
  startJapaneseListening,
  type ListeningSession,
  type SpeechMatchResult,
  type SttErrorCode,
} from '../../lib/stt'
import { startShadowingSequence, useJapaneseVoice, type ShadowRole, type SpeakingWindow } from '../../lib/tts'
import type { LessonModule, RegisterMode, TokenSegment } from '../../types/curriculum'
import { AnnotatedLine } from '../japanese/AnnotatedLine'
import { DictionaryDrawer } from '../japanese/DictionaryDrawer'
import { TokenizedJapanese } from '../japanese/RubyToken'
import { ScriptLegend } from '../japanese/ScriptText'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { SegmentedControl } from '../ui/SegmentedControl'

const registers = [
  { value: 'teineigo', label: 'Teineigo' },
  { value: 'futsuukei', label: 'Futsuukei' },
] as const
type View = RegisterMode | 'pair'
type ComparisonProps = {
  lesson: LessonModule
  view: View
  index: number
  register: RegisterMode
  furigana: boolean
  romaji: boolean
  scriptColors: boolean
  readingRange: ReadingRange | null
  canPlay: boolean
  onReplay: (index: number, register: RegisterMode) => void
  onLookup: (word: TokenSegment) => void
}

// Keep countdown ticks independent of the full annotated script.
const Comparison = memo(function Comparison({
  lesson, view, index, register, furigana, romaji, scriptColors, readingRange, canPlay, onReplay, onLookup,
}: ComparisonProps) {
  const { lang, t } = useI18n()
  return (
    <ol className="space-y-7">
      {lesson.turns.map((turn, i) => {
        const pair = turn.dualRegister
        const speaker = lesson.speakers.find(s => s.id === turn.speakerId)!
        return (
          <li key={turn.turnNo} className="space-y-3 [overflow-wrap:anywhere]">
            <div className="grid gap-3 lg:grid-cols-2">
              {registers.map(({ value, label }) => {
                const isActiveLine = i === index && value === register
                return (
                  <Card key={value} className={`min-w-0 overflow-hidden ${view === 'pair' || view === value ? '' : 'hidden lg:block'}`}>
                    <h3 className={`border-t-2 px-4 pt-4 text-sm font-bold sm:px-6 ${value === 'teineigo' ? 'border-indigo text-indigo' : 'border-ochre text-ochre'}`}>
                      {label} · {t(value)}
                    </h3>
                    <AnnotatedLine turn={turn} speaker={speaker.name_romaji} register={value}
                      active={isActiveLine} furigana={furigana} romaji={romaji}
                      scriptColors={scriptColors} readingRange={isActiveLine ? readingRange : null}
                      translations={false} showTip={false} canPlay={canPlay}
                      onReplay={() => onReplay(i, value)} onLookup={onLookup} />
                  </Card>
                )
              })}
            </div>
            <aside className="space-y-2 border-l-2 border-ochre bg-ochre-soft px-4 py-3 text-sm leading-6">
              <strong>{t('bridge')} · {t(pair.safetyLevel)}</strong>
              <div className="flex flex-wrap gap-2">
                {pair.keyTransformations.map(change => (
                  <span key={change} lang="ja" className="jp-text rounded border border-hairline bg-surface px-2">{change}</span>
                ))}
              </div>
              <p>{pair[`animeBridgeNote_${lang}`]}</p>
              {turn.pronunciationTip && <p><b>{t('soundTip')}</b> · {turn.pronunciationTip[lang]}</p>}
            </aside>
          </li>
        )
      })}
    </ol>
  )
})

type Props = { lesson: LessonModule, onComplete: (saved: boolean) => void }

export function Step2Shadowing({ lesson, onComplete }: Props) {
  const { t } = useI18n()
  const { recordStepProgress } = useSession()
  const voice = useJapaneseVoice()
  useDictionary()
  const [register, setRegister] = useState<RegisterMode>('teineigo')
  const [compare, setCompare] = useState(false)
  const [role, setRole] = useState<ShadowRole>('both')
  const [rate, setRate] = useState(() => readRate())
  const [loop, setLoop] = useState(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [countdown, setCountdown] = useState<SpeakingWindow | null>(null)
  const [readingRange, setReadingRange] = useState<ReadingRange | null>(null)
  const [furigana, setFurigana] = useState(() => readFurigana(lesson.jlpt_level))
  const [romaji, setRomaji] = useState(() => readChoice('romaji', ['off', 'on'], 'off') === 'on')
  const [scriptColors, setScriptColors] = useState(readScriptColors)
  const [token, setToken] = useState<TokenSegment>()
  const [saving, setSaving] = useState(false)
  const [listening, setListening] = useState(false)
  const [micInterim, setMicInterim] = useState('')
  const [micMatch, setMicMatch] = useState<(SpeechMatchResult & { lineIndex: number, register: RegisterMode }) | null>(null)
  const [micError, setMicError] = useState<SttErrorCode | null>(null)
  const controller = useRef<ReturnType<typeof startShadowingSequence> | null>(null)
  const micSession = useRef<ListeningSession | null>(null)
  const mounted = useRef(false)
  const deck = useRef<HTMLDivElement>(null)
  const micSupported = isSttSupported()
  const turn = lesson.turns[index]
  const line = turn.dualRegister[register]
  const name = (id: 'A' | 'B') => lesson.speakers.find(s => s.id === id)!.name_romaji

  useLayoutEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      controller.current?.stop()
      micSession.current?.abort()
      micSession.current = null
    }
  }, [])

  const speaking = countdown !== null
  useLayoutEffect(() => {
    // Measure after the prompt and countdown have taken their final space.
    if (speaking) deck.current?.scrollIntoView({ block: 'nearest' })
  }, [speaking, index])

  const stopMic = useCallback(() => {
    micSession.current?.abort()
    micSession.current = null
    setListening(false)
    setMicInterim('')
  }, [])

  const stop = useCallback(() => {
    controller.current?.stop()
    controller.current = null
    setCountdown(null)
    setReadingRange(null)
    setPlaying(false)
  }, [])

  const start = useCallback((startIndex: number, track?: RegisterMode) => {
    stopMic()
    controller.current?.stop()
    setPlaying(true)
    setFailed(false)
    setReadingRange(null)
    if (track) setRegister(track)
    controller.current = startShadowingSequence({
      lesson, register: track ?? register, role, rate, loop, startIndex, single: !!track,
      onTurn: setIndex,
      onWindow: setCountdown,
      onProgress: range => {
        if (mounted.current) setReadingRange(range)
      },
      onAudioError: () => setFailed(true),
      onEnd: () => {
        controller.current = null
        setReadingRange(null)
        setPlaying(false)
        if (!track) setIndex(0)
      },
    })
  }, [lesson, register, role, rate, loop, stopMic])

  const lookup = useCallback((word: TokenSegment) => {
    stop()
    stopMic()
    setToken(word)
  }, [stop, stopMic])

  function toggleMic() {
    if (listening) {
      micSession.current?.stop()
      return
    }
    if (!micSupported) {
      setMicError('unsupported')
      return
    }
    stop()
    setMicError(null)
    setMicInterim('')
    const targetIndex = index
    const targetRegister = register
    const targetLine = lesson.turns[targetIndex].dualRegister[targetRegister]
    micSession.current = startJapaneseListening({
      onStart: () => {
        if (!mounted.current) return
        setListening(true)
        setMicError(null)
      },
      onInterim: text => {
        if (mounted.current) setMicInterim(text)
      },
      onResult: (_text, alternatives) => {
        if (!mounted.current) return
        setMicInterim('')
        const evaluated = evaluateJapaneseSpeech(alternatives, targetLine.text_ja, targetLine.reading_kana)
        setMicMatch({ ...evaluated, lineIndex: targetIndex, register: targetRegister })
      },
      onError: code => {
        if (!mounted.current) return
        setMicError(code)
      },
      onEnd: () => {
        micSession.current = null
        if (!mounted.current) return
        setListening(false)
        setMicInterim('')
      },
    })
  }

  function move(direction: 1 | -1) {
    stopMic()
    setLoop(false)
    if (controller.current) controller.current.move(direction)
    else setIndex(index + direction)
  }

  function changeTrack(value: RegisterMode) {
    if (register !== value) {
      stop()
      stopMic()
      setRegister(value)
    }
  }

  async function finish() {
    stop()
    stopMic()
    setSaving(true)
    const saved = await recordStepProgress({
      lesson_id: lesson.id, jlpt_level: lesson.jlpt_level, shadowing_done: true,
    }).then(() => true, () => false)
    if (mounted.current) onComplete(saved)
  }

  const activeMatch = micMatch && micMatch.lineIndex === index && micMatch.register === register ? micMatch : null
  const micErrorMessageKey = micError === 'unsupported'
    ? 'micUnsupported'
    : micError === 'not-allowed'
      ? 'micDenied'
      : micError === 'no-speech'
        ? 'micNoSpeech'
        : micError === 'audio-capture'
          ? 'micAudioError'
          : micError === 'network'
            ? 'micNetworkError'
            : micError ? 'micError' : null

  return (
    <section className="space-y-5">
      <Card className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="eyebrow mb-2">{t('trackRegister')}</h2>
            <SegmentedControl label={t('trackRegister')} value={register} onChange={changeTrack} options={[...registers]} />
          </div>
          <div className="min-w-0">
            <h2 className="eyebrow mb-2">{t('roleMode')}</h2>
            <SegmentedControl<ShadowRole> label={t('roleMode')} value={role}
              onChange={value => { stop(); setRole(value) }}
              options={[
                { value: 'both', label: t('both') },
                ...(['A', 'B'] as const).map(id => ({
                  value: id === 'A' ? 'mute-a' as const : 'mute-b' as const,
                  label: <span className="block py-1">{t('myRole', { role: id })}
                    <span className="mt-1 block font-medium [overflow-wrap:anywhere]">{name(id)}</span>
                  </span>,
                })),
              ]} />
          </div>
        </div>
        <div ref={deck} className="space-y-3 border-t border-hairline pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p aria-live="polite" className="font-semibold tabular-nums">{t('turn')} {index + 1} / {lesson.turns.length} · {turn.speakerId} · {name(turn.speakerId)}</p>
            <select aria-label={t('speed')} value={rate} className="rounded-lg border border-hairline bg-surface px-2 py-1.5 tabular-nums"
              onChange={event => { stop(); setRate(Number(event.target.value)) }}>
              {numericAudioRates.map(n => <option key={n} value={n}>{n === 1 ? '1.0' : n}x</option>)}
            </select>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-3">
            <button className="p-2 disabled:opacity-40" aria-label={t('prev')} disabled={index === 0} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
            <Button onClick={() => playing ? stop() : start(index)}>
              {playing ? <Square size={15} /> : <Play size={15} />}{t(playing ? 'stop' : 'play')}
            </Button>
            <button className="p-2 disabled:opacity-40" aria-label={t('next')} disabled={index === lesson.turns.length - 1 && !playing} onClick={() => move(1)}><ChevronRight size={18} /></button>
            <button aria-pressed={loop} className="flex min-h-10 items-center gap-1 rounded-lg px-2 text-xs font-bold text-secondary aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
              onClick={() => { controller.current?.setLoop(!loop); setLoop(!loop) }}>
              <Repeat1 size={16} />{t('loopLine')}
            </button>
            <button
              type="button"
              aria-pressed={listening}
              onClick={toggleMic}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-colors ${
                listening
                  ? 'border-vermilion bg-vermilion text-surface motion-safe:animate-pulse'
                  : 'border-hairline bg-surface text-ink hover:border-indigo hover:text-indigo'
              }`}
            >
              {listening ? <MicOff size={15} /> : <Mic size={15} />}
              {t(listening ? 'micStop' : 'micStart')}
            </button>
          </div>
          {(playing || listening) && <div className="rounded-lg bg-indigo-soft p-3 [overflow-wrap:anywhere]">
            <TokenizedJapanese
              tokens={line.tokens}
              furigana={furigana}
              scriptColors={scriptColors}
              readingRange={playing ? readingRange : null}
              className={`text-xl text-balance ${scriptColors ? '' : 'text-indigo'}`}
              onLookup={lookup}
            />
            {romaji && <p className="mt-1 text-sm text-secondary" lang="ja-Latn">{line.romaji}</p>}
          </div>}
          {(listening || micInterim || activeMatch || micErrorMessageKey) && (
            <div role="status" className="space-y-1.5 rounded-lg border border-hairline bg-subtle p-3 text-sm">
              {listening && (
                <p className="font-semibold text-vermilion">
                  {t('micListening')}
                </p>
              )}
              {micInterim && (
                <p className="jp-text text-base text-ink" lang="ja">
                  <span className="mr-2 font-sans text-xs font-semibold text-secondary">{t('micHeard')}:</span>
                  {micInterim}
                </p>
              )}
              {activeMatch && !listening && (
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="jp-text text-base font-medium text-ink" lang="ja">
                      <span className="mr-2 font-sans text-xs font-semibold text-secondary">{t('micHeard')}:</span>
                      {activeMatch.bestTranscript}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                      activeMatch.rating === 'great'
                        ? 'bg-sage-soft text-sage'
                        : activeMatch.rating === 'close'
                          ? 'bg-ochre-soft text-ochre'
                          : 'bg-vermilion-soft text-vermilion'
                    }`}>
                      {activeMatch.score}%
                    </span>
                  </div>
                  <p className="text-xs font-medium text-secondary">
                    {t(activeMatch.rating === 'great' ? 'micMatchGreat' : activeMatch.rating === 'close' ? 'micMatchClose' : 'micMatchRetry')}
                  </p>
                </div>
              )}
              {micErrorMessageKey && <p className="text-xs text-vermilion">{t(micErrorMessageKey)}</p>}
            </div>
          )}
          {countdown && <div className="space-y-2 text-indigo">
            <div className="flex justify-between gap-2 font-bold">
              <span role="status">{t('speakAloud')}</span>
              <span className="shrink-0 tabular-nums">{(countdown.remainingMs / 1000).toFixed(1)} s</span>
            </div>
            <progress className="block h-2 w-full appearance-none overflow-hidden rounded bg-hairline accent-indigo [&::-webkit-progress-bar]:bg-hairline [&::-webkit-progress-value]:bg-indigo [&::-moz-progress-bar]:bg-indigo" aria-label={t('speakAloud')} max={1} value={countdown.progress} />
            <button onClick={() => move(1)} className="text-link min-h-10">{t('doneSpeaking')}<ArrowRight size={16} /></button>
          </div>}
          {(!voice || failed) && <p className="text-sm leading-6 text-secondary">{t('shadowSilent')}</p>}
        </div>
      </Card>
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="lg:hidden">
            <SegmentedControl<View> label={t('showRegister')} value={compare ? 'pair' : register}
              options={[...registers, { value: 'pair', label: t('comparePair') }]}
              onChange={value => {
                setCompare(value === 'pair')
                if (value !== 'pair') changeTrack(value)
              }} />
          </div>
          <div className="flex flex-wrap gap-5 text-sm font-semibold">
            <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={furigana} onChange={e => setFurigana(e.target.checked)} /> Furigana</label>
            <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={romaji} onChange={e => setRomaji(e.target.checked)} /> Romaji</label>
            <label className="inline-flex items-center gap-1.5"><input type="checkbox" checked={scriptColors} onChange={e => setScriptColors(e.target.checked)} /> {t('scriptColors')}</label>
          </div>
        </div>
        {scriptColors && <ScriptLegend showFurigana={furigana} />}
      </div>
      <Comparison lesson={lesson} view={compare ? 'pair' : register} register={register} index={index}
        furigana={furigana} romaji={romaji} scriptColors={scriptColors}
        readingRange={playing ? readingRange : null}
        canPlay={voice} onReplay={start} onLookup={lookup} />
      <Button onClick={finish} disabled={saving}>{t('completeShadow')}<ArrowRight size={17} /></Button>
      {token && <DictionaryDrawer token={token} onClose={() => setToken(undefined)} />}
    </section>
  )
}
