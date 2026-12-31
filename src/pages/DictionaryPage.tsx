import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PenTool, Search, Volume2 } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'
import {
  searchDictionary,
  searchGrammar,
  searchKanji,
  useDictionary,
  useGrammarCatalog,
  useKanjiCatalog,
} from '../lib/dictionary'
import { speakJapanese, stopSpeaking, useJapaneseVoice } from '../lib/tts'
import type { DictEntry, DictFilter, GrammarEntry, KanjiCatalogEntry } from '../types/dictionary'
import { DictionaryCredit, DictionaryDetail, DictionaryDrawer } from '../components/japanese/DictionaryDrawer'
import { Card } from '../components/ui/Card'
import { Drawer } from '../components/ui/Drawer'
import { JlptSeal } from '../components/ui/JlptSeal'
import { SegmentedControl } from '../components/ui/SegmentedControl'

type DictTab = 'vocab' | 'kanji' | 'grammar'
type JlptFilter = 'all' | 'N5' | 'N4' | 'N3'

const vocabFilters: readonly DictFilter[] = ['all', 'lesson', 'N5', 'N4', 'N3', 'casual', 'polite']
const levelFilters: readonly JlptFilter[] = ['all', 'N5', 'N4', 'N3']
const PAGE_SIZE = 80

function renderFuriganaText(raw?: string) {
  if (!raw) return null
  const parts = raw.split(/(\{[^|{}]+\|[^|{}]+\})/g)
  return parts.map((part, idx) => {
    const match = /^\{([^|{}]+)\|([^|{}]+)\}$/.exec(part)
    if (!match) return <span key={idx}>{part}</span>
    return (
      <ruby key={idx}>
        {match[1]}
        <rt className="text-[0.62em] text-secondary">{match[2]}</rt>
      </ruby>
    )
  })
}

function KanjiDetailView({
  kanji,
  onPickWord,
}: {
  kanji: KanjiCatalogEntry
  onPickWord: (word: string) => void
}) {
  const { t } = useI18n()
  const voice = useJapaneseVoice()
  useEffect(() => stopSpeaking, [])
  const sampleReading = kanji.readings_kun[0]?.replace(/[.-]/g, '') || kanji.readings_on[0] || kanji.char

  return (
    <div className="space-y-4 text-sm leading-6 [overflow-wrap:anywhere]">
      <div className="flex items-center gap-3">
        <span className="jp-text text-5xl font-bold leading-none" lang="ja">{kanji.char}</span>
        <div className="space-y-1">
          <JlptSeal level={kanji.jlpt} />
          <p className="text-xs text-secondary tabular-nums">
            {kanji.strokes} {t('strokes')}
            {kanji.radical && ` · ${t('radical')} ${kanji.radical}`}
            {kanji.grade ? ` · ${t('grade')} ${kanji.grade}` : ''}
          </p>
        </div>
        <button
          type="button"
          disabled={!voice}
          aria-label={t('playWord')}
          className="ml-auto rounded-full bg-indigo-soft p-3 text-indigo disabled:opacity-50"
          onClick={() => speakJapanese(sampleReading)}
        >
          <Volume2 size={18} />
        </button>
      </div>
      <div className="space-y-1">
        <p lang="en"><b className="mr-2">EN</b>{kanji.meaning_en}</p>
        {kanji.meaning_id && <p lang="id"><b className="mr-2">ID</b>{kanji.meaning_id}</p>}
      </div>
      <dl className="grid gap-3 border-t border-hairline pt-3 sm:grid-cols-2">
        <div>
          <dt className="eyebrow">{t('onyomi')}</dt>
          <dd className="jp-text mt-1 text-base" lang="ja">
            {kanji.readings_on.length ? kanji.readings_on.join(' · ') : '—'}
          </dd>
        </div>
        <div>
          <dt className="eyebrow">{t('kunyomi')}</dt>
          <dd className="jp-text mt-1 text-base" lang="ja">
            {kanji.readings_kun.length ? kanji.readings_kun.join(' · ') : '—'}
          </dd>
        </div>
      </dl>
      {kanji.words.length > 0 && (
        <section className="space-y-2 border-t border-hairline pt-3">
          <h4 className="eyebrow">{t('sampleWords')}</h4>
          <div className="flex flex-wrap gap-2">
            {kanji.words.map(word => (
              <button
                key={word}
                type="button"
                onClick={() => onPickWord(word)}
                className="jp-text rounded-lg border border-hairline bg-subtle px-3 py-1.5 text-base font-medium hover:border-indigo hover:text-indigo"
                lang="ja"
              >
                {word}
              </button>
            ))}
          </div>
        </section>
      )}
      <div className="pt-1">
        <Link className="text-link text-sm" to={'/writing?char=' + encodeURIComponent(kanji.char)}>
          <PenTool size={15} />{t('writePracticeLink')}
        </Link>
      </div>
      <DictionaryCredit />
    </div>
  )
}

function GrammarDetailView({ grammar }: { grammar: GrammarEntry }) {
  const { t } = useI18n()
  const voice = useJapaneseVoice()
  useEffect(() => stopSpeaking, [])

  return (
    <div className="space-y-4 text-sm leading-6 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="jp-text text-2xl font-bold" lang="ja">{grammar.pattern}</h3>
        <JlptSeal level={grammar.jlpt} />
      </div>
      <p className="text-xs font-semibold text-secondary">{grammar.romaji}</p>
      <div className="space-y-1">
        <p lang="en"><b className="mr-2">EN</b>{grammar.meaning_en}</p>
        {grammar.meaning_id && <p lang="id"><b className="mr-2">ID</b>{grammar.meaning_id}</p>}
      </div>
      {grammar.formation && (
        <section className="rounded-lg border border-hairline bg-subtle p-3">
          <h4 className="eyebrow mb-1">{t('formation')}</h4>
          <p className="jp-text font-medium" lang="ja">{grammar.formation}</p>
        </section>
      )}
      {grammar.examples.length > 0 && (
        <section className="space-y-3 border-t border-hairline pt-3">
          <h4 className="eyebrow">{t('examples')}</h4>
          <ul className="space-y-3">
            {grammar.examples.map((ex, i) => (
              <li key={i} className="space-y-1 rounded-lg border border-hairline p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="jp-text text-lg leading-relaxed" lang="ja">
                    {ex.furigana ? renderFuriganaText(ex.furigana) : ex.ja}
                  </p>
                  <button
                    type="button"
                    disabled={!voice}
                    aria-label={t('playWord')}
                    onClick={() => speakJapanese(ex.ja)}
                    className="shrink-0 rounded-full bg-indigo-soft p-2 text-indigo disabled:opacity-50"
                  >
                    <Volume2 size={15} />
                  </button>
                </div>
                <p className="text-sm text-secondary" lang="en">{ex.en}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {grammar.notes_en && (
        <aside className="border-l-2 border-ochre pl-3 text-secondary">
          <strong className="text-ink">{t('notes')}</strong> · <span lang="en">{grammar.notes_en}</span>
        </aside>
      )}
      {grammar.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {grammar.tags.map(tag => (
            <span key={tag} className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-secondary">
              {tag}
            </span>
          ))}
        </div>
      )}
      <DictionaryCredit />
    </div>
  )
}

export function DictionaryPage() {
  const { t, lang } = useI18n()
  const [tab, setTab] = useState<DictTab>('vocab')
  const vocabStatus = useDictionary()
  const kanjiStatus = useKanjiCatalog(tab === 'kanji')
  const grammarStatus = useGrammarCatalog(tab === 'grammar')

  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const [vocabFilter, setVocabFilter] = useState<DictFilter>('all')
  const [levelFilter, setLevelFilter] = useState<JlptFilter>('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const [selectedVocab, setSelectedVocab] = useState<DictEntry>()
  const [selectedKanji, setSelectedKanji] = useState<KanjiCatalogEntry>()
  const [selectedGrammar, setSelectedGrammar] = useState<GrammarEntry>()
  const [openMobile, setOpenMobile] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(input)
      setVisibleCount(PAGE_SIZE)
    }, 80)
    return () => clearTimeout(timer)
  }, [input])

  function switchTab(next: DictTab) {
    setTab(next)
    setOpenMobile(false)
    setVisibleCount(PAGE_SIZE)
  }

  function jumpToVocabWord(word: string) {
    setTab('vocab')
    setVocabFilter('all')
    setInput(word)
    setQuery(word)
    setVisibleCount(PAGE_SIZE)
    setOpenMobile(false)
  }

  const vocabRows = tab === 'vocab' ? searchDictionary(query, vocabFilter) : []
  const kanjiRows = tab === 'kanji' ? searchKanji(query, levelFilter) : []
  const grammarRows = tab === 'grammar' ? searchGrammar(query, levelFilter) : []

  const totalMatches = tab === 'vocab' ? vocabRows.length : tab === 'kanji' ? kanjiRows.length : grammarRows.length
  const status = tab === 'vocab' ? vocabStatus : tab === 'kanji' ? kanjiStatus : grammarStatus

  const activeVocab = vocabRows.find(row => row === selectedVocab) ?? vocabRows[0]
  const activeKanji = kanjiRows.find(row => row === selectedKanji) ?? kanjiRows[0]
  const activeGrammar = grammarRows.find(row => row === selectedGrammar) ?? grammarRows[0]

  const shownVocab = vocabRows.slice(0, visibleCount)
  const shownKanji = kanjiRows.slice(0, visibleCount)
  const shownGrammar = grammarRows.slice(0, visibleCount)

  const placeholderKey = tab === 'vocab' ? 'searchWords' : tab === 'kanji' ? 'searchKanji' : 'searchGrammar'

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">{t('dictionary')}</h1>
        <SegmentedControl<DictTab>
          label={t('dictionary')}
          value={tab}
          onChange={switchTab}
          options={[
            { value: 'vocab', label: t('dictTabVocab') },
            { value: 'kanji', label: t('dictTabKanji') },
            { value: 'grammar', label: t('dictTabGrammar') },
          ]}
        />
      </div>

      <label className="flex items-center gap-3 rounded-lg border border-hairline bg-surface px-4 text-secondary focus-within:border-indigo">
        <Search size={18} />
        <input
          type="search"
          className="min-w-0 flex-1 py-3 text-sm text-ink focus-visible:outline-none"
          placeholder={t(placeholderKey)}
          aria-label={t(placeholderKey)}
          value={input}
          onChange={e => setInput(e.target.value)}
        />
      </label>

      <div className="flex flex-wrap items-center gap-2">
        {tab === 'vocab'
          ? vocabFilters.map(key => (
            <button
              key={key}
              type="button"
              aria-pressed={vocabFilter === key}
              onClick={() => { setVocabFilter(key); setVisibleCount(PAGE_SIZE) }}
              className="min-h-9 rounded-full border border-hairline px-3 text-sm font-semibold hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
            >
              {key === 'casual' ? t('animeFilter')
                : key === 'polite' ? t('politeFilter')
                  : key === 'lesson' ? t('dictDialogFilter')
                    : key === 'all' ? t('all') : key}
            </button>
          ))
          : levelFilters.map(key => (
            <button
              key={key}
              type="button"
              aria-pressed={levelFilter === key}
              onClick={() => { setLevelFilter(key); setVisibleCount(PAGE_SIZE) }}
              className="min-h-9 rounded-full border border-hairline px-3 text-sm font-semibold hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
            >
              {key === 'all' ? t('all') : key}
            </button>
          ))}
        <span role="status" className="ml-auto text-sm font-semibold text-secondary tabular-nums">
          {t('matches')} · {totalMatches}
        </span>
      </div>

      {status !== 'ready' || totalMatches === 0 ? (
        <p>{t(status === 'failed' ? 'unavailable' : status === 'loading' ? 'loading' : 'noMatch')}</p>
      ) : tab === 'vocab' && activeVocab ? (
        <div className="grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
          <Card className="min-w-0 divide-y divide-hairline lg:max-h-[65dvh] lg:overflow-y-auto">
            {shownVocab.map(entry => (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  setSelectedVocab(entry)
                  setOpenMobile(!window.matchMedia('(min-width: 1024px)').matches)
                }}
                aria-current={activeVocab === entry || undefined}
                className="block w-full border-l-2 border-transparent px-4 py-3 text-left hover:bg-subtle focus-visible:-outline-offset-2 lg:aria-current:border-indigo lg:aria-current:bg-indigo-soft"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <span className="jp-text text-lg font-medium" lang="ja">{entry.surface}</span>
                    <span className="ml-2 text-xs text-secondary">{entry.romaji}</span>
                  </div>
                  {entry.jlpt && <span className="text-[11px] font-bold text-secondary">{entry.jlpt}</span>}
                </div>
                <span className="block truncate text-sm text-secondary">
                  {lang === 'id' ? (entry.gloss_id || entry.gloss_en) : entry.gloss_en}
                </span>
              </button>
            ))}
            {vocabRows.length > shownVocab.length && (
              <div className="p-3 text-center">
                <p className="mb-2 text-xs text-secondary tabular-nums">
                  {t('dictShowingCount', { shown: shownVocab.length, total: vocabRows.length })}
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount(count => count + PAGE_SIZE)}
                  className="text-link mx-auto text-sm font-semibold"
                >
                  {t('dictShowMore', { count: Math.min(PAGE_SIZE, vocabRows.length - shownVocab.length) })}
                </button>
              </div>
            )}
          </Card>
          <Card className="hidden min-w-0 p-5 lg:block">
            <DictionaryDetail contextLessonId="dictionary" key={activeVocab.id} word={activeVocab} entry={activeVocab} />
          </Card>
          {openMobile && (
            <DictionaryDrawer token={{ ...activeVocab, dictId: activeVocab.id }} onClose={() => setOpenMobile(false)} />
          )}
        </div>
      ) : tab === 'kanji' && activeKanji ? (
        <div className="grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
          <Card className="min-w-0 divide-y divide-hairline lg:max-h-[65dvh] lg:overflow-y-auto">
            {shownKanji.map(entry => (
              <button
                key={entry.char}
                type="button"
                onClick={() => {
                  setSelectedKanji(entry)
                  setOpenMobile(!window.matchMedia('(min-width: 1024px)').matches)
                }}
                aria-current={activeKanji === entry || undefined}
                className="flex w-full items-center gap-3 border-l-2 border-transparent px-4 py-3 text-left hover:bg-subtle focus-visible:-outline-offset-2 lg:aria-current:border-indigo lg:aria-current:bg-indigo-soft"
              >
                <span className="jp-text text-2xl font-bold" lang="ja">{entry.char}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-ink">
                      {lang === 'id' ? (entry.meaning_id || entry.meaning_en) : entry.meaning_en}
                    </span>
                    <span className="shrink-0 text-[11px] font-bold text-secondary">{entry.jlpt}</span>
                  </div>
                  <span className="block truncate text-xs text-secondary" lang="ja">
                    {[...entry.readings_on.slice(0, 2), ...entry.readings_kun.slice(0, 2)].join(' · ')}
                  </span>
                </div>
              </button>
            ))}
            {kanjiRows.length > shownKanji.length && (
              <div className="p-3 text-center">
                <p className="mb-2 text-xs text-secondary tabular-nums">
                  {t('dictShowingCount', { shown: shownKanji.length, total: kanjiRows.length })}
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount(count => count + PAGE_SIZE)}
                  className="text-link mx-auto text-sm font-semibold"
                >
                  {t('dictShowMore', { count: Math.min(PAGE_SIZE, kanjiRows.length - shownKanji.length) })}
                </button>
              </div>
            )}
          </Card>
          <Card className="hidden min-w-0 p-5 lg:block">
            <KanjiDetailView key={activeKanji.char} kanji={activeKanji} onPickWord={jumpToVocabWord} />
          </Card>
          {openMobile && (
            <Drawer title={t('dictTabKanji')} open onClose={() => setOpenMobile(false)}>
              <KanjiDetailView kanji={activeKanji} onPickWord={jumpToVocabWord} />
            </Drawer>
          )}
        </div>
      ) : tab === 'grammar' && activeGrammar ? (
        <div className="grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
          <Card className="min-w-0 divide-y divide-hairline lg:max-h-[65dvh] lg:overflow-y-auto">
            {shownGrammar.map(entry => (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  setSelectedGrammar(entry)
                  setOpenMobile(!window.matchMedia('(min-width: 1024px)').matches)
                }}
                aria-current={activeGrammar === entry || undefined}
                className="block w-full border-l-2 border-transparent px-4 py-3 text-left hover:bg-subtle focus-visible:-outline-offset-2 lg:aria-current:border-indigo lg:aria-current:bg-indigo-soft"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="jp-text text-lg font-medium" lang="ja">{entry.pattern}</span>
                  <span className="shrink-0 text-[11px] font-bold text-secondary">{entry.jlpt}</span>
                </div>
                <span className="block truncate text-sm text-secondary">
                  {lang === 'id' ? (entry.meaning_id || entry.meaning_en) : entry.meaning_en}
                </span>
              </button>
            ))}
            {grammarRows.length > shownGrammar.length && (
              <div className="p-3 text-center">
                <p className="mb-2 text-xs text-secondary tabular-nums">
                  {t('dictShowingCount', { shown: shownGrammar.length, total: grammarRows.length })}
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount(count => count + PAGE_SIZE)}
                  className="text-link mx-auto text-sm font-semibold"
                >
                  {t('dictShowMore', { count: Math.min(PAGE_SIZE, grammarRows.length - shownGrammar.length) })}
                </button>
              </div>
            )}
          </Card>
          <Card className="hidden min-w-0 p-5 lg:block">
            <GrammarDetailView key={activeGrammar.id} grammar={activeGrammar} />
          </Card>
          {openMobile && (
            <Drawer title={t('dictTabGrammar')} open onClose={() => setOpenMobile(false)}>
              <GrammarDetailView grammar={activeGrammar} />
            </Drawer>
          )}
        </div>
      ) : null}

      <div className="lg:hidden"><DictionaryCredit /></div>
    </section>
  )
}
