import type { TokenSegment } from '../../types/curriculum'

type Props = { token: TokenSegment, furigana: boolean, onLookup: (token: TokenSegment) => void }

export function RubyToken({ token, furigana, onLookup }: Props) {
  if (token.isPunctuation || /^[\p{P}\s]+$/u.test(token.surface)) return token.surface
  const parts = token.ruby ?? [{
    base: token.surface,
    rt: /[\p{Script=Han}0-9]/u.test(token.surface) && token.reading !== token.surface ? token.reading : undefined,
  }]
  return (
    <button type="button" className="rounded-sm decoration-dotted underline-offset-4 hover:bg-indigo-soft hover:underline focus-visible:underline"
      onClick={() => onLookup(token)} aria-haspopup="dialog">
      {furigana ? parts.map(({ base, rt }, i) => rt
        ? <ruby key={i}>{base}<rp>(</rp><rt>{rt}</rt><rp>)</rp></ruby> : base) : token.surface}
    </button>
  )
}
