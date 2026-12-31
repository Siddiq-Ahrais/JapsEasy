import type { TokenSegment } from '../../types/curriculum'
import {
  getUnitReadingState,
  splitTokenToUnits,
  type ReadingRange,
} from '../../lib/japaneseScript'

type Props = {
  token: TokenSegment
  furigana: boolean
  offset?: number
  readingRange?: ReadingRange | null
  onLookup: (token: TokenSegment) => void
}

export function RubyToken({ token, furigana, offset = 0, readingRange, onLookup }: Props) {
  const units = splitTokenToUnits(token, offset, furigana)
  const content = units.map((unit, i) => {
    const state = getUnitReadingState(unit, readingRange)
    return (
      <span
        key={i}
        className="jp-unit"
        data-variant={unit.variant}
        data-reading={state !== 'idle' ? state : undefined}
      >
        {unit.rt
          ? <ruby>{unit.text}<rp>(</rp><rt>{unit.rt}</rt><rp>)</rp></ruby>
          : unit.text}
      </span>
    )
  })

  if (token.isPunctuation || /^[\p{P}\s]+$/u.test(token.surface)) {
    return <>{content}</>
  }

  return (
    <button
      type="button"
      className="rounded-sm decoration-dotted underline-offset-4 hover:bg-indigo-soft hover:underline focus-visible:underline"
      onClick={() => onLookup(token)}
      aria-haspopup="dialog"
    >
      {content}
    </button>
  )
}

export function TokenizedJapanese({
  tokens,
  furigana,
  scriptColors = true,
  readingRange,
  className = '',
  onLookup,
}: {
  tokens: TokenSegment[]
  furigana: boolean
  scriptColors?: boolean
  readingRange?: ReadingRange | null
  className?: string
  onLookup: (token: TokenSegment) => void
}) {
  const positioned: Array<{ token: TokenSegment, offset: number }> = []
  let cursor = 0
  for (const token of tokens) {
    positioned.push({ token, offset: cursor })
    cursor += token.surface.length
  }

  return (
    <p
      className={`jp-text ${scriptColors ? 'jp-colored' : ''} ${readingRange ? 'jp-reading' : ''} ${className}`.trim()}
      lang="ja"
    >
      {positioned.map(({ token, offset }, i) => (
        <RubyToken
          key={i}
          token={token}
          furigana={furigana}
          offset={offset}
          readingRange={readingRange}
          onLookup={onLookup}
        />
      ))}
    </p>
  )
}
