import { describe, expect, it, vi } from 'vitest'
import { ALL_LESSONS } from '../src/data/lessons'
import {
  buildReadingSteps,
  classifyJapaneseChar,
  countReadingMorae,
  getUnitReadingState,
  isParticleToken,
  splitPlainTextToUnits,
  splitTokenToUnits,
} from '../src/lib/japaneseScript'
import { audioRates, numericAudioRates } from '../src/lib/storage'
import { calcShadowWindowMs, createSpeechProgressTracker } from '../src/lib/tts'

describe('Japanese 8-variant script classification', () => {
  it('classifies Kanji, Hiragana, Dakuten, Katakana, Komoji/Long, and Punctuation accurately', () => {
    expect(classifyJapaneseChar('来')).toBe('kanji')
    expect(classifyJapaneseChar('願')).toBe('kanji')
    expect(classifyJapaneseChar('々')).toBe('kanji')
    expect(classifyJapaneseChar('は')).toBe('hiragana')
    expect(classifyJapaneseChar('め')).toBe('hiragana')
    expect(classifyJapaneseChar('じ')).toBe('dakuten')
    expect(classifyJapaneseChar('で')).toBe('dakuten')
    expect(classifyJapaneseChar('ぱ')).toBe('dakuten')
    expect(classifyJapaneseChar('ア')).toBe('katakana')
    expect(classifyJapaneseChar('デ')).toBe('katakana')
    expect(classifyJapaneseChar('ィ')).toBe('komoji')
    expect(classifyJapaneseChar('ゃ')).toBe('komoji')
    expect(classifyJapaneseChar('っ')).toBe('komoji')
    expect(classifyJapaneseChar('ッ')).toBe('komoji')
    expect(classifyJapaneseChar('ー')).toBe('komoji')
    expect(classifyJapaneseChar('。')).toBe('punct')
    expect(classifyJapaneseChar('、')).toBe('punct')
  })

  it('identifies standalone Japanese particles without false positives on full words', () => {
    expect(isParticleToken({ surface: 'から' })).toBe(true)
    expect(isParticleToken({ surface: 'は' })).toBe(true)
    expect(isParticleToken({ surface: 'を' })).toBe(true)
    expect(isParticleToken({ surface: 'まで' })).toBe(true)
    expect(isParticleToken({ surface: 'はじめまして' })).toBe(false)
    expect(isParticleToken({ surface: 'です' })).toBe(false)
    expect(isParticleToken({ surface: 'アンディ' })).toBe(false)
    expect(isParticleToken({ surface: '。', isPunctuation: true })).toBe(false)
  })

  it('splits N5-01 turn 1 into exact 8-variant units with matching UTF-16 offsets', () => {
    const line = ALL_LESSONS[0].turns[0].dualRegister.teineigo
    let offset = 0
    const allUnits = line.tokens.flatMap(token => {
      const units = splitTokenToUnits(token, offset, true)
      offset += token.surface.length
      return units
    })

    expect(allUnits.map(u => u.text).join('')).toBe(line.text_ja)
    expect(allUnits[0]).toMatchObject({ text: 'は', variant: 'hiragana', start: 0, end: 1 })
    expect(allUnits[1]).toMatchObject({ text: 'じ', variant: 'dakuten', start: 1, end: 2 })
    expect(allUnits.find(u => u.text === 'ィ')).toMatchObject({ variant: 'komoji' })
    expect(allUnits.find(u => u.text === 'か')).toMatchObject({ variant: 'particle' })
    expect(allUnits.find(u => u.text === '来')).toMatchObject({ variant: 'kanji', rt: 'き' })
    expect(allUnits.find(u => u.text === '願')).toMatchObject({ variant: 'kanji', rt: 'ねが' })
    expect(allUnits.find(u => u.text === '。')).toMatchObject({ variant: 'punct' })
  })

  it('keeps contiguous zero-gap UTF-16 offsets across all 16 lessons and both registers', () => {
    for (const lesson of ALL_LESSONS) {
      for (const turn of lesson.turns) {
        for (const variant of [turn.dualRegister.teineigo, turn.dualRegister.futsuukei]) {
          for (const furigana of [true, false]) {
            let offset = 0
            let expectedStart = 0
            for (const token of variant.tokens) {
              const units = splitTokenToUnits(token, offset, furigana)
              for (const unit of units) {
                expect(unit.start).toBe(expectedStart)
                expect(unit.end).toBe(unit.start + unit.text.length)
                expectedStart = unit.end
              }
              offset += token.surface.length
            }
            expect(expectedStart).toBe(variant.text_ja.length)
          }
        }
      }
    }
  })

  it('splits plain untokenized Japanese text cleanly for Step 3 Roleplay', () => {
    const units = splitPlainTextToUnits('コーヒーをお願いします。')
    expect(units.map(u => u.text).join('')).toBe('コーヒーをお願いします。')
    expect(units[0].variant).toBe('katakana') // コ
    expect(units[1].variant).toBe('komoji') // ー
    expect(units[4].variant).toBe('hiragana') // を (plain untokenized text keeps safe char classification)
    expect(units[6].variant).toBe('kanji') // 願
    expect(units.at(-1)?.variant).toBe('punct')
  })
})

describe('Mora reading steps and hybrid TTS tracker', () => {
  it('groups kana + yōon komoji (ディ) into 1 mora and weights kanji by furigana morae', () => {
    expect(countReadingMorae('ねが')).toBe(2)
    expect(countReadingMorae('とうきょう')).toBe(4)
    expect(countReadingMorae('がっこう')).toBe(4)

    const line = ALL_LESSONS[0].turns[0].dualRegister.teineigo
    const steps = buildReadingSteps(line.text_ja, line.tokens)
    const diStep = steps.find(s => line.text_ja.slice(s.start, s.end) === 'ディ')
    expect(diStep).toBeDefined()
    expect(diStep?.weight).toBe(1)

    const negaiKanji = steps.find(s => line.text_ja.slice(s.start, s.end) === '願')
    expect(negaiKanji?.weight).toBe(2)

    const period = steps.find(s => line.text_ja.slice(s.start, s.end) === '。')
    expect(period?.isPause).toBe(true)
  })

  it('tracks active, past, unread, and skips punctuation highlight', () => {
    const active = getUnitReadingState({ start: 2, end: 3, variant: 'kanji' }, { start: 2, end: 3 })
    const past = getUnitReadingState({ start: 0, end: 1, variant: 'hiragana' }, { start: 2, end: 3 })
    const unread = getUnitReadingState({ start: 4, end: 5, variant: 'katakana' }, { start: 2, end: 3 })
    const punct = getUnitReadingState({ start: 2, end: 3, variant: 'punct' }, { start: 2, end: 3 })
    const pauseZeroWidth = getUnitReadingState({ start: 0, end: 1, variant: 'hiragana' }, { start: 3, end: 3 })

    expect(active).toBe('active')
    expect(past).toBe('past')
    expect(unread).toBe('unread')
    expect(punct).toBe('past')
    expect(pauseZeroWidth).toBe('past')
  })

  it('advances slower at 0.3x/0.5x, honors pause/resume, re-syncs on boundary, and resets on stop', () => {
    vi.useFakeTimers()
    try {
      const line = ALL_LESSONS[0].turns[0].dualRegister.teineigo
      const slowEvents: Array<{ start: number, end: number } | null> = []
      const fastEvents: Array<{ start: number, end: number } | null> = []

      const slowTracker = createSpeechProgressTracker(line.text_ja, 0.3, {
        tokens: line.tokens,
        onProgress: range => slowEvents.push(range),
      })
      const fastTracker = createSpeechProgressTracker(line.text_ja, 1.0, {
        tokens: line.tokens,
        onProgress: range => fastEvents.push(range),
      })

      slowTracker.start()
      fastTracker.start()
      vi.advanceTimersByTime(600)

      // At 1.0x (~152ms/mora), 600ms advances several steps; at 0.3x (~507ms/mora), only 1-2 steps.
      expect(fastEvents.length).toBeGreaterThan(slowEvents.length)

      // Pause freezes progression cleanly.
      const countBeforePause = slowEvents.length
      slowTracker.pause()
      vi.advanceTimersByTime(2000)
      expect(slowEvents.length).toBe(countBeforePause)

      // Resume continues progression.
      slowTracker.resume()
      vi.advanceTimersByTime(1000)
      expect(slowEvents.length).toBeGreaterThan(countBeforePause)

      // Explicit boundary jumps accurately to "アンディ" (index 7, len 4) and sub-steps inside it.
      slowTracker.handleBoundary(7, 4)
      expect(slowEvents.at(-1)).toEqual({ start: 7, end: 8 }) // 'ア'
      vi.advanceTimersByTime(650)
      expect(slowEvents.at(-1)).toEqual({ start: 8, end: 9 }) // 'ン'

      // Stop clears timer and emits null.
      slowTracker.stop()
      fastTracker.stop()
      expect(slowEvents.at(-1)).toBeNull()
      expect(fastEvents.at(-1)).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('exposes 0.3x and 0.5x rates and scales shadowing speaking window for slow playback', () => {
    expect(audioRates).toContain('0.3')
    expect(audioRates).toContain('0.5')
    expect(numericAudioRates).toContain(0.3)
    expect(numericAudioRates).toContain(0.5)

    // Slow speeds must not clip long lines to the 1.0x 8.5s cap.
    expect(calcShadowWindowMs(35, 1.0)).toBe(6075)
    expect(calcShadowWindowMs(35, 0.5)).toBe(12150)
    expect(calcShadowWindowMs(35, 0.3)).toBeGreaterThan(18000)
  })
})
