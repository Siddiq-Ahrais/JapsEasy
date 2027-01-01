import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { ALL_LESSONS } from '../src/data/lessons'
import { evaluateJapaneseSpeech } from '../src/lib/stt'
import { PLACEMENT_QUESTIONS } from '../src/data/placement'
import { ROADMAP_MODULES } from '../src/data/roadmap'
import {
  loadDictionary,
  loadGrammarCatalog,
  loadKanjiCatalog,
  searchDictionary,
  searchGrammar,
  searchKanji,
} from '../src/lib/dictionary'
import type { DictionaryFile, GrammarCatalogFile, KanjiCatalogFile } from '../src/types/dictionary'

const rawDict = readFileSync('public/data/dictionary.json')
const dictFile: DictionaryFile = JSON.parse(rawDict.toString())

const rawKanji = readFileSync('public/data/kanji.json')
const kanjiFile: KanjiCatalogFile = JSON.parse(rawKanji.toString())

const rawGrammar = readFileSync('public/data/grammar.json')
const grammarFile: GrammarCatalogFile = JSON.parse(rawGrammar.toString())

it('keeps both registers aligned, preserves all 61 lesson dictionary IDs, and ships full JLPT N5-N3 datasets', () => {
  expect(rawDict.length).toBeLessThan(25 * 1024 * 1024)
  expect(rawKanji.length).toBeLessThan(25 * 1024 * 1024)
  expect(rawGrammar.length).toBeLessThan(25 * 1024 * 1024)

  const allEntries = Object.values(dictFile.entries)
  expect(allEntries.length).toBeGreaterThanOrEqual(2962)
  expect(dictFile.totalEntries).toBe(allEntries.length)
  expect(kanjiFile.entries).toHaveLength(640)
  expect(grammarFile.entries).toHaveLength(280)
  expect(ALL_LESSONS).toHaveLength(16)

  const used = new Set<string>()
  for (const lesson of ALL_LESSONS) {
    for (const { dualRegister } of lesson.turns) {
      for (const line of [dualRegister.teineigo, dualRegister.futsuukei]) {
        expect(line.tokens.map(token => token.surface).join('')).toBe(line.text_ja)
        expect(line.ruby_segments.map(segment => segment.base).join('')).toBe(line.text_ja)
        for (const { dictId } of line.tokens) {
          if (dictId === null) continue
          expect(dictFile.entries[dictId]?.id).toBe(dictId)
          used.add(dictId)
        }
      }
    }
  }
  expect(used.size).toBe(61)
  const curatedEntries = allEntries.filter(entry => entry.source === 'japseasy')
  expect(new Set(curatedEntries.map(entry => entry.id))).toEqual(used)

  // Every kanji and grammar entry ships both English and Indonesian meanings.
  expect(kanjiFile.entries.every(k => k.meaning_en.trim().length > 0 && k.meaning_id.trim().length > 0)).toBe(true)
  expect(grammarFile.entries.every(g => g.meaning_en.trim().length > 0 && g.meaning_id.trim().length > 0)).toBe(true)
})

it('includes placement and both roadmap tracks', () => {
  expect(PLACEMENT_QUESTIONS).toHaveLength(6)
  expect(ROADMAP_MODULES).toHaveLength(8)
  for (const level of ['N2', 'N1']) expect(ROADMAP_MODULES.filter(m => m.jlpt_level === level)).toHaveLength(4)
})

it('loads dictionary, kanji, and grammar once and searches readings, glosses, registers, and levels locally', async () => {
  const fetchFile = vi.fn(async (input: string | URL) => {
    const url = String(input)
    if (url.includes('kanji.json')) return new Response(rawKanji.toString())
    if (url.includes('grammar.json')) return new Response(rawGrammar.toString())
    return new Response(rawDict.toString())
  })
  vi.stubGlobal('fetch', fetchFile)
  try {
    await Promise.all([loadDictionary(), loadDictionary()])
    expect(fetchFile).toHaveBeenCalledTimes(1)
    expect(searchDictionary('')).toHaveLength(Object.keys(dictFile.entries).length)
    expect(searchDictionary('', 'lesson')).toHaveLength(61)
    expect(evaluateJapaneseSpeech('お橋もください', 'お箸もください。', 'おはしもください')).toEqual({
      score: 100, rating: 'great', bestTranscript: 'お橋もください',
    })
    expect(evaluateJapaneseSpeech('雨です', '飴です', 'あめです').score).toBe(100)

    const entry = dictFile.entries.w_sumimasen
    for (const q of ['スミマセン', 'SUMIMASEN', entry.gloss_en, entry.gloss_id]) {
      expect(searchDictionary(q, 'N5')).toContainEqual(entry)
    }
    for (const level of ['N5', 'N4', 'N3'] as const) {
      expect(searchDictionary('', level)).toEqual(Object.values(dictFile.entries).filter(e => e.jlpt === level))
    }
    expect(searchDictionary('', 'casual')).toEqual(Object.values(dictFile.entries).filter(e =>
      ['casual', 'anime-caution'].includes(e.register_note.tag)))
    expect(searchDictionary('', 'polite')).toEqual(Object.values(dictFile.entries).filter(e =>
      ['polite', 'keigo'].includes(e.register_note.tag)))

    await Promise.all([loadKanjiCatalog(), loadKanjiCatalog()])
    expect(searchKanji('', 'all')).toHaveLength(640)
    expect(searchKanji('', 'N5')).toHaveLength(84)
    expect(searchKanji('', 'N4')).toHaveLength(169)
    expect(searchKanji('', 'N3')).toHaveLength(387)
    expect(searchKanji('日', 'N5')[0]?.char).toBe('日')

    await Promise.all([loadGrammarCatalog(), loadGrammarCatalog()])
    expect(searchGrammar('', 'all')).toHaveLength(280)
    expect(searchGrammar('', 'N5')).toHaveLength(81)
    expect(searchGrammar('', 'N4')).toHaveLength(98)
    expect(searchGrammar('', 'N3')).toHaveLength(101)
    expect(searchGrammar('てもいい', 'N5').some(g => g.id === 'te-mo-ii')).toBe(true)
  } finally {
    vi.unstubAllGlobals()
  }
})
