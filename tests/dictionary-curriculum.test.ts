import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { ALL_LESSONS } from '../src/data/lessons'
import { PLACEMENT_QUESTIONS } from '../src/data/placement'
import { ROADMAP_MODULES } from '../src/data/roadmap'
import { loadDictionary, searchDictionary } from '../src/lib/dictionary'
import type { DictionaryFile } from '../src/types/dictionary'

const raw = readFileSync('public/data/dictionary.json')
const file: DictionaryFile = JSON.parse(raw.toString())

it('keeps both registers aligned and covers all 61 dictionary IDs', () => {
  expect(raw.length).toBeLessThan(25 * 1024 * 1024)
  expect(Object.keys(file.entries)).toHaveLength(61)
  expect(ALL_LESSONS).toHaveLength(16)
  const used = new Set<string>()
  for (const lesson of ALL_LESSONS) {
    for (const { dualRegister } of lesson.turns) {
      for (const line of [dualRegister.teineigo, dualRegister.futsuukei]) {
        expect(line.tokens.map(token => token.surface).join('')).toBe(line.text_ja)
        expect(line.ruby_segments.map(segment => segment.base).join('')).toBe(line.text_ja)
        for (const { dictId } of line.tokens) {
          if (dictId === null) continue
          expect(file.entries[dictId]?.id).toBe(dictId)
          used.add(dictId)
        }
      }
    }
  }
  expect(used).toEqual(new Set(Object.keys(file.entries)))
})

it('includes placement and both roadmap tracks', () => {
  expect(PLACEMENT_QUESTIONS).toHaveLength(6)
  expect(ROADMAP_MODULES).toHaveLength(8)
  for (const level of ['N2', 'N1']) expect(ROADMAP_MODULES.filter(m => m.jlpt_level === level)).toHaveLength(4)
})

it('loads once and searches readings, glosses, registers and levels locally', async () => {
  const fetchFile = vi.fn(async () => new Response(raw.toString()))
  vi.stubGlobal('fetch', fetchFile)
  try {
    await Promise.all([loadDictionary(), loadDictionary()])
    expect(fetchFile).toHaveBeenCalledTimes(1)
    expect(searchDictionary('')).toHaveLength(61)
    const entry = file.entries.w_sumimasen
    for (const q of ['スミマセン', 'SUMIMASEN', entry.gloss_en, entry.gloss_id]) {
      expect(searchDictionary(q, 'N5')).toContainEqual(entry)
    }
    for (const level of ['N5', 'N4', 'N3'] as const) {
      expect(searchDictionary('', level)).toEqual(Object.values(file.entries).filter(e => e.jlpt === level))
    }
    expect(searchDictionary('', 'casual')).toEqual(Object.values(file.entries).filter(e =>
      ['casual', 'anime-caution'].includes(e.register_note.tag)))
    expect(searchDictionary('', 'polite')).toEqual(Object.values(file.entries).filter(e =>
      ['polite', 'keigo'].includes(e.register_note.tag)))
  } finally { vi.unstubAllGlobals() }
})
