import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { RotateCcw, Trash2, Volume2 } from 'lucide-react'
import { useI18n } from '../i18n/useI18n'
import { useSession } from '../state/useSession'
import { api } from '../lib/api'
import { intervalPreview } from '../lib/sm2'
import { cacheDue, cachedDue, discardDue, reviewBuffer } from '../lib/reviewBuffer'
import { speakJapanese, stopSpeaking, useJapaneseVoice } from '../lib/tts'
import type { GetSrsDueResponse, SrsItem, SrsReviewEntry } from '../types/api'
import { lessonPath } from '../data/tracks'
import { Card } from '../components/ui/Card'
import { SegmentedControl } from '../components/ui/SegmentedControl'

const ratings = [[1, 'again'], [2, 'hard'], [3, 'good'], [4, 'easy']] as const
const filters = ['all', 'N5', 'N4', 'N3', 'N2', 'N1'] as const

function DueDate({ time }: { time: number }) {
  const { t, lang } = useI18n()
  return <span className="text-xs text-secondary tabular-nums">
    {t('nextDue')} · {new Date(time).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' })}
  </span>
}

function Source({ item }: { item: SrsItem }) {
  const { t } = useI18n()
  if (item.lesson_id === 'dictionary') return <Link className="text-link" to="/dictionary">{t('dictionary')}</Link>
  if (item.lesson_id.startsWith('lpk-')) return <Link className="text-link" to="/daily-drill">{t('navDailyDrill')}</Link>
  return <Link className="text-link" to={lessonPath(item.lesson_id)}>{t('sourceLesson')} · {item.lesson_id}</Link>
}

function Pronounce({ item }: { item: SrsItem }) {
  const { t } = useI18n()
  const voice = useJapaneseVoice()
  const [failed, setFailed] = useState(false)
  return (
    <div className="flex items-start justify-between gap-3">
      <p className="jp-text text-2xl font-medium" lang="ja">{item.surface_ja}</p>
      <button aria-label={t('playWord')} title={t(voice && !failed ? 'playWord' : 'ttsMissing')}
        className="shrink-0 rounded-full bg-indigo-soft p-3 text-indigo disabled:opacity-50" disabled={!voice}
        onClick={() => speakJapanese(item.reading || item.surface_ja, { onError: () => setFailed(true) })}>
        <Volume2 size={18} />
      </button>
    </div>
  )
}

function Meanings({ item }: { item: SrsItem }) {
  return (
    <div className="space-y-2 text-sm leading-6">
      <p className="text-secondary">{[item.reading, item.romaji].filter(Boolean).join(' · ')}</p>
      <p lang="en"><b>EN</b> · {item.gloss_en}</p>
      <p lang="id"><b>ID</b> · {item.gloss_id}</p>
      {item.register_note && item.register_note !== item.gloss_en &&
        <p className="border-l-2 border-ochre pl-3 text-secondary">{item.register_note}</p>}
    </div>
  )
}

function ReviewCard({ item, rate }: { item: SrsItem, rate: (value: SrsReviewEntry['rating']) => void }) {
  const { t } = useI18n()
  const [back, setBack] = useState(false)
  const [peek, setPeek] = useState(false)
  const flip = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.metaKey || e.ctrlKey || e.isComposing || e.defaultPrevented) return
      if (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest('input, textarea, select, dialog'))) return
      if (e.code === 'Space' || e.key === ' ') {
        if (e.target instanceof HTMLElement && e.target.closest('button, a') && e.target !== flip.current) return
        e.preventDefault()
        setBack(prev => !prev)
      } else if (back) {
        const rating = ratings.find(([n]) => e.key === String(n))
        if (rating) { e.preventDefault(); rate(rating[0]) }
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [back, rate])

  return (
    <Card className="space-y-5 p-5 sm:p-8">
      <Pronounce item={item} />
      {back ? <>
        <Meanings item={item} />
        <Source item={item} />
      </> : (item.reading || item.romaji) && <div className="space-y-2">
        <button className="text-link" aria-expanded={peek} onClick={() => setPeek(!peek)}>{t(peek ? 'hideReading' : 'showReading')}</button>
        {peek && <p className="text-secondary">{[item.reading, item.romaji].filter(Boolean).join(' · ')}</p>}
      </div>}
      <button ref={flip} className="action w-full" aria-pressed={back} aria-keyshortcuts="Space" onClick={() => setBack(!back)}>
        <RotateCcw size={16} />{t('flip')}<kbd className="text-xs">Space</kbd>
      </button>
      {back && <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {ratings.map(([n, label]) => (
          <button key={n} onClick={() => rate(n)} aria-keyshortcuts={String(n)}
            className="space-y-1 rounded-lg border border-hairline px-2 py-3 text-sm tabular-nums hover:border-indigo hover:bg-indigo-soft">
            <span className="block font-bold">{n} · {t(label)}</span>
            <span className="text-secondary">{intervalPreview(item, n)}</span>
          </button>
        ))}
      </div>}
    </Card>
  )
}

function Queue({ userId }: { userId: string }) {
  const { t } = useI18n()
  const { refreshSrsStats } = useSession()
  const [buffer] = useState(() => reviewBuffer(userId))
  const [page, setPage] = useState<GetSrsDueResponse>()
  const [failed, setFailed] = useState(false)
  const [syncing, setSyncing] = useState(true)
  const live = useRef(false)
  const lock = useRef(false)

  const load = useCallback(() => {
    if (lock.current) return
    lock.current = true
    async function fetchPage() {
      if (buffer.size) {
        if (!await buffer.flush()) throw new Error('Pending ratings')
        void refreshSrsStats()
      }
      return api.getSrsDue()
    }
    void fetchPage().then(rows => {
      if (live.current) {
        cacheDue(buffer.userId, rows)
        setPage(rows)
        setFailed(false)
      }
    }, () => {
      if (live.current) {
        const cached = cachedDue(buffer.userId)
        if (cached) setPage(cached)
        setFailed(!cached || buffer.size > 0)
      }
    }).finally(() => {
      lock.current = false
      if (live.current) setSyncing(false)
    })
  }, [buffer, refreshSrsStats])

  const sync = useCallback(() => {
    setSyncing(true)
    void load()
  }, [load])

  useEffect(() => {
    live.current = true
    function hidden() {
      if (document.visibilityState === 'hidden' && buffer.size) void sync()
    }
    void load()
    document.addEventListener('visibilitychange', hidden)
    window.addEventListener('online', sync)
    return () => {
      live.current = false
      document.removeEventListener('visibilitychange', hidden)
      window.removeEventListener('online', sync)
      stopSpeaking()
      if (buffer.size && !lock.current) {
        void buffer.flush().then(ok => { if (ok) void refreshSrsStats() })
      }
    }
  }, [buffer, load, sync, refreshSrsStats])

  const item = page?.due_items[0]
  function rate(rating: SrsReviewEntry['rating']) {
    if (!page || !item || lock.current || buffer.has(item.id)) return
    stopSpeaking()
    buffer.add({ item_id: item.id, rating })
    const next = page.due_items.slice(1)
    setPage({ ...page, due_items: next, due_count: page.due_count - 1 })
    if (buffer.size >= 5 || !next.length) void sync()
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
        <h2 className="text-lg font-bold">{t('dueNow')} · {page?.due_count ?? '—'}</h2>
        {buffer.size > 0 && <button className="text-link" disabled={syncing} onClick={sync}>
          {buffer.size} {t('queued')} · {t('syncNow')}
        </button>}
      </div>
      {failed && <p role="status" className="space-x-3 text-sm text-ochre">
        <span>{t(buffer.size ? 'unsynced' : 'unavailable')}</span>
        <button className="text-link" onClick={sync}>{t('retry')}</button>
      </p>}
      {syncing ? <p role="status">{t(page ? 'syncing' : 'loading')}</p>
        : item ? <ReviewCard key={item.id} item={item} rate={rate} />
        : <Card className="space-y-4 p-6">
          {!failed && page && <p>{t(page.total_count ? 'emptyQueue' : 'noCards')}</p>}
          {page?.next_due_at && <p><DueDate time={page.next_due_at} /></p>}
          <Link className="text-link" to="/levels">{t('levels')}</Link>
        </Card>}
    </section>
  )
}

function Phrasebook({ userId }: { userId: string }) {
  const { t } = useI18n()
  const { refreshSrsStats } = useSession()
  const [items, setItems] = useState<SrsItem[]>()
  const [error, setError] = useState<'unavailable' | 'deleteFailed' | 'unsynced'>()
  const [removing, setRemoving] = useState('')
  const [filter, setFilter] = useState<typeof filters[number]>('all')
  const [search, setSearch] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let live = true
    async function load() {
      const buffer = reviewBuffer(userId)
      const synced = !buffer.size || await buffer.flush()
      const data = await api.getSrsItems({ limit: 200 })
      if (live) {
        setItems(data.items)
        setError(synced ? undefined : 'unsynced')
      }
    }
    void load().catch(() => { if (live) setError('unavailable') })
    return () => { live = false; stopSpeaking() }
  }, [userId, attempt])

  async function remove(id: string) {
    setRemoving(id)
    try {
      await api.deleteSrsItem(id)
      discardDue(userId, id)
      setItems(prev => prev?.filter(item => item.id !== id))
      setError(undefined)
      void refreshSrsStats()
    } catch { setError('deleteFailed') }
    finally { setRemoving('') }
  }

  const query = search.trim().normalize('NFKC').toLowerCase()
  const shown = items?.filter(item => (filter === 'all' || item.jlpt_level === filter) &&
    [item.surface_ja, item.reading, item.romaji, item.gloss_en, item.gloss_id].some(value =>
      value.normalize('NFKC').toLowerCase().includes(query)))
  return (
    <section className="space-y-4">
      <input className="w-full rounded-lg border border-hairline bg-surface p-3 text-sm" type="search"
        value={search} onChange={event => setSearch(event.target.value)} placeholder={t('searchWords')} aria-label={t('searchWords')} />
      <div className="flex flex-wrap items-center gap-2">
        {filters.map(level => (
          <button key={level} aria-pressed={filter === level} onClick={() => setFilter(level)}
            className="rounded-full border border-hairline px-3 py-2 text-sm font-semibold aria-pressed:border-indigo aria-pressed:bg-indigo-soft">
            {level === 'all' ? t('all') : level}
          </button>
        ))}
        <span className="ml-auto text-sm text-secondary tabular-nums">{t('matches')} · {shown?.length ?? '—'}</span>
      </div>
      {error && <p role="status" className="text-ochre">{t(error)} <button className="text-link" onClick={() => setAttempt(a => a + 1)}>{t('retry')}</button></p>}
      {!items && !error && <p>{t('loading')}</p>}
      {shown?.length === 0 && <p>{t(items?.length ? 'noMatch' : 'noCards')}</p>}
      {shown?.map(item => (
        <Card key={item.id} className="space-y-4 p-5">
          <Pronounce item={item} />
          <Meanings item={item} />
          <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-3">
            <Source item={item} />
            <DueDate time={item.due_at} />
            <button onClick={() => remove(item.id)} disabled={!!removing}
              className="ml-auto flex items-center gap-2 py-2 text-sm font-bold text-vermilion disabled:opacity-50">
              <Trash2 size={16} />{t('deleteCard')}
            </button>
          </div>
        </Card>
      ))}
    </section>
  )
}

export function SrsPage() {
  const { t } = useI18n()
  const { user, isLoading, refreshSession } = useSession()
  const [tab, setTab] = useState<'queue' | 'phrasebook'>('queue')
  return (
    <section className="mx-auto max-w-3xl space-y-5 [overflow-wrap:anywhere]">
      <h1 className="page-title">{t('srs')}</h1>
      <SegmentedControl label={t('srs')} value={tab} onChange={setTab}
        options={[{ value: 'queue', label: t('queue') }, { value: 'phrasebook', label: t('phrasebook') }]} />
      {isLoading ? <p>{t('loading')}</p> : !user ? <Card className="space-y-3 p-5">
        <p role="status" className="text-ochre">{t('unavailable')}</p>
        <button className="text-link" onClick={refreshSession}>{t('retry')}</button>
      </Card> : tab === 'queue' ? <Queue key={user.id} userId={user.id} /> : <Phrasebook key={user.id} userId={user.id} />}
    </section>
  )
}
