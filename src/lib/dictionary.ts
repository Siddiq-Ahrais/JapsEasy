import { useEffect, useState } from 'react'
import type { DictEntry, DictFilter, DictionaryFile } from '../types/dictionary'

const entries = new Map<string, DictEntry>()
const surfaces = new Map<string, DictEntry>()
const index: { entry: DictEntry, text: string }[] = []
let loading: Promise<void> | undefined

// Fold full-width forms and katakana so either kana keyboard works.
function normalize(value: string) {
  return value.normalize('NFKC').trim().toLowerCase()
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
}

export function loadDictionary() {
  loading ??= fetch('/data/dictionary.json').then(async response => {
    if (!response.ok) throw new Error('Dictionary unavailable')
    const file: DictionaryFile = await response.json()
    for (const entry of Object.values(file.entries)) {
      entries.set(entry.id, entry)
      surfaces.set(normalize(entry.surface), entry)
      surfaces.set(normalize(entry.reading), entry)
      index.push({ entry, text: normalize([
        entry.surface, entry.reading, entry.romaji, entry.gloss_en, entry.gloss_id,
      ].join('\n')) })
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
  return index.filter(({ entry, text }) => {
    const tag = entry.register_note.tag
    return text.includes(term) && (filter === 'all' || filter === entry.jlpt ||
      (filter === 'casual' && (tag === 'casual' || tag === 'anime-caution')) ||
      (filter === 'polite' && (tag === 'polite' || tag === 'keigo')))
  }).map(row => row.entry)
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
