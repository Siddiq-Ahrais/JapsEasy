import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'
import { searchDictionary, useDictionary } from '../lib/dictionary'
import type { DictEntry, DictFilter } from '../types/dictionary'
import { DictionaryCredit, DictionaryDetail, DictionaryDrawer } from '../components/japanese/DictionaryDrawer'
import { Card } from '../components/ui/Card'

const filters = ['all', 'N5', 'N4', 'N3', 'casual', 'polite'] as const

export function DictionaryPage() {
  const { t, lang } = useI18n()
  const status = useDictionary()
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<DictFilter>('all')
  const [selected, setSelected] = useState<DictEntry>()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setQuery(input), 80)
    return () => clearTimeout(timer)
  }, [input])
  const rows = searchDictionary(query, filter)
  const detail = rows.find(row => row === selected) ?? rows[0]
  return (
    <section className="space-y-5">
      <h1 className="page-title">{t('dictionary')}</h1>
      <label className="flex items-center gap-3 rounded-lg border border-hairline bg-surface px-4 text-secondary focus-within:border-indigo">
        <Search size={18} />
        <input type="search" className="min-w-0 flex-1 py-3 text-sm text-ink focus-visible:outline-none"
          placeholder={t('searchWords')} aria-label={t('searchWords')} value={input} onChange={e => setInput(e.target.value)} />
      </label>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map(key => (
          <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}
            className="min-h-9 rounded-full border border-hairline px-3 text-sm font-semibold hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo">
            {key === 'casual' ? t('animeFilter') : key === 'polite' ? t('politeFilter') : key === 'all' ? t('all') : key}
          </button>
        ))}
        <span role="status" className="ml-auto text-sm font-semibold text-secondary tabular-nums">{t('matches')} · {rows.length}</span>
      </div>
      {status !== 'ready' || !detail ? <p>{t(status === 'failed' ? 'unavailable' : status === 'loading' ? 'loading' : 'noMatch')}</p> :
        <div className="grid items-start gap-5 lg:grid-cols-[2fr_3fr]">
          <Card className="min-w-0 divide-y divide-hairline lg:max-h-[65dvh] lg:overflow-y-auto">
            {rows.map(entry => (
              <button key={entry.id} onClick={() => {
                setSelected(entry)
                setOpen(!window.matchMedia('(min-width: 1024px)').matches)
              }} aria-current={detail === entry || undefined}
                className="block w-full border-l-2 border-transparent px-4 py-3 text-left hover:bg-subtle focus-visible:-outline-offset-2 lg:aria-current:border-indigo lg:aria-current:bg-indigo-soft">
                <span className="jp-text text-lg font-medium" lang="ja">{entry.surface}</span>
                <span className="ml-2 text-xs text-secondary">{entry.romaji}</span>
                <span className="block truncate text-sm text-secondary">{entry[`gloss_${lang}`]}</span>
              </button>
            ))}
          </Card>
          <Card className="hidden min-w-0 p-5 lg:block">
            <DictionaryDetail contextLessonId="dictionary" key={detail.id} word={detail} entry={detail} />
          </Card>
          {open && <DictionaryDrawer token={{ ...detail, dictId: detail.id }} onClose={() => setOpen(false)} />}
        </div>}
      <div className="lg:hidden"><DictionaryCredit /></div>
    </section>
  )
}
