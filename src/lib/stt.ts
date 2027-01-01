import { lookupBySurface } from './dictionary'

export type SttErrorCode =
  | 'unsupported'
  | 'not-allowed'
  | 'no-speech'
  | 'audio-capture'
  | 'network'
  | 'aborted'
  | 'unknown'

export interface SpeechMatchResult {
  score: number
  rating: 'great' | 'close' | 'retry'
  bestTranscript: string
}

interface SpeechRecognitionAlternativeLike {
  transcript: string
  confidence: number
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean
  readonly length: number
  [index: number]: SpeechRecognitionAlternativeLike
}

interface SpeechRecognitionResultListLike {
  readonly length: number
  [index: number]: SpeechRecognitionResultLike
}

interface SpeechRecognitionEventLike {
  readonly resultIndex: number
  readonly results: SpeechRecognitionResultListLike
}

interface SpeechRecognitionErrorEventLike {
  readonly error?: string
}

interface SpeechRecognitionLike {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  onstart: (() => void) | null
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const host = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null
}

export function isSttSupported(): boolean {
  return getRecognitionCtor() !== null
}

export function normalizeJapaneseForSpeech(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 96))
    .replace(/[\s\p{P}\p{S}。、！？「」『』（）・…〜～ー]+/gu, '')
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  const prev = new Array<number>(b.length + 1)
  const curr = new Array<number>(b.length + 1)
  for (let j = 0; j <= b.length; j++) prev[j] = j
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i
    const ca = a.charCodeAt(i - 1)
    for (let j = 1; j <= b.length; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost)
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j]
  }
  return prev[b.length]
}

function pairSimilarity(spoken: string, expected: string): number {
  const a = normalizeJapaneseForSpeech(spoken)
  const b = normalizeJapaneseForSpeech(expected)
  if (!a || !b) return 0
  if (a === b) return 100
  const maxLen = Math.max(a.length, b.length)
  const dist = levenshtein(a, b)
  return Math.max(0, Math.min(100, Math.round((1 - dist / maxLen) * 100)))
}

// A recognizer can choose a different kanji for the same sound. Use only
// readings already available offline and keep the original transcript for display.
function speechReading(text: string) {
  return text.replace(/[\p{Script=Han}々]+/gu, word => {
    const entry = lookupBySurface(word)
    if (entry?.reading) return entry.reading
    const polite = lookupBySurface('お' + word)?.reading
    return polite?.startsWith('お') ? polite.slice(1) : word
  })
}

export function evaluateJapaneseSpeech(
  transcripts: string | string[],
  expectedSurface: string,
  expectedReading?: string,
): SpeechMatchResult {
  const list = (Array.isArray(transcripts) ? transcripts : [transcripts])
    .map(item => item.trim())
    .filter(Boolean)
  if (!list.length) return { score: 0, rating: 'retry', bestTranscript: '' }

  const reading = expectedReading || speechReading(expectedSurface)
  let bestScore = -1
  let bestTranscript = list[0]

  for (const candidate of list) {
    const score = Math.max(
      pairSimilarity(candidate, expectedSurface),
      pairSimilarity(candidate, reading),
      pairSimilarity(speechReading(candidate), reading),
    )
    if (score > bestScore) {
      bestScore = score
      bestTranscript = candidate
    }
  }

  const score = Math.max(0, bestScore)
  const rating: SpeechMatchResult['rating'] =
    score >= 80 ? 'great' : score >= 50 ? 'close' : 'retry'
  return { score, rating, bestTranscript }
}

function mapErrorCode(raw?: string): SttErrorCode {
  switch (raw) {
    case 'not-allowed':
      return 'not-allowed'
    case 'service-not-allowed':
    case 'language-not-supported':
      return 'unsupported'
    case 'no-speech':
      return 'no-speech'
    case 'audio-capture':
      return 'audio-capture'
    case 'network':
      return 'network'
    case 'aborted':
      return 'aborted'
    default:
      return 'unknown'
  }
}

export interface ListenOptions {
  lang?: string
  interimResults?: boolean
  continuous?: boolean
  maxAlternatives?: number
  onStart?: () => void
  onInterim?: (transcript: string, alternatives: string[]) => void
  onResult?: (transcript: string, alternatives: string[]) => void
  onError?: (code: SttErrorCode) => void
  onEnd?: () => void
}

export interface ListeningSession {
  stop: () => void
  abort: () => void
}

export function startJapaneseListening(options: ListenOptions = {}): ListeningSession | null {
  const Ctor = getRecognitionCtor()
  if (!Ctor) {
    options.onError?.('unsupported')
    return null
  }

  let recognition: SpeechRecognitionLike
  try {
    recognition = new Ctor()
  } catch {
    options.onError?.('unsupported')
    return null
  }
  recognition.lang = options.lang ?? 'ja-JP'
  recognition.continuous = options.continuous ?? false
  recognition.interimResults = options.interimResults ?? true
  recognition.maxAlternatives = options.maxAlternatives ?? 3

  let closed = false
  let deliveredFinal = false
  let lastInterim = ''
  let lastAlternatives: string[] = []

  function cleanup() {
    recognition.onstart = null
    recognition.onresult = null
    recognition.onerror = null
    recognition.onend = null
  }

  recognition.onstart = () => {
    if (!closed) options.onStart?.()
  }

  recognition.onresult = event => {
    if (closed || (deliveredFinal && !recognition.continuous)) return
    let finalText = ''
    let interimText = ''
    const alternatives: string[] = []

    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i]
      const primary = result[0]?.transcript ?? ''
      if (result.isFinal) {
        finalText += primary
        for (let a = 0; a < result.length; a++) {
          const alt = result[a]?.transcript?.trim()
          if (alt && !alternatives.includes(alt)) alternatives.push(alt)
        }
      } else {
        interimText += primary
      }
    }

    const combinedFinal = finalText.trim()
    const combinedInterim = (finalText + interimText).trim()
    if (combinedFinal) {
      deliveredFinal = true
      const alts = Array.from(new Set([combinedFinal, ...alternatives]))
      options.onResult?.(combinedFinal, alts)
    } else if (combinedInterim) {
      lastInterim = combinedInterim
      lastAlternatives = [combinedInterim]
      options.onInterim?.(combinedInterim, lastAlternatives)
    }
  }

  recognition.onerror = event => {
    if (closed) return
    const code = mapErrorCode(event.error)
    closed = true
    cleanup()
    if (!deliveredFinal) options.onError?.(code)
    options.onEnd?.()
  }

  recognition.onend = () => {
    if (closed) return
    closed = true
    cleanup()
    if (!deliveredFinal && lastInterim) {
      options.onResult?.(lastInterim, lastAlternatives.length ? lastAlternatives : [lastInterim])
    } else if (!deliveredFinal) options.onError?.('no-speech')
    options.onEnd?.()
  }

  try {
    recognition.start()
  } catch (error) {
    closed = true
    cleanup()
    options.onError?.(error instanceof DOMException && ['NotAllowedError', 'SecurityError'].includes(error.name)
      ? 'not-allowed' : 'unsupported')
    return null
  }

  return {
    stop() {
      if (closed) return
      try { recognition.stop() } catch { /* Already stopped. */ }
    },
    abort() {
      if (closed) return
      closed = true
      cleanup()
      try { recognition.abort() } catch { /* Already aborted. */ }
      options.onEnd?.()
    },
  }
}
