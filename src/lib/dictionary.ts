import { useEffect, useState } from 'react'
import type {
  DictEntry,
  DictFilter,
  DictionaryFile,
  GrammarCatalogFile,
  GrammarEntry,
  KanjiCatalogEntry,
  KanjiCatalogFile,
} from '../types/dictionary'

const entries = new Map<string, DictEntry>()
const surfaces = new Map<string, DictEntry>()
const index: { entry: DictEntry, exact: string[], text: string }[] = []
let loading: Promise<void> | undefined

const kanjiIndex: { entry: KanjiCatalogEntry, text: string }[] = []
let kanjiLoading: Promise<void> | undefined

const grammarIndex: { entry: GrammarEntry, text: string }[] = []
let grammarLoading: Promise<void> | undefined

// Fold full-width forms and katakana so either kana keyboard works.
function normalize(value: string) {
  return value.normalize('NFKC').trim().toLowerCase()
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
}

export function loadDictionary() {
  loading ??= fetch('/data/dictionary.json').then(async response => {
    if (!response.ok) throw new Error('Dictionary unavailable')
    const file: DictionaryFile = await response.json()
    entries.clear()
    surfaces.clear()
    index.length = 0
    for (const entry of Object.values(file.entries)) {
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
  }).catch(error => {
    loading = undefined
    throw error
  })
  return loading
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

export function useDictionary() {
  const [status, setStatus] = useState(entries.size ? 'ready' : 'loading')
  useEffect(() => {
    let live = true
    loadDictionary().then(() => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') })
    return () => { live = false }
  }, [])
  return status
}

export function loadKanjiCatalog() {
  kanjiLoading ??= fetch('/data/kanji.json').then(async response => {
    if (!response.ok) throw new Error('Kanji catalog unavailable')
    const file: KanjiCatalogFile = await response.json()
    kanjiIndex.length = 0
    for (const entry of file.entries) {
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
  }).catch(error => {
    kanjiLoading = undefined
    throw error
  })
  return kanjiLoading
}

export function searchKanji(query: string, level: 'all' | 'N5' | 'N4' | 'N3' = 'all') {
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

export function useKanjiCatalog(enabled = true) {
  const [status, setStatus] = useState(kanjiIndex.length ? 'ready' : 'loading')
  useEffect(() => {
    if (!enabled) return
    let live = true
    loadKanjiCatalog().then(() => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') })
    return () => { live = false }
  }, [enabled])
  return status
}

export function loadGrammarCatalog() {
  grammarLoading ??= fetch('/data/grammar.json').then(async response => {
    if (!response.ok) throw new Error('Grammar catalog unavailable')
    const file: GrammarCatalogFile = await response.json()
    grammarIndex.length = 0
    for (const entry of file.entries) {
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
  }).catch(error => {
    grammarLoading = undefined
    throw error
  })
  return grammarLoading
}

export function searchGrammar(query: string, level: 'all' | 'N5' | 'N4' | 'N3' = 'all') {
  const term = normalize(query)
  return grammarIndex
    .filter(({ entry, text }) => (level === 'all' || entry.jlpt === level) && (!term || text.includes(term)))
    .map(row => row.entry)
}

export function useGrammarCatalog(enabled = true) {
  const [status, setStatus] = useState(grammarIndex.length ? 'ready' : 'loading')
  useEffect(() => {
    if (!enabled) return
    let live = true
    loadGrammarCatalog().then(() => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') })
    return () => { live = false }
  }, [enabled])
  return status
}
