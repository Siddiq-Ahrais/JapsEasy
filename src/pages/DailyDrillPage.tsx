import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Eye, EyeOff, Plus, RotateCcw, Volume2 } from 'lucide-react'
import { EVERYDAY_OBJECTS_50, type DailyDrillWord } from '../data/dailyObjects'
import { useI18n } from '../i18n/useI18n'
import { api } from '../lib/api'
import { searchDictionary, useAdvancedDictionaryStatus, useDictionary } from '../lib/dictionary'
import { evaluateJapaneseSpeech, normalizeJapaneseForSpeech, type SpeechMatchResult } from '../lib/stt'
import { cancelSpeechInput, useSpeechInput } from '../lib/useSpeechInput'
import { MicButton, MicFeedback } from '../components/ui/SpeechInput'
import { speakJapanese, stopSpeaking, useJapaneseVoice } from '../lib/tts'
import { useSession } from '../state/useSession'
import type { JlptLevel } from '../types/curriculum'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { SegmentedControl } from '../components/ui/SegmentedControl'

type TrackChoice = 'objects' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
type StudyDay = 'day1' | 'day2'

const PROGRESS_KEY = 'japseasy_lpk_progress_v1'
const PACK_SIZE = 50

interface LpkProgressStore {
  words: Record<string, boolean>
  sentences: Record<string, boolean>
}

function readProgress(): LpkProgressStore {
  try {
    const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}')
    return {
      words: raw && typeof raw.words === 'object' && raw.words ? raw.words : {},
      sentences: raw && typeof raw.sentences === 'object' && raw.sentences ? raw.sentences : {},
    }
  } catch {
    return { words: {}, sentences: {} }
  }
}

function saveProgress(store: LpkProgressStore) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(store))
  } catch { /* Ignore storage quota errors. */ }
}

function toDrillWord(entry: ReturnType<typeof searchDictionary>[number]): DailyDrillWord {
  const hasExample = Boolean(entry.example.ja)
  return {
    id: entry.id,
    surface: entry.surface,
    reading: entry.reading,
    romaji: entry.romaji,
    meaning_id: entry.gloss_id || entry.gloss_en,
    meaning_en: entry.gloss_en,
    example_ja: hasExample ? entry.example.ja : `これは${entry.surface}です。`,
    example_reading: hasExample ? (entry.example.reading || entry.example.ja) : `これは${entry.reading}です。`,
    example_romaji: hasExample ? entry.example.romaji : `Kore wa ${entry.romaji} desu.`,
    example_id: hasExample ? entry.example.id : `Contoh pola N5: Ini adalah "${entry.gloss_id || entry.gloss_en}".`,
    example_en: hasExample ? entry.example.en : `N5 starter frame: This is "${entry.gloss_en}".`,
    tatoeba_id: entry.example.tatoeba_id,
  }
}

function SentencePracticeCard({
  word,
  done,
  first,
  onToggleDone,
}: {
  word: DailyDrillWord
  done: boolean
  first: boolean
  onToggleDone: () => void
}) {
  const { t, lang } = useI18n()
  const voice = useJapaneseVoice()
  const [draft, setDraft] = useState('')
  const [checked, setChecked] = useState<'idle' | 'ok' | 'missing'>('idle')
  const [speechResult, setSpeechResult] = useState<SpeechMatchResult | null>(null)
  const mic = useSpeechInput({
    beforeStart: () => {
      stopSpeaking()
      setSpeechResult(null)
      setChecked('idle')
    },
    onResult: (text, alternatives) => {
      setDraft(text)
      const match = evaluateJapaneseSpeech(alternatives, word.example_ja, word.example_reading)
      setSpeechResult(match)
      if (match.rating === 'great' && !done) onToggleDone()
    },
  })

  function checkSentence() {
    const normInput = normalizeJapaneseForSpeech(draft)
    const normSurface = normalizeJapaneseForSpeech(word.surface)
    const normReading = normalizeJapaneseForSpeech(word.reading)
    const containsTarget = Boolean(
      normInput && ((normSurface && normInput.includes(normSurface)) || (normReading && normInput.includes(normReading))),
    )
    setChecked(containsTarget ? 'ok' : 'missing')
    if (containsTarget && !done) onToggleDone()
  }

  return (
    <Card className="space-y-3 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="jp-text text-xl font-bold" lang="ja">{word.surface}</span>
            <span className="text-xs text-secondary" lang="ja">{word.reading}</span>
            <span className="text-xs text-secondary">· {word.romaji}</span>
          </div>
          <p className="text-sm font-medium text-secondary">
            {lang === 'id' ? `${word.meaning_id} (${word.meaning_en})` : `${word.meaning_en} (${word.meaning_id})`}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={done}
          onClick={() => { mic.cancel(); onToggleDone() }}
          className={`inline-flex min-h-9 items-center gap-1 rounded-full border px-3 text-xs font-bold ${
            done
              ? 'border-sage bg-sage-soft text-sage'
              : 'border-hairline text-secondary hover:border-indigo hover:text-indigo'
          }`}
        >
          <Check size={14} />{t(done ? 'lpkDone' : 'lpkMarkDone')}
        </button>
      </div>

      <div className="rounded-lg border border-hairline bg-subtle p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-0.5">
            <p className="jp-text text-lg font-medium" lang="ja">{word.example_ja}</p>
            {word.example_romaji && <p className="text-xs text-secondary">{word.example_romaji}</p>}
            {word.example_id && <p className="text-sm text-ink" lang="id">{word.example_id}</p>}
            {word.example_en && <p className="text-xs text-secondary" lang="en">{word.example_en}</p>}
            {word.tatoeba_id && (
              <p className="text-[11px] text-secondary tabular-nums">Tatoeba #{word.tatoeba_id} · CC BY 2.0 FR</p>
            )}
          </div>
          <button
            type="button"
            disabled={!voice}
            aria-label={t('playWord')}
            onClick={() => { cancelSpeechInput(); speakJapanese(word.example_ja) }}
            className="shrink-0 rounded-full bg-indigo-soft p-2.5 text-indigo disabled:opacity-50"
          >
            <Volume2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={draft}
            onChange={e => { mic.cancel(); setDraft(e.target.value); setChecked('idle'); setSpeechResult(null) }}
            placeholder={t('lpkSentencePlaceholder', { word: word.surface })}
            aria-label={t('lpkSentencePlaceholder', { word: word.surface })}
            className="jp-text min-w-[180px] flex-1 rounded-lg border border-hairline bg-canvas px-3 py-2 text-base"
            lang="ja"
          />
          <MicButton mic={mic} label="micSpeak" />
          <Button disabled={!draft.trim()} onClick={() => { mic.cancel(); checkSentence() }}>{t('lpkCheckSentence')}</Button>
        </div>
        {/* A device-wide or account-wide notice belongs on the first card only. */}
        {(first || !mic.blocked || mic.phase !== 'idle' || mic.fallback) && <MicFeedback mic={mic} />}
        {checked === 'ok' && (
          <p role="status" className="text-xs font-semibold text-sage">
            {t('lpkSentenceGood', { word: word.surface })}
          </p>
        )}
        {checked === 'missing' && (
          <p role="status" className="text-xs text-ochre">
            {t('lpkSentenceMissing', { word: word.surface })}
          </p>
        )}
        {speechResult && (
          <p role="status" className="text-xs text-secondary tabular-nums">
            {t('micHeard')}: <span className="jp-text text-ink" lang="ja">{speechResult.bestTranscript}</span> · {speechResult.score}%
          </p>
        )}
      </div>
    </Card>
  )
}

export function DailyDrillPage() {
  const { t, lang } = useI18n()
  const [params] = useSearchParams()
  const voice = useJapaneseVoice()
  const { refreshSrsStats } = useSession()

  const initialTrack = params.get('track')?.toUpperCase()
  const [track, setTrack] = useState<TrackChoice>(() =>
    initialTrack === 'N5' || initialTrack === 'N4' || initialTrack === 'N3' || initialTrack === 'N2' || initialTrack === 'N1'
      ? initialTrack
      : 'objects',
  )
  const needAdv = track === 'N2' || track === 'N1'
  const dictStatus = useDictionary(needAdv)
  const advStatus = useAdvancedDictionaryStatus(needAdv)

  const [packIndex, setPackIndex] = useState(0)
  const [day, setDay] = useState<StudyDay>('day1')
  const [hideMeanings, setHideMeanings] = useState(false)
  const [progress, setProgress] = useState<LpkProgressStore>(readProgress)
  const [savedSrsIds, setSavedSrsIds] = useState<Record<string, boolean>>({})

  const allTrackWords = useMemo<DailyDrillWord[]>(() => {
    if (track === 'objects') return EVERYDAY_OBJECTS_50
    if (dictStatus !== 'ready') return []
    if (needAdv && advStatus !== 'ready') return []
    return searchDictionary('', track).map(toDrillWord)
  }, [track, dictStatus, needAdv, advStatus])

  const totalPacks = Math.max(1, Math.ceil(allTrackWords.length / PACK_SIZE))
  const safePackIndex = Math.min(packIndex, totalPacks - 1)
  const currentPack = useMemo(
    () => allTrackWords.slice(safePackIndex * PACK_SIZE, (safePackIndex + 1) * PACK_SIZE),
    [allTrackWords, safePackIndex],
  )

  const wordsDoneCount = currentPack.filter(w => progress.words[w.id]).length
  const sentencesDoneCount = currentPack.filter(w => progress.sentences[w.id]).length

  function toggleWord(id: string) {
    setProgress(prev => {
      const next: LpkProgressStore = {
        ...prev,
        words: { ...prev.words, [id]: !prev.words[id] },
      }
      saveProgress(next)
      return next
    })
  }

  function toggleSentence(id: string) {
    setProgress(prev => {
      const next: LpkProgressStore = {
        ...prev,
        sentences: { ...prev.sentences, [id]: !prev.sentences[id] },
      }
      saveProgress(next)
      return next
    })
  }

  function resetCurrentPack() {
    cancelSpeechInput()
    setProgress(prev => {
      const nextWords = { ...prev.words }
      const nextSentences = { ...prev.sentences }
      for (const w of currentPack) {
        if (day === 'day1') delete nextWords[w.id]
        else delete nextSentences[w.id]
      }
      const next = { words: nextWords, sentences: nextSentences }
      saveProgress(next)
      return next
    })
  }

  async function saveWordToSrs(word: DailyDrillWord) {
    const jlptLevel: JlptLevel = track === 'objects' ? 'N5' : track
    try {
      await api.saveSrsItems({
        lesson_id: 'lpk-' + track.toLowerCase(),
        jlpt_level: jlptLevel,
        items: [{
          surface_ja: word.surface,
          reading: word.reading,
          romaji: word.romaji,
          gloss_en: word.meaning_en,
          gloss_id: word.meaning_id,
          register_note: 'LPK 50-words/day pack',
        }],
      })
      setSavedSrsIds(prev => ({ ...prev, [word.id]: true }))
      void refreshSrsStats()
    } catch { /* Offline or auth issue. */ }
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="eyebrow">{t('lpkEyebrow')}</p>
        <h1 className="page-title">{t('lpkTitle')}</h1>
        <p className="max-w-2xl text-sm leading-6 text-secondary">{t('lpkSubtitle')}</p>
      </header>

      <Card className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(['objects', 'N5', 'N4', 'N3', 'N2', 'N1'] as const).map(choice => (
              <button
                key={choice}
                type="button"
                aria-pressed={track === choice}
                onClick={() => { setTrack(choice); setPackIndex(0) }}
                className="min-h-9 rounded-full border border-hairline px-3.5 text-sm font-semibold hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
              >
                {choice === 'objects' ? t('lpkTrackObjects') : `JLPT ${choice}`}
              </button>
            ))}
          </div>

          <SegmentedControl<StudyDay>
            label={t('lpkCycleLabel')}
            value={day}
            onChange={setDay}
            options={[
              { value: 'day1', label: t('lpkDay1') },
              { value: 'day2', label: t('lpkDay2') },
            ]}
          />
        </div>

        {totalPacks > 1 && (
          <div className="flex max-h-28 flex-wrap items-center gap-1.5 overflow-y-auto border-t border-hairline pt-3">
            <span className="mr-1 text-xs font-semibold text-secondary">{t('lpkPackLabel')}:</span>
            {Array.from({ length: totalPacks }, (_, idx) => {
              const start = idx * PACK_SIZE + 1
              const end = Math.min((idx + 1) * PACK_SIZE, allTrackWords.length)
              return (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={safePackIndex === idx}
                  onClick={() => setPackIndex(idx)}
                  className="rounded-md border border-hairline px-2 py-1 text-xs font-semibold tabular-nums hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
                >
                  #{idx + 1} ({start}–{end})
                </button>
              )
            })}
          </div>
        )}

        <div className="grid gap-4 border-t border-hairline pt-3 sm:grid-cols-2">
          <ProgressBar label={t('lpkDay1Progress')} value={wordsDoneCount} max={Math.max(1, currentPack.length)} />
          <ProgressBar label={t('lpkDay2Progress')} value={sentencesDoneCount} max={Math.max(1, currentPack.length)} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary">
          <p>{t(day === 'day1' ? 'lpkDay1Tip' : 'lpkDay2Tip')}</p>
          <div className="flex items-center gap-3">
            {day === 'day1' && (
              <button
                type="button"
                onClick={() => setHideMeanings(v => !v)}
                className="text-link text-xs"
              >
                {hideMeanings ? <Eye size={14} /> : <EyeOff size={14} />}
                {t(hideMeanings ? 'lpkShowMeanings' : 'lpkHideMeanings')}
              </button>
            )}
            <button type="button" onClick={resetCurrentPack} className="text-link text-xs">
              <RotateCcw size={13} />{t('lpkResetPack')}
            </button>
          </div>
        </div>
      </Card>

      {track !== 'objects' && (dictStatus !== 'ready' || (needAdv && advStatus !== 'ready')) ? (
        <p role="status">{t(dictStatus === 'failed' || advStatus === 'failed' ? 'unavailable' : 'loading')}</p>
      ) : day === 'day1' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {currentPack.map((word, idx) => {
            const done = Boolean(progress.words[word.id])
            const saved = Boolean(savedSrsIds[word.id])
            return (
              <Card
                key={word.id}
                className={`flex flex-col justify-between gap-3 p-4 transition-colors ${
                  done ? 'border-sage/50 bg-sage-soft/35' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xs font-bold text-secondary tabular-nums">
                        {safePackIndex * PACK_SIZE + idx + 1}.
                      </span>
                      <span className="jp-text text-xl font-bold" lang="ja">{word.surface}</span>
                      <span className="text-xs text-secondary" lang="ja">{word.reading}</span>
                    </div>
                    <p className="text-xs text-secondary">{word.romaji}</p>
                    {!hideMeanings ? (
                      <div className="pt-1 text-sm">
                        <p className="font-semibold text-ink" lang="id">
                          {lang === 'id' ? word.meaning_id : word.meaning_en}
                        </p>
                        <p className="text-xs text-secondary" lang={lang === 'id' ? 'en' : 'id'}>
                          {lang === 'id' ? word.meaning_en : word.meaning_id}
                        </p>
                      </div>
                    ) : (
                      <p className="pt-1 text-xs italic text-secondary">{t('lpkMeaningHidden')}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    disabled={!voice}
                    aria-label={t('playWord')}
                    onClick={() => speakJapanese(word.reading || word.surface)}
                    className="shrink-0 rounded-full bg-indigo-soft p-2.5 text-indigo disabled:opacity-50"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5">
                  <button
                    type="button"
                    disabled={saved}
                    onClick={() => void saveWordToSrs(word)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo hover:underline disabled:text-sage disabled:no-underline"
                  >
                    {saved ? <Check size={13} /> : <Plus size={13} />}
                    {t(saved ? 'savedSrs' : 'saveSrs')}
                  </button>
                  <button
                    type="button"
                    aria-pressed={done}
                    onClick={() => toggleWord(word.id)}
                    className={`inline-flex min-h-8 items-center gap-1 rounded-full border px-3 text-xs font-bold ${
                      done
                        ? 'border-sage bg-sage-soft text-sage'
                        : 'border-hairline text-secondary hover:border-indigo hover:text-indigo'
                    }`}
                  >
                    <Check size={13} />{t(done ? 'lpkMemorized' : 'lpkMarkMemorized')}
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {currentPack.map((word, index) => (
            <SentencePracticeCard
              key={word.id}
              first={index === 0}
              word={word}
              done={Boolean(progress.sentences[word.id])}
              onToggleDone={() => toggleSentence(word.id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
