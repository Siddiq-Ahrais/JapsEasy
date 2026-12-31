import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../../lib/api'
import { useSession } from '../../state/useSession'
import { Check, Plus, Volume2 } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { lookupById, lookupBySurface, useDictionary } from '../../lib/dictionary'
import { speakJapanese, stopSpeaking, useJapaneseVoice } from '../../lib/tts'
import type { DictEntry } from '../../types/dictionary'
import type { TokenSegment } from '../../types/curriculum'
import { Drawer } from '../ui/Drawer'
import { JlptSeal } from '../ui/JlptSeal'
import { Button } from '../ui/Button'

export function DictionaryCredit() {
  const { t } = useI18n()
  return <footer className="border-t border-hairline bg-surface py-3 text-xs leading-5 text-secondary">
    Data: OpenJLPT · JMdict / KANJIDIC2 (EDRDG · CC BY-SA 4.0) · Tatoeba · <Link className="text-link" to="/credits">{t('creditLink')}</Link>
  </footer>
}

type Word = Pick<TokenSegment, 'surface' | 'reading' | 'romaji'>

function SaveWord({ entry, lessonId }: { entry: DictEntry, lessonId: string }) {
  const { t } = useI18n()
  const { refreshSrsStats, isLoading } = useSession()
  const [status, setStatus] = useState<'idle' | 'pending' | 'saved' | 'failed'>('idle')

  async function save() {
    setStatus('pending')
    const level = lessonId === 'dictionary' ? entry.jlpt : lessonId.slice(0, 2).toUpperCase()
    try {
      await api.saveSrsItems({
        lesson_id: lessonId, jlpt_level: level === 'N5' || level === 'N4' ? level : 'N3',
        items: [{
          surface_ja: entry.surface, reading: entry.reading, romaji: entry.romaji,
          gloss_en: entry.gloss_en, gloss_id: entry.gloss_id, register_note: entry.register_note.en,
        }],
      })
      setStatus('saved')
      void refreshSrsStats()
    } catch { setStatus('failed') }
  }

  return <>
    <Button onClick={save} disabled={isLoading || status === 'pending' || status === 'saved'}>
      {status === 'saved' ? <>{t('savedSrs')}<Check size={16} /></> : <><Plus size={16} />{t('saveSrs')}</>}
    </Button>
    {status === 'failed' && <p role="status" className="text-ochre">{t('srsFailed')}</p>}
  </>
}

export function DictionaryDetail({ word, entry, contextLessonId = 'dictionary' }: {
  word: Word, entry?: DictEntry, contextLessonId?: string
}) {
  const { lang, t } = useI18n()
  const voice = useJapaneseVoice()
  const [failed, setFailed] = useState(false)
  useEffect(() => stopSpeaking, [])
  return (
    <div className="space-y-4 text-sm leading-6 [overflow-wrap:anywhere]">
      <div className="flex items-center gap-3">
        <h3 className="jp-text text-2xl font-bold" lang="ja">{word.surface}</h3>
        {entry?.jlpt && <JlptSeal level={entry.jlpt} />}
        <button disabled={!voice} aria-label={t('playWord')} className="ml-auto rounded-full bg-indigo-soft p-3 text-indigo disabled:opacity-50"
          onClick={() => speakJapanese(word.reading, { onError: () => setFailed(true), onStart: () => setFailed(false) })}>
          <Volume2 size={18} />
        </button>
      </div>
      <p className="text-secondary"><span lang="ja">{word.reading}</span> · {word.romaji}{entry && ' · ' + entry.pos.join(', ')}</p>
      {(!voice || failed) && <p role="status" className="text-xs text-secondary">{t('ttsMissing')}</p>}
      {entry ? <>
        <div className="space-y-1">
          <p lang="en"><b className="mr-2">EN</b>{entry.gloss_en}</p>
          {entry.gloss_id
            ? <p lang="id"><b className="mr-2">ID</b>{entry.gloss_id}</p>
            : <p className="text-xs text-secondary">{t('idMeaningPending')}</p>}
        </div>
        {entry.kanji_breakdown.length > 0 && <section>
          <h4 className="eyebrow mb-2">Kanji</h4>
          {entry.kanji_breakdown.map(kanji => (
            <div key={kanji.char} className="flex items-center gap-4 border-t border-hairline py-2">
              <span lang="ja" className="jp-text text-2xl">{kanji.char}</span>
              <div>{kanji[`meaning_${lang}`] || kanji.meaning_en}
                <p className="text-xs leading-5 text-secondary tabular-nums">
                  <span lang="ja">{[...kanji.readings_on, ...kanji.readings_kun].join(' · ')}</span> · {kanji.strokes} {t('strokes')}
                </p>
              </div>
            </div>
          ))}
        </section>}
        <aside className="border-l-2 border-ochre pl-3">
          <strong>{t('usage')}</strong> · {entry.register_note[lang]}
        </aside>
        {entry.example.ja && <section>
          <h4 className="eyebrow">{t('example')}</h4>
          <p className="jp-text my-1 text-lg" lang="ja">{entry.example.ja}</p>
          {entry.example.en && <p lang="en">{entry.example.en}</p>}
          {entry.example.id && <p lang="id">{entry.example.id}</p>}
          {entry.example.tatoeba_id && (
            <p className="mt-1 text-xs text-secondary tabular-nums">
              Tatoeba #{entry.example.tatoeba_id} · CC BY 2.0 FR
            </p>
          )}
        </section>}
        <SaveWord key={entry.id} entry={entry} lessonId={contextLessonId} />
      </> : <p>{t('noEntry')}</p>}
      <div className="sticky bottom-0"><DictionaryCredit /></div>
    </div>
  )
}

type Props = { token: TokenSegment, onClose: () => void }

export function DictionaryDrawer({ token, onClose }: Props) {
  const { t } = useI18n()
  const { lessonId } = useParams()
  const status = useDictionary()
  const entry = (token.dictId && lookupById(token.dictId)) || lookupBySurface(token.surface) || lookupBySurface(token.reading)
  return (
    <Drawer title={t('dictionary')} open onClose={onClose}>
      {status === 'ready' ? <DictionaryDetail contextLessonId={lessonId} word={entry ?? token} entry={entry} />
        : <><p role="status">{t(status === 'failed' ? 'unavailable' : 'loading')}</p><DictionaryCredit /></>}
    </Drawer>
  )
}
