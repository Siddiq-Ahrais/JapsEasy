import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Search } from 'lucide-react'
import {
  ALL_KANA_ENTRIES,
  HIRAGANA_BASIC_ROWS,
  HIRAGANA_DAKUTEN_ROWS,
  HIRAGANA_ENTRIES,
  KATAKANA_BASIC_ROWS,
  KATAKANA_DAKUTEN_ROWS,
  KATAKANA_ENTRIES,
} from '../data/kana'
import { useI18n } from '../i18n/useI18n'
import { searchKanji, useAdvancedKanjiStatus, useKanjiCatalog } from '../lib/dictionary'
import { getCharacterStrokes, useStrokeCatalog } from '../lib/strokes'
import type { JlptCatalogFilter } from '../types/dictionary'
import { DictionaryCredit } from '../components/japanese/DictionaryDrawer'
import { WritingStudio } from '../components/writing/WritingStudio'
import { Card } from '../components/ui/Card'
import { SegmentedControl } from '../components/ui/SegmentedControl'

type ScriptTab = 'hiragana' | 'katakana' | 'kanji'

const PRACTICED_KEY = 'japseasy_writing_practiced_v1'
const KANJI_PAGE_SIZE = 120

function readPracticed(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(PRACTICED_KEY) ?? '[]')
    if (Array.isArray(raw)) return new Set(raw.filter(x => typeof x === 'string'))
  } catch { /* Storage is optional. */ }
  return new Set()
}

function savePracticed(set: Set<string>) {
  try {
    localStorage.setItem(PRACTICED_KEY, JSON.stringify([...set]))
  } catch { /* Ignore quota errors. */ }
}

function detectInitialTab(charParam: string | null): ScriptTab {
  if (!charParam) return 'hiragana'
  if (HIRAGANA_ENTRIES.some(k => k.char === charParam)) return 'hiragana'
  if (KATAKANA_ENTRIES.some(k => k.char === charParam)) return 'katakana'
  return 'kanji'
}

export function WritingPage() {
  const { t, lang } = useI18n()
  const [params, setParams] = useSearchParams()
  const charParam = params.get('char')
  const levelParam = params.get('level')?.toUpperCase()
  const initialKanjiLevel: JlptCatalogFilter =
    levelParam === 'N5' || levelParam === 'N4' || levelParam === 'N3' || levelParam === 'N2' || levelParam === 'N1' || levelParam === 'ALL'
      ? (levelParam === 'ALL' ? 'all' : levelParam)
      : 'N5'

  const [tab, setTab] = useState<ScriptTab>(() =>
    levelParam ? 'kanji' : detectInitialTab(charParam),
  )
  const [selectedChar, setSelectedChar] = useState<string>(() => charParam || (levelParam ? '党' : 'あ'))
  const [showDakuten, setShowDakuten] = useState(false)
  const [kanjiLevel, setKanjiLevel] = useState<JlptCatalogFilter>(initialKanjiLevel)
  const [kanjiQuery, setKanjiQuery] = useState('')
  const [kanjiVisible, setKanjiVisible] = useState(KANJI_PAGE_SIZE)
  const [practiced, setPracticed] = useState<Set<string>>(readPracticed)

  const needAdvKanji = tab === 'kanji' && (
    kanjiLevel === 'N2' || kanjiLevel === 'N1' || kanjiLevel === 'all' || kanjiQuery.trim().length > 0 || Boolean(charParam && !ALL_KANA_ENTRIES.some(k => k.char === charParam))
  )
  const strokeStatus = useStrokeCatalog(needAdvKanji || (Boolean(selectedChar) && !ALL_KANA_ENTRIES.some(k => k.char === selectedChar)))
  const kanjiStatus = useKanjiCatalog(tab === 'kanji' || detectInitialTab(charParam) === 'kanji', needAdvKanji)
  const advKanjiStatus = useAdvancedKanjiStatus(needAdvKanji)

  const kanjiRows = useMemo(
    () => (kanjiStatus === 'ready' ? searchKanji(kanjiQuery, kanjiLevel) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kanjiStatus, advKanjiStatus, kanjiQuery, kanjiLevel],
  )
  const allKanjiMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof searchKanji>[number]>()
    if (kanjiStatus === 'ready') {
      for (const k of searchKanji('', 'all')) map.set(k.char, k)
    }
    return map
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kanjiStatus, advKanjiStatus])

  function chooseChar(ch: string, nextTab?: ScriptTab) {
    if (nextTab) setTab(nextTab)
    setSelectedChar(ch)
    setParams({ char: ch }, { replace: true })
  }

  function handleTabChange(next: ScriptTab) {
    setTab(next)
    if (next === 'hiragana' && !HIRAGANA_ENTRIES.some(k => k.char === selectedChar)) {
      chooseChar('あ', next)
    } else if (next === 'katakana' && !KATAKANA_ENTRIES.some(k => k.char === selectedChar)) {
      chooseChar('ア', next)
    } else if (next === 'kanji' && ALL_KANA_ENTRIES.some(k => k.char === selectedChar)) {
      const firstKanji = kanjiRows[0]?.char ?? '日'
      chooseChar(firstKanji, next)
    }
  }

  function markPracticed(ch: string) {
    setPracticed(prev => {
      if (prev.has(ch)) return prev
      const next = new Set(prev)
      next.add(ch)
      savePracticed(next)
      return next
    })
  }

  const kanaMeta = ALL_KANA_ENTRIES.find(k => k.char === selectedChar)
  const kanjiMeta = allKanjiMap.get(selectedChar)
  const activeStrokes = strokeStatus === 'ready' ? getCharacterStrokes(selectedChar) : []

  const hiraganaMastered = HIRAGANA_ENTRIES.filter(k => k.group === 'basic' && practiced.has(k.char)).length
  const katakanaMastered = KATAKANA_ENTRIES.filter(k => k.group === 'basic' && practiced.has(k.char)).length

  const activeRows = tab === 'hiragana'
    ? (showDakuten ? HIRAGANA_DAKUTEN_ROWS : HIRAGANA_BASIC_ROWS)
    : (showDakuten ? KATAKANA_DAKUTEN_ROWS : KATAKANA_BASIC_ROWS)

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="page-title">{t('writingTitle')}</h1>
          <p className="mt-1 text-sm text-secondary">{t('writingSubtitle')}</p>
        </div>
        <SegmentedControl<ScriptTab>
          label={t('writingTitle')}
          value={tab}
          onChange={handleTabChange}
          options={[
            { value: 'hiragana', label: `Hiragana (${hiraganaMastered}/46)` },
            { value: 'katakana', label: `Katakana (${katakanaMastered}/46)` },
            { value: 'kanji', label: 'Kanji N5–N1' },
          ]}
        />
      </div>

      {strokeStatus === 'loading' ? (
        <p role="status">{t('loading')}</p>
      ) : (
        <WritingStudio
          key={selectedChar}
          char={selectedChar}
          reading={kanaMeta?.char ?? kanjiMeta?.readings_kun[0]?.replace(/[.-]/g, '') ?? kanjiMeta?.readings_on[0] ?? selectedChar}
          subtitle={
            kanaMeta
              ? kanaMeta.romaji
              : kanjiMeta
                ? [...kanjiMeta.readings_on.slice(0, 2), ...kanjiMeta.readings_kun.slice(0, 2)].join(' · ')
                : undefined
          }
          meaningEn={kanjiMeta?.meaning_en}
          meaningId={kanjiMeta?.meaning_id}
          tip={kanaMeta ? kanaMeta[`tip_${lang}`] : undefined}
          strokes={activeStrokes}
          isPracticed={practiced.has(selectedChar)}
          onMarkPracticed={markPracticed}
        />
      )}

      {tab !== 'kanji' ? (
        <Card className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="eyebrow">
              {tab === 'hiragana' ? 'Hiragana' : 'Katakana'} · {t(showDakuten ? 'writeDakuten' : 'writeBasic46')}
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                aria-pressed={!showDakuten}
                onClick={() => setShowDakuten(false)}
                className="min-h-8 rounded-full border border-hairline px-3 text-xs font-semibold aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
              >
                {t('writeBasic46')}
              </button>
              <button
                type="button"
                aria-pressed={showDakuten}
                onClick={() => setShowDakuten(true)}
                className="min-h-8 rounded-full border border-hairline px-3 text-xs font-semibold aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
              >
                {t('writeDakuten')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {activeRows.flatMap(row =>
              row.cells.map((cell, idx) => {
                if (!cell) return <div key={`${row.row}-${idx}`} aria-hidden />
                const active = selectedChar === cell.char
                const done = practiced.has(cell.char)
                return (
                  <button
                    key={cell.char}
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseChar(cell.char)}
                    className={`relative flex flex-col items-center justify-center rounded-lg border py-2.5 transition-colors ${
                      active
                        ? 'border-indigo bg-indigo-soft text-indigo'
                        : 'border-hairline bg-canvas hover:border-indigo'
                    }`}
                  >
                    {done && (
                      <span className="absolute top-1 right-1 text-sage" aria-label={t('writePracticed')}>
                        <Check size={12} />
                      </span>
                    )}
                    <span className="jp-text text-xl font-bold leading-tight" lang="ja">{cell.char}</span>
                    <span className="text-[11px] font-semibold text-secondary">{cell.romaji}</span>
                  </button>
                )
              }),
            )}
          </div>
        </Card>
      ) : (
        <Card className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-hairline bg-canvas px-3 text-secondary focus-within:border-indigo">
              <Search size={16} />
              <input
                type="search"
                value={kanjiQuery}
                onChange={e => { setKanjiQuery(e.target.value); setKanjiVisible(KANJI_PAGE_SIZE) }}
                placeholder={t('searchKanji')}
                aria-label={t('searchKanji')}
                className="min-w-0 flex-1 py-2 text-sm text-ink focus-visible:outline-none"
              />
            </label>
            {(['all', 'N5', 'N4', 'N3', 'N2', 'N1'] as const).map(lvl => (
              <button
                key={lvl}
                type="button"
                aria-pressed={kanjiLevel === lvl}
                onClick={() => { setKanjiLevel(lvl); setKanjiVisible(KANJI_PAGE_SIZE) }}
                className="min-h-9 rounded-full border border-hairline px-3 text-xs font-semibold aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
              >
                {lvl === 'all' ? t('all') : lvl}
              </button>
            ))}
          </div>

          {kanjiStatus !== 'ready' || ((kanjiLevel === 'N2' || kanjiLevel === 'N1') && advKanjiStatus === 'loading') ? (
            <p role="status">{t(kanjiStatus === 'failed' ? 'unavailable' : 'loading')}</p>
          ) : (
            <div className="space-y-3">
              <div className="grid max-h-[50dvh] grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 md:grid-cols-8">
                {kanjiRows.slice(0, kanjiVisible).map(item => {
                  const active = selectedChar === item.char
                  const done = practiced.has(item.char)
                  return (
                    <button
                      key={item.char}
                      type="button"
                      aria-pressed={active}
                      onClick={() => chooseChar(item.char, 'kanji')}
                      className={`relative flex flex-col items-center rounded-lg border p-2 text-center transition-colors ${
                        active
                          ? 'border-indigo bg-indigo-soft text-indigo'
                          : 'border-hairline bg-canvas hover:border-indigo'
                      }`}
                    >
                      {done && (
                        <span className="absolute top-1 right-1 text-sage" aria-label={t('writePracticed')}>
                          <Check size={11} />
                        </span>
                      )}
                      <span className="jp-text text-2xl font-bold leading-tight" lang="ja">{item.char}</span>
                      <span className="w-full truncate text-[10px] text-secondary">
                        {lang === 'id' ? (item.meaning_id || item.meaning_en) : item.meaning_en}
                      </span>
                    </button>
                  )
                })}
              </div>
              {kanjiRows.length > kanjiVisible && (
                <div className="text-center">
                  <p className="mb-1.5 text-xs text-secondary tabular-nums">
                    {t('dictShowingCount', { shown: kanjiVisible, total: kanjiRows.length })}
                  </p>
                  <button
                    type="button"
                    onClick={() => setKanjiVisible(v => v + KANJI_PAGE_SIZE)}
                    className="text-link mx-auto text-sm font-semibold"
                  >
                    {t('dictShowMore', { count: Math.min(KANJI_PAGE_SIZE, kanjiRows.length - kanjiVisible) })}
                  </button>
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      <DictionaryCredit />
    </section>
  )
}
