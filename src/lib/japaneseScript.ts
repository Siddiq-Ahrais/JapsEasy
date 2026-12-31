import type { RubySegment, TokenSegment } from '../types/curriculum'

export type JapaneseCharVariant =
  | 'kanji'
  | 'hiragana'
  | 'dakuten'
  | 'katakana'
  | 'komoji'
  | 'particle'
  | 'punct'
  | 'other'

export interface ReadingRange {
  start: number
  end: number
}

export interface ClassifiedUnit {
  text: string
  rt?: string
  start: number
  end: number
  variant: JapaneseCharVariant
}

export interface ReadingStep {
  start: number
  end: number
  weight: number
  isPause: boolean
}

const HIRAGANA_DAKUTEN = new Set(Array.from('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔ'))
const KOMOJI_AND_LONG = new Set(Array.from('ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー'))
const SMALL_YOON = new Set(Array.from('ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ'))
const MAJOR_PAUSE = new Set(Array.from('。！？.!?'))
const MINOR_PAUSE = new Set(Array.from('、,・…:;：；'))

const PARTICLE_SURFACES = new Set([
  'は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'や',
  'か', 'よ', 'ね', 'ねえ', 'な', 'ぜ', 'ぞ', 'わ', 'さ',
  'から', 'まで', 'までに', 'より', 'ので', 'のに',
  'けど', 'けれど', 'けれども', 'だけ', 'しか', 'ほど',
  'くらい', 'ぐらい', 'ごろ', 'ずつ', 'とか', 'って',
  'では', 'でも', 'かな', 'かも', 'し',
])

export function isSmallYoonChar(char: string): boolean {
  return SMALL_YOON.has(char)
}

export function isPausePunctuation(char: string): 'major' | 'minor' | null {
  if (MAJOR_PAUSE.has(char)) return 'major'
  if (MINOR_PAUSE.has(char)) return 'minor'
  return null
}

export function classifyJapaneseChar(char: string): JapaneseCharVariant {
  if (!char) return 'other'
  if (KOMOJI_AND_LONG.has(char)) return 'komoji'
  if (char === '々' || char === '〆' || /\p{Script=Han}/u.test(char)) return 'kanji'
  if (HIRAGANA_DAKUTEN.has(char)) return 'dakuten'
  if (/^[\u3041-\u3096\u309D\u309E]$/u.test(char)) return 'hiragana'
  if (/^[\u30A1-\u30FA\u30FD\u30FE]$/u.test(char)) return 'katakana'
  if (/^[\p{P}\p{S}\s。、！？「」『』（）・…〜～]$/u.test(char)) return 'punct'
  return 'other'
}

export function isParticleToken(
  token: Pick<TokenSegment, 'surface' | 'isPunctuation'>,
): boolean {
  if (token.isPunctuation) return false
  return PARTICLE_SURFACES.has(token.surface)
}

export function countReadingMorae(reading: string): number {
  const chars = Array.from(reading)
  let count = 0
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]
    if (/^[\p{P}\s]+$/u.test(ch)) continue
    if (i > 0 && isSmallYoonChar(ch)) continue
    count++
  }
  return Math.max(1, count)
}

function resolveTokenRubyParts(token: TokenSegment): RubySegment[] {
  if (token.ruby && token.ruby.length > 0) return token.ruby
  const needsRuby = /[\p{Script=Han}0-9]/u.test(token.surface) && token.reading !== token.surface
  return [{
    base: token.surface,
    rt: needsRuby ? token.reading : undefined,
  }]
}

function pushCharacterUnits(
  target: ClassifiedUnit[],
  text: string,
  baseOffset: number,
  overrideVariant?: JapaneseCharVariant,
) {
  let offset = baseOffset
  for (const ch of text) {
    const end = offset + ch.length
    target.push({
      text: ch,
      start: offset,
      end,
      variant: overrideVariant ?? classifyJapaneseChar(ch),
    })
    offset = end
  }
}

export function splitTokenToUnits(
  token: TokenSegment,
  tokenStartOffset: number,
  furigana: boolean,
): ClassifiedUnit[] {
  const units: ClassifiedUnit[] = []
  if (token.isPunctuation || /^[\p{P}\s]+$/u.test(token.surface)) {
    pushCharacterUnits(units, token.surface, tokenStartOffset, 'punct')
    return units
  }

  const particle = isParticleToken(token)
  const parts = resolveTokenRubyParts(token)
  let offset = tokenStartOffset

  for (const part of parts) {
    const partEnd = offset + part.base.length
    if (furigana && part.rt) {
      const baseChars = Array.from(part.base)
      const hasKanji = baseChars.some(ch => classifyJapaneseChar(ch) === 'kanji')
      units.push({
        text: part.base,
        rt: part.rt,
        start: offset,
        end: partEnd,
        variant: hasKanji ? 'kanji' : classifyJapaneseChar(baseChars[0] ?? ''),
      })
    } else {
      pushCharacterUnits(units, part.base, offset, particle ? 'particle' : undefined)
    }
    offset = partEnd
  }

  return units
}

export function splitPlainTextToUnits(text: string): ClassifiedUnit[] {
  const units: ClassifiedUnit[] = []
  pushCharacterUnits(units, text, 0)
  return units
}

function appendPlainSteps(steps: ReadingStep[], text: string, baseOffset: number) {
  const chars = Array.from(text)
  let offset = baseOffset
  let i = 0
  while (i < chars.length) {
    const ch = chars[i]
    const chLen = ch.length
    const pause = isPausePunctuation(ch)
    if (pause || /^[\p{P}\s「」『』（）〜～]+$/u.test(ch)) {
      steps.push({
        start: offset,
        end: offset + chLen,
        weight: pause === 'major' ? 2.6 : pause === 'minor' ? 1.5 : 0.4,
        isPause: true,
      })
      offset += chLen
      i++
      continue
    }

    const variant = classifyJapaneseChar(ch)
    const next = chars[i + 1]
    // Combine a base kana with a following small yōon glide (e.g. ディ, しゃ, きょ) into one mora.
    if (
      next &&
      isSmallYoonChar(next) &&
      (variant === 'hiragana' || variant === 'dakuten' || variant === 'katakana')
    ) {
      const combinedLen = chLen + next.length
      steps.push({
        start: offset,
        end: offset + combinedLen,
        weight: 1,
        isPause: false,
      })
      offset += combinedLen
      i += 2
      continue
    }

    steps.push({
      start: offset,
      end: offset + chLen,
      weight: variant === 'kanji' ? 1.6 : 1,
      isPause: false,
    })
    offset += chLen
    i++
  }
}

export function buildReadingSteps(text: string, tokens?: TokenSegment[]): ReadingStep[] {
  const steps: ReadingStep[] = []
  if (tokens && tokens.length > 0 && tokens.map(t => t.surface).join('') === text) {
    let offset = 0
    for (const token of tokens) {
      if (token.isPunctuation || /^[\p{P}\s]+$/u.test(token.surface)) {
        appendPlainSteps(steps, token.surface, offset)
        offset += token.surface.length
        continue
      }
      const parts = resolveTokenRubyParts(token)
      for (const part of parts) {
        const partEnd = offset + part.base.length
        if (part.rt) {
          steps.push({
            start: offset,
            end: partEnd,
            weight: countReadingMorae(part.rt),
            isPause: false,
          })
        } else {
          appendPlainSteps(steps, part.base, offset)
        }
        offset = partEnd
      }
    }
    return steps
  }

  appendPlainSteps(steps, text, 0)
  return steps
}

export function findStepIndexAtChar(steps: ReadingStep[], charIndex: number): number {
  if (!steps.length) return -1
  for (let i = 0; i < steps.length; i++) {
    if (charIndex < steps[i].end) return i
  }
  return steps.length - 1
}

export function getUnitReadingState(
  unit: Pick<ClassifiedUnit, 'start' | 'end' | 'variant'>,
  readingRange: ReadingRange | null | undefined,
): 'idle' | 'active' | 'past' | 'unread' {
  if (!readingRange) return 'idle'
  if (readingRange.end > readingRange.start && unit.start < readingRange.end && unit.end > readingRange.start) {
    return unit.variant === 'punct' ? 'past' : 'active'
  }
  if (unit.end <= readingRange.start) return 'past'
  return 'unread'
}
