import { useEffect, useState } from 'react'
import type {
  DictEntry,
  DictFilter,
  DictionaryFile,
  GrammarCatalogFile,
  GrammarEntry,
  JlptCatalogFilter,
  KanjiCatalogEntry,
  KanjiCatalogFile,
  SynonymCatalogFile,
  SynonymCluster,
} from '../types/dictionary'

const entries = new Map<string, DictEntry>()
const surfaces = new Map<string, DictEntry>()
const index: { entry: DictEntry, exact: string[], text: string }[] = []
let loading: Promise<void> | undefined
let advancedLoading: Promise<void> | undefined
let advancedDictReady = false

const kanjiSeen = new Set<string>()
const kanjiIndex: { entry: KanjiCatalogEntry, text: string }[] = []
let kanjiLoading: Promise<void> | undefined
let advancedKanjiLoading: Promise<void> | undefined
let advancedKanjiReady = false

const grammarSeen = new Set<string>()
const grammarIndex: { entry: GrammarEntry, text: string }[] = []
let grammarLoading: Promise<void> | undefined
let advancedGrammarLoading: Promise<void> | undefined
let advancedGrammarReady = false

const synonymClusters = new Map<string, SynonymCluster>()
const wordToSynonymClusters = new Map<string, string[]>()
let synonymLoading: Promise<void> | undefined
let synonymReady = false

// Fold full-width forms and katakana so either kana keyboard works.
function normalize(value: string) {
  return value.normalize('NFKC').trim().toLowerCase()
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
}

function appendDictEntries(file: DictionaryFile) {
  for (const entry of Object.values(file.entries)) {
    if (entries.has(entry.id)) continue
    entries.set(entry.id, entry)
    const normSurface = normalize(entry.surface)
    const normReading = normalize(entry.reading)
    const normRomaji = normalize(entry.romaji)
    // Preserve curated lesson entries when surface/reading collides with OpenJLPT additions.
    if (!surfaces.has(normSurface) || entry.source === 'japseasy') surfaces.set(normSurface, entry)
    if (!surfaces.has(normReading) || entry.source === 'japseasy') surfaces.set(normReading, entry)
    index.push({
      entry,
      exact: [normSurface, normReading, normRomaji],
      text: normalize([
        entry.surface, entry.reading, entry.romaji, entry.gloss_en, entry.gloss_id,
      ].join('\n')),
    })
  }
}

export function loadDictionary() {
  loading ??= fetch('/data/dictionary.json').then(async response => {
    if (!response.ok) throw new Error('Dictionary unavailable')
    const file: DictionaryFile = await response.json()
    entries.clear()
    surfaces.clear()
    index.length = 0
    advancedDictReady = false
    advancedLoading = undefined
    appendDictEntries(file)
  }).catch(error => {
    loading = undefined
    throw error
  })
  return loading
}

export function loadAdvancedDictionary() {
  advancedLoading ??= loadDictionary().then(async () => {
    const response = await fetch('/data/dictionary-n2-n1.json')
    if (!response.ok) throw new Error('Advanced N2-N1 dictionary unavailable')
    const file: DictionaryFile = await response.json()
    appendDictEntries(file)
    advancedDictReady = true
  }).catch(error => {
    advancedLoading = undefined
    throw error
  })
  return advancedLoading
}

export function isAdvancedDictionaryLoaded() {
  return advancedDictReady
}

export function lookupById(id: string) {
  return entries.get(id)
}

export function lookupBySurface(surface: string) {
  return surfaces.get(normalize(surface))
}

export function searchDictionary(query: string, filter: DictFilter = 'all') {
  const term = normalize(query)
  const exactMatches: DictEntry[] = []
  const partialMatches: DictEntry[] = []

  for (const row of index) {
    const { entry, exact, text } = row
    const tag = entry.register_note.tag
    const filterOk = filter === 'all'
      || (filter === 'lesson' && (entry.source === 'japseasy' || entry.id.startsWith('w_')))
      || filter === entry.jlpt
      || (filter === 'casual' && (tag === 'casual' || tag === 'anime-caution'))
      || (filter === 'polite' && (tag === 'polite' || tag === 'keigo'))
    if (!filterOk) continue
    if (!term) {
      partialMatches.push(entry)
      continue
    }
    if (!text.includes(term)) continue
    if (exact.some(candidate => candidate === term)) exactMatches.push(entry)
    else partialMatches.push(entry)
  }

  return term ? [...exactMatches, ...partialMatches] : partialMatches
}

export function useDictionary(includeAdvanced = false) {
  const [baseStatus, setBaseStatus] = useState<'loading' | 'ready' | 'failed'>(entries.size ? 'ready' : 'loading')
  const [advStatus, setAdvStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>(
    advancedDictReady ? 'ready' : 'idle',
  )

  useEffect(() => {
    let live = true
    loadDictionary().then(
      () => { if (live) setBaseStatus('ready') },
      () => { if (live) setBaseStatus('failed') },
    )
    return () => { live = false }
  }, [])

  useEffect(() => {
    if (!includeAdvanced || advancedDictReady) return
    let live = true
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAdvStatus('loading')
    loadAdvancedDictionary().then(
      () => { if (live) setAdvStatus('ready') },
      () => { if (live) setAdvStatus('failed') },
    )
    return () => { live = false }
  }, [includeAdvanced])

  // Trigger a clean re-render when advanced entries finish merging into the in-memory index.
  void advStatus
  if (includeAdvanced && advStatus === 'failed' && baseStatus !== 'ready') return 'failed'
  return baseStatus
}

export function useAdvancedDictionaryStatus(enabled: boolean) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>(
    advancedDictReady ? 'ready' : enabled ? 'loading' : 'idle',
  )

  useEffect(() => {
    if (!enabled) return
    if (advancedDictReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('ready')
      return
    }
    let live = true
    setStatus('loading')
    loadAdvancedDictionary().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [enabled])

  return status
}

function appendKanjiEntries(file: KanjiCatalogFile) {
  for (const entry of file.entries) {
    if (kanjiSeen.has(entry.char)) continue
    kanjiSeen.add(entry.char)
    kanjiIndex.push({
      entry,
      text: normalize([
        entry.char,
        entry.radical,
        entry.meaning_en,
        entry.meaning_id,
        entry.readings_on.join(' '),
        entry.readings_kun.join(' '),
        entry.words.join(' '),
      ].join('\n')),
    })
  }
}

export function loadKanjiCatalog() {
  kanjiLoading ??= fetch('/data/kanji.json').then(async response => {
    if (!response.ok) throw new Error('Kanji catalog unavailable')
    const file: KanjiCatalogFile = await response.json()
    kanjiSeen.clear()
    kanjiIndex.length = 0
    advancedKanjiReady = false
    advancedKanjiLoading = undefined
    appendKanjiEntries(file)
  }).catch(error => {
    kanjiLoading = undefined
    throw error
  })
  return kanjiLoading
}

export function loadAdvancedKanjiCatalog() {
  advancedKanjiLoading ??= loadKanjiCatalog().then(async () => {
    const response = await fetch('/data/kanji-n2-n1.json')
    if (!response.ok) throw new Error('Advanced N2-N1 kanji catalog unavailable')
    const file: KanjiCatalogFile = await response.json()
    appendKanjiEntries(file)
    advancedKanjiReady = true
  }).catch(error => {
    advancedKanjiLoading = undefined
    throw error
  })
  return advancedKanjiLoading
}

export function searchKanji(query: string, level: JlptCatalogFilter = 'all') {
  const term = normalize(query)
  const exact: KanjiCatalogEntry[] = []
  const partial: KanjiCatalogEntry[] = []
  for (const { entry, text } of kanjiIndex) {
    if (level !== 'all' && entry.jlpt !== level) continue
    if (!term) {
      partial.push(entry)
      continue
    }
    if (!text.includes(term)) continue
    if (normalize(entry.char) === term) exact.push(entry)
    else partial.push(entry)
  }
  return term ? [...exact, ...partial] : partial
}

export function useKanjiCatalog(enabled = true, includeAdvanced = false) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>(kanjiIndex.length ? 'ready' : 'loading')
  const [advTick, setAdvTick] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let live = true
    loadKanjiCatalog().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [enabled])

  useEffect(() => {
    if (!enabled || !includeAdvanced || advancedKanjiReady) return
    let live = true
    loadAdvancedKanjiCatalog().then(
      () => { if (live) setAdvTick(v => v + 1) },
      () => { /* Base N5-N3 catalog remains usable offline. */ },
    )
    return () => { live = false }
  }, [enabled, includeAdvanced])

  void advTick
  return status
}

export function useAdvancedKanjiStatus(enabled: boolean) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>(
    advancedKanjiReady ? 'ready' : enabled ? 'loading' : 'idle',
  )
  useEffect(() => {
    if (!enabled) return
    if (advancedKanjiReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('ready')
      return
    }
    let live = true
    setStatus('loading')
    loadAdvancedKanjiCatalog().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [enabled])
  return status
}

function appendGrammarEntries(file: GrammarCatalogFile) {
  for (const entry of file.entries) {
    if (grammarSeen.has(entry.id)) continue
    grammarSeen.add(entry.id)
    grammarIndex.push({
      entry,
      text: normalize([
        entry.pattern,
        entry.romaji,
        entry.meaning_en,
        entry.meaning_id,
        entry.formation,
        entry.tags.join(' '),
      ].join('\n')),
    })
  }
}

export function loadGrammarCatalog() {
  grammarLoading ??= fetch('/data/grammar.json').then(async response => {
    if (!response.ok) throw new Error('Grammar catalog unavailable')
    const file: GrammarCatalogFile = await response.json()
    grammarSeen.clear()
    grammarIndex.length = 0
    advancedGrammarReady = false
    advancedGrammarLoading = undefined
    appendGrammarEntries(file)
  }).catch(error => {
    grammarLoading = undefined
    throw error
  })
  return grammarLoading
}

export function loadAdvancedGrammarCatalog() {
  advancedGrammarLoading ??= loadGrammarCatalog().then(async () => {
    const response = await fetch('/data/grammar-n2-n1.json')
    if (!response.ok) throw new Error('Advanced N2-N1 grammar catalog unavailable')
    const file: GrammarCatalogFile = await response.json()
    appendGrammarEntries(file)
    advancedGrammarReady = true
  }).catch(error => {
    advancedGrammarLoading = undefined
    throw error
  })
  return advancedGrammarLoading
}

export function searchGrammar(query: string, level: JlptCatalogFilter = 'all') {
  const term = normalize(query)
  return grammarIndex
    .filter(({ entry, text }) => (level === 'all' || entry.jlpt === level) && (!term || text.includes(term)))
    .map(row => row.entry)
}

export function useGrammarCatalog(enabled = true, includeAdvanced = false) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>(grammarIndex.length ? 'ready' : 'loading')
  const [advTick, setAdvTick] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let live = true
    loadGrammarCatalog().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [enabled])

  useEffect(() => {
    if (!enabled || !includeAdvanced || advancedGrammarReady) return
    let live = true
    loadAdvancedGrammarCatalog().then(
      () => { if (live) setAdvTick(v => v + 1) },
      () => { /* Base N5-N3 grammar remains usable offline. */ },
    )
    return () => { live = false }
  }, [enabled, includeAdvanced])

  void advTick
  return status
}

export function useAdvancedGrammarStatus(enabled: boolean) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>(
    advancedGrammarReady ? 'ready' : enabled ? 'loading' : 'idle',
  )
  useEffect(() => {
    if (!enabled) return
    if (advancedGrammarReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus('ready')
      return
    }
    let live = true
    setStatus('loading')
    loadAdvancedGrammarCatalog().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [enabled])
  return status
}

export function loadSynonymCatalog() {
  synonymLoading ??= fetch('/data/synonyms.json').then(async response => {
    if (!response.ok) throw new Error('Synonym catalog unavailable')
    const file: SynonymCatalogFile = await response.json()
    synonymClusters.clear()
    wordToSynonymClusters.clear()
    for (const [id, cluster] of Object.entries(file.clusters ?? {})) {
      synonymClusters.set(id, cluster)
    }
    for (const [wordId, ids] of Object.entries(file.wordToClusters ?? {})) {
      wordToSynonymClusters.set(wordId, ids)
    }
    synonymReady = true
  }).catch(error => {
    synonymLoading = undefined
    throw error
  })
  return synonymLoading
}

export function getSynonymClusters(entryId: string): SynonymCluster[] {
  const ids = wordToSynonymClusters.get(entryId)
  if (!ids?.length) return []
  return ids.map(id => synonymClusters.get(id)).filter((c): c is SynonymCluster => Boolean(c))
}

export function useSynonymCatalog(enabled = true) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'failed'>(
    synonymReady ? 'ready' : enabled ? 'loading' : 'idle',
  )

  useEffect(() => {
    if (!enabled || synonymReady) return
    let live = true
    loadSynonymCatalog().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [enabled])

  return status
}
