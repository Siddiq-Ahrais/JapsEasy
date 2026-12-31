import { describe, expect, it, vi } from 'vitest'
import {
  evaluateJapaneseSpeech,
  isSttSupported,
  normalizeJapaneseForSpeech,
  startJapaneseListening,
} from '../src/lib/stt'

describe('Japanese Web Speech voice detection helpers', () => {
  it('normalizes katakana, full-width symbols, and punctuation consistently', () => {
    expect(normalizeJapaneseForSpeech('スミマセン！')).toBe('すみません')
    expect(normalizeJapaneseForSpeech('お　弁　当。')).toBe('お弁当')
    expect(normalizeJapaneseForSpeech('コーヒーをお願いします！')).toBe('こひをお願いします')
  })

  it('evaluates spoken transcripts against both surface and reading', () => {
    const exactSurface = evaluateJapaneseSpeech('お弁当をお願いします', 'お弁当をお願いします。', 'おべんとうをおねがいします')
    expect(exactSurface.score).toBe(100)
    expect(exactSurface.rating).toBe('great')

    const kanaMatch = evaluateJapaneseSpeech('おべんとうをおねがいします', 'お弁当をお願いします。', 'おべんとうをおねがいします')
    expect(kanaMatch.score).toBe(100)
    expect(kanaMatch.rating).toBe('great')

    const bestOfAlternatives = evaluateJapaneseSpeech(
      ['お勉強をお願いします', 'お弁当をお願いします'],
      'お弁当をお願いします。',
      'おべんとうをおねがいします',
    )
    expect(bestOfAlternatives.score).toBe(100)
    expect(bestOfAlternatives.bestTranscript).toBe('お弁当をお願いします')

    const partial = evaluateJapaneseSpeech('すみません、おねがい', 'すみません、これをお願いします。', 'すみませんこれをおねがいします')
    expect(partial.score).toBeGreaterThanOrEqual(50)
    expect(partial.rating).toBe('close')

    const unrelated = evaluateJapaneseSpeech('ありがとう', '渋谷行きの電車ですか。', 'しぶやいきのでんしゃですか')
    expect(unrelated.score).toBeLessThan(50)
    expect(unrelated.rating).toBe('retry')
  })

  it('reports unsupported cleanly when SpeechRecognition is absent', () => {
    expect(isSttSupported()).toBe(false)
    const onError = vi.fn()
    const session = startJapaneseListening({ onError })
    expect(session).toBeNull()
    expect(onError).toHaveBeenCalledWith('unsupported')
  })

  it('streams interim and final results through webkitSpeechRecognition and cleans up on stop', () => {
    const startSpy = vi.fn()
    const stopSpy = vi.fn()
    const abortSpy = vi.fn()
    const instance: {
      lang: string
      continuous: boolean
      interimResults: boolean
      maxAlternatives: number
      onstart: (() => void) | null
      onresult: ((event: unknown) => void) | null
      onerror: ((event: unknown) => void) | null
      onend: (() => void) | null
      start: () => void
      stop: () => void
      abort: () => void
    } = {
      lang: '',
      continuous: false,
      interimResults: false,
      maxAlternatives: 1,
      onstart: null,
      onresult: null,
      onerror: null,
      onend: null,
      start: startSpy,
      stop: stopSpy,
      abort: abortSpy,
    }

    function MockRecognition() {
      return instance
    }

    vi.stubGlobal('window', { webkitSpeechRecognition: MockRecognition })
    try {
      expect(isSttSupported()).toBe(true)
      const onStart = vi.fn()
      const onInterim = vi.fn()
      const onResult = vi.fn()
      const onEnd = vi.fn()

      const session = startJapaneseListening({ onStart, onInterim, onResult, onEnd })
      expect(session).not.toBeNull()
      expect(startSpy).toHaveBeenCalledTimes(1)
      expect(instance.lang).toBe('ja-JP')
      expect(instance.interimResults).toBe(true)

      instance.onstart?.()
      expect(onStart).toHaveBeenCalledTimes(1)

      instance.onresult?.({
        resultIndex: 0,
        results: [
          Object.assign([{ transcript: 'すみま', confidence: 0.7 }], { isFinal: false }),
        ],
      })
      expect(onInterim).toHaveBeenCalledWith('すみま', ['すみま'])

      instance.onresult?.({
        resultIndex: 0,
        results: [
          Object.assign(
            [{ transcript: 'すみません', confidence: 0.96 }, { transcript: '済みません', confidence: 0.8 }],
            { isFinal: true },
          ),
        ],
      })
      expect(onResult).toHaveBeenCalledWith('すみません', ['すみません', '済みません'])

      session?.stop()
      expect(stopSpy).toHaveBeenCalledTimes(1)
      instance.onend?.()
      expect(onEnd).toHaveBeenCalledTimes(1)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
