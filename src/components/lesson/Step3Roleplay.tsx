import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Mic, MicOff, RotateCcw, Send, Square, Volume2 } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { api, ApiFailure } from '../../lib/api'
import { readByok } from '../../lib/byok'
import type { ReadingRange } from '../../lib/japaneseScript'
import { readRate, readScriptColors, numericAudioRates } from '../../lib/storage'
import { isSttSupported, startJapaneseListening, type ListeningSession, type SttErrorCode } from '../../lib/stt'
import { speakJapanese, stopSpeaking, useJapaneseVoice } from '../../lib/tts'
import { useSession } from '../../state/useSession'
import type { ChatStartResponse, ParsedAssistantTurn } from '../../types/api'
import type { LessonModule, RegisterMode } from '../../types/curriculum'
import { ScriptLegend, ScriptText } from '../japanese/ScriptText'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { SegmentedControl } from '../ui/SegmentedControl'
import { QuotaBar } from './QuotaBar'

type Props = { lesson: LessonModule, onComplete: (saved: boolean) => void }
type Exchange = { user_text_ja: string, assistant: ParsedAssistantTurn }
type Selection = ParsedAssistantTurn & { user_text_ja: string, lesson_id: string, jlpt_level: string }

function readFixes(key: string): Selection[] {
  try {
    const list = JSON.parse(sessionStorage.getItem(key) ?? '[]')
    if (Array.isArray(list)) return list.filter(item =>
      typeof item?.user_text_ja === 'string' && typeof item?.fix === 'string').slice(0, 3)
  } catch { /* Storage is optional for practice. */ }
  return []
}

function plain(value: string) {
  return value.replace(/(?:^|\|)\s*(?:JA|EN|TIP|FIX|NEXT)\s*[:：]/gi, ' ')
    .replace(/[|`*#_]/g, '').trim()
}

function Assistant({
  id,
  reply,
  autoEnglish,
  scriptColors,
  isSpeaking,
  readingRange,
  onPlay,
  onStop,
  selection,
}: {
  id: string
  reply: ParsedAssistantTurn
  autoEnglish: boolean
  scriptColors: boolean
  isSpeaking: boolean
  readingRange: ReadingRange | null
  onPlay: (id: string, text: string, onError: () => void) => void
  onStop: () => void
  selection?: { count: number, selected: boolean, toggle: () => void }
}) {
  const { t } = useI18n()
  const [english, setEnglish] = useState(autoEnglish)
  const [failed, setFailed] = useState(false)
  const voice = useJapaneseVoice()
  const ja = plain(reply.ja)
  return (
    <Card className="space-y-3 p-4 sm:p-5">
      <ScriptText
        text={ja}
        scriptColors={scriptColors}
        readingRange={isSpeaking ? readingRange : null}
        className="select-text text-xl"
      />
      <div className="flex flex-wrap gap-4">
        <button
          disabled={!voice}
          className="flex items-center gap-2 text-sm font-semibold text-indigo disabled:opacity-50"
          onClick={() => {
            if (isSpeaking) {
              onStop()
            } else {
              setFailed(false)
              onPlay(id, ja, () => setFailed(true))
            }
          }}
        >
          {isSpeaking ? <><Square size={15} />{t('stop')}</> : <><Volume2 size={17} />{t('replay')}</>}
        </button>
        <button aria-expanded={english} className="text-link" onClick={() => setEnglish(!english)}>
          {t(english ? 'hideEnglish' : 'showEnglish')}
        </button>
      </div>
      {failed && <p role="status">{t('ttsMissing')}</p>}
      {english && <p className="text-sm text-secondary" lang="en">{plain(reply.en)}</p>}
      {selection && (reply.fix.toLowerCase() === 'ok'
        ? <p className="flex items-center gap-2 text-sm font-semibold text-sage"><Check size={16} />{t('natural')}</p>
        : <div className="space-y-2 border-l-2 border-vermilion pl-3 text-sm">
          <p lang="en">{plain(reply.fix)}</p>
          <button aria-pressed={selection.selected} disabled={!selection.selected && selection.count >= 3}
            onClick={selection.toggle} className="text-link tabular-nums disabled:opacity-50">
            {selection.selected ? '✓' : '+'} {t('selectFix')} ({selection.count}/3)
          </button>
        </div>)}
      {reply.tip && <p className="text-sm leading-6 text-secondary" lang="en">{plain(reply.tip)}</p>}
    </Card>
  )
}

function Conversation({ lesson, onComplete, register, reset }: Props & {
  register: RegisterMode, reset: (mode: RegisterMode) => void
}) {
  const { t, lang } = useI18n()
  const { recordStepProgress, applyChatQuota, isApiOffline, user } = useSession()
  const { roleplay, jlpt_level, id } = lesson
  const tree = roleplay.fallbackTree
  const key = 'japseasy_roleplay_fixes_' + id
  const [selected, setSelected] = useState(() => readFixes(key))
  const [storageError, setStorageError] = useState(false)
  const [session, setSession] = useState<ChatStartResponse>()
  const [guided, setGuided] = useState(isApiOffline || !navigator.onLine || !user)
  const [busy, setBusy] = useState(!guided)
  const [keyRejected, setKeyRejected] = useState(false)
  const [turns, setTurns] = useState<Exchange[]>([])
  const [nodeId, setNodeId] = useState<string | null>(tree.startNodeId)
  const [complete, setComplete] = useState(false)
  const [draft, setDraft] = useState('')
  const [rate, setRate] = useState(() => readRate())
  const [scriptColors, setScriptColors] = useState(readScriptColors)
  const [speakingId, setSpeakingId] = useState<string | null>(null)
  const [readingRange, setReadingRange] = useState<ReadingRange | null>(null)
  const [listening, setListening] = useState(false)
  const [micInterim, setMicInterim] = useState('')
  const [micError, setMicError] = useState<SttErrorCode | null>(null)
  const mounted = useRef(false)
  const latest = useRef<HTMLDivElement>(null)
  const start = useRef<Promise<ChatStartResponse> | null>(null)
  const micSession = useRef<ListeningSession | null>(null)
  const micSupported = isSttSupported()
  const node = nodeId ? tree.nodes[nodeId] : undefined
  const opening = session?.opening_turn ?? roleplay.openingTurn[register]
  const last = turns.at(-1)?.assistant ?? opening
  const max = session?.max_turns ?? roleplay.maxTurns
  const partner = lesson.speakers.find(s => s.id === (['n5-04', 'n5-06', 'n4-02', 'n4-05', 'n3-02', 'n3-05'].includes(id) ? 'A' : 'B'))!

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      stopSpeaking()
      micSession.current?.abort()
      micSession.current = null
    }
  }, [])

  useEffect(() => {
    if (guided) return
    let live = true
    start.current ??= api.chatStart({ lesson_id: id, jlpt_level, register })
    start.current.then(data => {
      if (live) { setSession(data); setBusy(false) }
    }, () => {
      if (live) { setGuided(true); setBusy(false) }
    })
    return () => { live = false }
  }, [id, jlpt_level, register, guided])

  useEffect(() => {
    if (turns.length) latest.current?.scrollIntoView({ block: 'start' })
  }, [turns.length])

  function stopMic() {
    micSession.current?.abort()
    micSession.current = null
    setListening(false)
    setMicInterim('')
  }

  function stopSpeech() {
    stopSpeaking()
    setSpeakingId(null)
    setReadingRange(null)
  }

  function playReply(messageId: string, text: string, onFailed: () => void) {
    stopMic()
    setSpeakingId(messageId)
    setReadingRange(null)
    speakJapanese(text, {
      rate,
      pitch: partner.ttsHint.pitch,
      onProgress: range => {
        if (mounted.current) setReadingRange(range)
      },
      onEnd: () => {
        if (!mounted.current) return
        setSpeakingId(null)
        setReadingRange(null)
      },
      onError: () => {
        if (!mounted.current) return
        setSpeakingId(null)
        setReadingRange(null)
        onFailed()
      },
    })
  }

  function toggleFix({ assistant, user_text_ja }: Exchange, active: boolean) {
    const list = active
      ? selected.filter(item => item.fix !== assistant.fix || item.user_text_ja !== user_text_ja)
      : [...selected, { lesson_id: id, jlpt_level, user_text_ja, ja: assistant.ja, en: assistant.en,
        fix: assistant.fix, tip: assistant.tip, next: assistant.next }].slice(0, 3)
    try {
      sessionStorage.setItem(key, JSON.stringify(list))
      setSelected(list)
      setStorageError(false)
    } catch { setStorageError(true) }
  }

  function toggleMic() {
    if (listening) {
      micSession.current?.stop()
      return
    }
    if (!micSupported) {
      setMicError('unsupported')
      return
    }
    stopSpeech()
    setMicError(null)
    setMicInterim('')
    micSession.current = startJapaneseListening({
      onStart: () => {
        if (!mounted.current) return
        setListening(true)
        setMicError(null)
      },
      onInterim: text => {
        if (mounted.current) setMicInterim(text)
      },
      onResult: text => {
        if (!mounted.current) return
        setMicInterim('')
        setDraft(prev => (prev.trim() ? `${prev.trim()} ${text}` : text).slice(0, 320))
      },
      onError: code => {
        if (mounted.current) setMicError(code)
      },
      onEnd: () => {
        micSession.current = null
        if (!mounted.current) return
        setListening(false)
        setMicInterim('')
      },
    })
  }

  async function send(value: string) {
    const text = value.trim()
    if (busy || complete || !text || text.length > 320) return
    const byok = readByok()
    if (byok && text.includes(byok.apiKey)) { setKeyRejected(true); return }
    stopSpeech()
    stopMic()
    setBusy(true)
    setKeyRejected(false)
    // A live conversation can outlast the guided tree. If connectivity drops
    // after that point, offer the final exchange instead of losing the reply.
    const current = node ?? Object.values(tree.nodes).at(-1)
    const exact = current?.options.find(option => option.userPrompt_ja === text)
    const choice = exact ?? current?.options[0]
    let assistant: ParsedAssistantTurn | undefined
    let finished = false
    let fallback = true
    if (session && navigator.onLine && !isApiOffline) {
      try {
        const result = await api.chatTurn({ session_id: session.session_id, user_text_ja: text })
        if (!mounted.current) return
        applyChatQuota(result.quota)
        fallback = result.routing.tier_used === 5
        assistant = result.assistant
        finished = result.session_complete
      } catch (error) {
        if (!mounted.current) return
        if (error instanceof ApiFailure && error.code === 'BYOK_AUTH_FAILED') {
          setKeyRejected(true)
          setBusy(false)
          return
        }
        setSession(undefined)
      }
    } else setSession(undefined)

    if (fallback && choice) {
      // A chip follows its authored branch, including clarification loops and shortcuts.
      // Free text keeps server feedback, or receives a small local register check.
      if (exact) assistant = exact.assistantReply
      else if (!assistant) {
        let fix = 'ok'
        if (!/[ぁ-ヿ一-龯]/.test(text)) fix = 'Try a Japanese word in kana or kanji.'
        else if (register === 'teineigo' && /(だよ|だね|じゃん|ううん)[。！？!?]*$/.test(text)) fix = 'Try a polite ending such as です or ます.'
        else if (register === 'futsuukei' && /でございます|かしこまりました/.test(text)) fix = 'Try a simpler, casual ending with friends.'
        assistant = { ...choice.assistantReply, fix }
      }
      finished = choice.nextNodeId === null
    }
    if (!assistant) {
      setComplete(true)
    } else {
      setTurns(prev => [...prev, { user_text_ja: text, assistant }])
      setNodeId(choice?.nextNodeId ?? null)
      setComplete(finished || turns.length + 1 >= max)
    }
    setDraft('')
    setGuided(fallback)
    setBusy(false)
  }

  async function finish() {
    stopSpeech()
    stopMic()
    setBusy(true)
    const natural = turns.filter(row => row.assistant.fix.toLowerCase() === 'ok').length
    const score = Math.round(100 * natural / turns.length)
    const saved = await recordStepProgress({ lesson_id: id, jlpt_level, roleplay_done: true, score }).then(() => true, () => false)
    if (mounted.current) onComplete(saved)
  }

  return (
    <section className="space-y-5 [overflow-wrap:anywhere]">
      <Card className="space-y-4 px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
          <h2>{partner.name_romaji} · {partner[`role_${lang}`]}</h2>
          <span className="text-sm tabular-nums">{t('turn')} {turns.length} / {max}</span>
        </div>
        <p className="leading-7"><strong>{t('roleGoal')}</strong> · {roleplay[`mission_${lang}`]}</p>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-secondary">
          {roleplay[`checklist_${lang}`].map(goal => <li key={goal}>{goal}</li>)}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {roleplay.allowRegisterToggle && turns.length === 0 && !busy
            ? <SegmentedControl<RegisterMode> label={t('usage')} value={register} onChange={reset}
              options={[{ value: 'teineigo', label: 'Teineigo' }, { value: 'futsuukei', label: 'Futsuukei' }]} />
            : <span className="font-semibold">{t(register === 'teineigo' ? 'polite' : 'casual')}</span>}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <label className="inline-flex items-center gap-1.5 font-semibold">
              <input type="checkbox" checked={scriptColors} onChange={e => setScriptColors(e.target.checked)} />
              {t('scriptColors')}
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-secondary">
              {t('speed')}
              <select
                value={rate}
                className="rounded-lg border border-hairline bg-surface px-2 py-1.5 text-sm text-ink tabular-nums"
                onChange={event => { stopSpeech(); setRate(Number(event.target.value)) }}
              >
                {numericAudioRates.map(n => <option key={n} value={n}>{n === 1 ? '1.0' : n}x</option>)}
              </select>
            </label>
            {turns.length > 0 && <button disabled={busy} className="text-link" onClick={() => reset(register)}>
              <RotateCcw size={15} />{t('restartChat')}
            </button>}
          </div>
        </div>
        <div className="border-t border-hairline pt-2"><QuotaBar /></div>
      </Card>
      {scriptColors && <ScriptLegend showFurigana={false} showParticle={false} />}
      <Assistant
        id="opening"
        reply={opening}
        autoEnglish={jlpt_level === 'N5'}
        scriptColors={scriptColors}
        isSpeaking={speakingId === 'opening'}
        readingRange={readingRange}
        onPlay={playReply}
        onStop={stopSpeech}
      />
      {turns.map((exchange, i) => {
        const active = selected.some(item => item.user_text_ja === exchange.user_text_ja && item.fix === exchange.assistant.fix)
        const msgId = 'turn-' + i
        return (
          <div key={i} className="scroll-mt-8 space-y-3" ref={i === turns.length - 1 ? latest : null}>
            <p className="jp-text ml-auto w-fit max-w-[90%] rounded-lg bg-indigo-soft px-4 py-2 text-lg text-indigo" lang="ja">{exchange.user_text_ja}</p>
            <Assistant
              id={msgId}
              reply={exchange.assistant}
              autoEnglish={jlpt_level === 'N5'}
              scriptColors={scriptColors}
              isSpeaking={speakingId === msgId}
              readingRange={readingRange}
              onPlay={playReply}
              onStop={stopSpeech}
              selection={{ count: selected.length, selected: active, toggle: () => toggleFix(exchange, active) }}
            />
          </div>
        )
      })}
      {storageError && <p role="alert">{t('fixLost')}</p>}
      {guided && <p role="status" className="border-l-2 border-ochre bg-ochre-soft p-3 text-sm">{t('fallback')}</p>}
      {keyRejected && <p role="alert" className="text-vermilion">{t('keyRejected')}</p>}
      {complete ? <p className="font-semibold">{t('endChat')}</p> : <>
        {node && <details open={guided || jlpt_level !== 'N3'} className="space-y-3">
          <summary className="cursor-pointer text-sm font-semibold text-indigo">{t('starters')}</summary>
          <p className="text-sm text-secondary">{node[`promptCue_${lang}`]}</p>
          {node.options.map(option => (
            <button key={option.id} disabled={busy} onClick={() => void send(option.userPrompt_ja)}
              className="block w-full rounded-lg border border-hairline bg-surface px-4 py-2 text-left hover:border-indigo disabled:opacity-50">
              <ScriptText as="span" text={option.userPrompt_ja} scriptColors={scriptColors} className="block text-lg" />
              <span className="text-sm text-secondary">{option[`userPrompt_${lang}`]}</span>
            </button>
          ))}
        </details>}
        <form className="space-y-2" onSubmit={e => { e.preventDefault(); void send(draft) }}>
          {last.next !== 'COMPLETE' && <p className="text-sm text-secondary"><b>{t('hint')}</b> · <span lang="en">{plain(last.next)}</span></p>}
          <textarea className="jp-text w-full resize-y rounded-lg border border-hairline bg-surface p-3 text-lg"
            aria-label={t('replyJa')} placeholder={t('replyJa')} lang="ja" maxLength={320} rows={2}
            value={draft} onChange={e => setDraft(e.target.value)} disabled={busy} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-secondary tabular-nums">{draft.length} / 320</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed={listening}
                disabled={busy}
                onClick={toggleMic}
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold transition-colors disabled:opacity-50 ${
                  listening
                    ? 'border-vermilion bg-vermilion text-surface motion-safe:animate-pulse'
                    : 'border-hairline bg-surface text-ink hover:border-indigo hover:text-indigo'
                }`}
              >
                {listening ? <MicOff size={15} /> : <Mic size={15} />}
                {t(listening ? 'micStop' : 'micSpeak')}
              </button>
              <Button type="submit" disabled={busy || !draft.trim()}>{busy ? t('busyChat') : t('sendReply')}<Send size={15} /></Button>
            </div>
          </div>
          {(listening || micInterim || micError) && (
            <div role="status" className="rounded-lg border border-hairline bg-subtle px-3 py-2 text-xs">
              {listening && <p className="font-semibold text-vermilion">{t('micListening')}</p>}
              {micInterim && <p className="jp-text mt-1 text-sm text-ink" lang="ja">{micInterim}</p>}
              {micError && (
                <p className="text-vermilion">
                  {t(
                    micError === 'unsupported' ? 'micUnsupported'
                      : micError === 'not-allowed' ? 'micDenied'
                        : micError === 'no-speech' ? 'micNoSpeech'
                          : micError === 'audio-capture' ? 'micAudioError'
                            : micError === 'network' ? 'micNetworkError'
                              : 'micError',
                  )}
                </p>
              )}
            </div>
          )}
          {!listening && !micError && micSupported && (
            <p className="text-xs text-secondary">{t('micDictateHint')}</p>
          )}
        </form>
      </>}
      <p className="text-xs leading-5 text-secondary">{t('aiNotice')}</p>
      <Button disabled={busy || !turns.length} onClick={finish}>{t('finishRoleplay')}<ArrowRight size={17} /></Button>
    </section>
  )
}

export function Step3Roleplay({ lesson, onComplete }: Props) {
  const { isLoading } = useSession()
  const { t } = useI18n()
  const [register, setRegister] = useState(lesson.roleplay.recommendedRegister)
  const [version, setVersion] = useState(0)
  if (isLoading) return <p role="status">{t('loading')}</p>
  return <Conversation key={version} lesson={lesson} register={register} onComplete={onComplete}
    reset={mode => { setRegister(mode); setVersion(v => v + 1) }} />
}
