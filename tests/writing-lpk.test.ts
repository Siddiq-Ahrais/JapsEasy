import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { EVERYDAY_OBJECTS_50 } from '../src/data/dailyObjects'
import { HIRAGANA_ENTRIES, KATAKANA_ENTRIES } from '../src/data/kana'
import { N5_LESSONS } from '../src/data/lessons/n5'
import {
  evaluateDrawnStrokes,
  extractPathEndpoints,
  extractPathStart,
  type StrokeCatalogFile,
} from '../src/lib/strokes'
import type { KanjiCatalogFile } from '../src/types/dictionary'

const strokeFile: StrokeCatalogFile = JSON.parse(readFileSync('public/data/strokes.json', 'utf8'))
const strokeN21File: StrokeCatalogFile = JSON.parse(readFileSync('public/data/strokes-n2-n1.json', 'utf8'))
const kanjiFile: KanjiCatalogFile = JSON.parse(readFileSync('public/data/kanji.json', 'utf8'))
const kanjiN21File: KanjiCatalogFile = JSON.parse(readFileSync('public/data/kanji-n2-n1.json', 'utf8'))

describe('Kana, KanjiVG stroke order catalog, and drawing evaluator', () => {
  it('covers all 71 Hiragana, 71 Katakana, and 640 N5-N3 Kanji with valid KanjiVG stroke paths', () => {
    expect(HIRAGANA_ENTRIES).toHaveLength(71)
    expect(KATAKANA_ENTRIES).toHaveLength(71)
    expect(strokeFile.totalEntries).toBe(782)

    for (const k of [...HIRAGANA_ENTRIES, ...KATAKANA_ENTRIES]) {
      const paths = strokeFile.strokes[k.char]
      expect(paths, `Missing stroke paths for kana ${k.char}`).toBeDefined()
      expect(paths.length).toBeGreaterThan(0)
    }

    for (const k of kanjiFile.entries) {
      const paths = strokeFile.strokes[k.char]
      expect(paths, `Missing stroke paths for kanji ${k.char}`).toBeDefined()
      expect(paths.length).toBeGreaterThan(0)
    }

    expect(strokeN21File.totalEntries).toBe(1743)
    for (const k of kanjiN21File.entries) {
      const paths = strokeN21File.strokes[k.char]
      expect(paths, `Missing N2-N1 stroke paths for kanji ${k.char}`).toBeDefined()
      expect(paths.length).toBeGreaterThan(0)
    }
  })

  it('extracts start/end anchors and scores accurate vs mismatched user drawings', () => {
    const ichi = strokeFile.strokes['一']
    expect(ichi).toHaveLength(1)
    const start = extractPathStart(ichi[0])
    const endpoints = extractPathEndpoints(ichi[0])
    expect(start.x).toBeGreaterThan(0)
    expect(endpoints.end.x).toBeGreaterThan(endpoints.start.x)

    const exact = evaluateDrawnStrokes([[endpoints.start, endpoints.end]], ichi)
    expect(exact.score).toBeGreaterThanOrEqual(90)
    expect(exact.rating).toBe('great')

    const wrongCount = evaluateDrawnStrokes(
      [[endpoints.start, endpoints.end], [{ x: 10, y: 90 }, { x: 90, y: 90 }]],
      ichi,
    )
    expect(wrongCount.drawnCount).toBe(2)
    expect(wrongCount.expectedCount).toBe(1)
    expect(wrongCount.rating).not.toBe('great')

    const reversed = evaluateDrawnStrokes([[endpoints.end, endpoints.start]], ichi)
    expect(reversed.score).toBeLessThan(exact.score)
  })
})

describe('LPK 50 everyday objects pack & N5 grammar level hygiene', () => {
  it('provides exactly 50 unique everyday object words with N5 example sentences in EN and ID', () => {
    expect(EVERYDAY_OBJECTS_50).toHaveLength(50)
    const surfaces = new Set(EVERYDAY_OBJECTS_50.map(w => w.surface))
    expect(surfaces.size).toBe(50)
    expect(surfaces.has('ドア')).toBe(true)
    expect(surfaces.has('戸棚')).toBe(true)
    expect(surfaces.has('タンス')).toBe(true)
    expect(surfaces.has('窓')).toBe(true)
    expect(surfaces.has('机')).toBe(true)
    for (const item of EVERYDAY_OBJECTS_50) {
      expect(item.meaning_id.trim().length).toBeGreaterThan(0)
      expect(item.meaning_en.trim().length).toBeGreaterThan(0)
      expect(item.example_ja.trim().length).toBeGreaterThan(0)
      expect(item.example_id.trim().length).toBeGreaterThan(0)
      expect(item.example_en.trim().length).toBeGreaterThan(0)
    }
  })

  it('keeps N5 dialogs free of N4/N3 grammar leaks caught during learner QA', () => {
    const n501 = N5_LESSONS.find(l => l.id === 'n5-01')!
    const n503 = N5_LESSONS.find(l => l.id === 'n5-03')!
    const n504 = N5_LESSONS.find(l => l.id === 'n5-04')!
    const n505 = N5_LESSONS.find(l => l.id === 'n5-05')!
    const n506 = N5_LESSONS.find(l => l.id === 'n5-06')!

    const allText = (lesson: typeof n501) =>
      lesson.turns.map(t => t.dualRegister.teineigo.text_ja + ' ' + t.dualRegister.futsuukei.text_ja).join('\n')

    expect(allText(n501)).not.toContain('勉強中')
    expect(allText(n501)).toContain('勉強しています')
    expect(allText(n503)).not.toContain('いただけますか')
    expect(allText(n503)).not.toContain('ご利用ですか')
    expect(allText(n503)).not.toContain('払えますか')
    expect(allText(n503)).toContain('払うことができますか')
    expect(allText(n504)).not.toContain('字幕なしで')
    expect(allText(n505)).not.toContain('乗り換えなしで')
    expect(allText(n506)).not.toContain('日曜日なら')
  })
})
