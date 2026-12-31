import { RotateCcw } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import type { ReadingRange } from '../../lib/japaneseScript'
import type { DialogTurn, RegisterMode, TokenSegment } from '../../types/curriculum'
import { TokenizedJapanese } from './RubyToken'

type Props = {
  turn: DialogTurn
  speaker: string
  register: RegisterMode
  active: boolean
  furigana: boolean
  romaji: boolean
  scriptColors?: boolean
  readingRange?: ReadingRange | null
  translations: boolean
  showTip?: boolean
  canPlay: boolean
  onReplay: () => void
  onLookup: (token: TokenSegment) => void
}

export function AnnotatedLine({
  turn,
  speaker,
  register,
  active,
  furigana,
  romaji,
  scriptColors = true,
  readingRange,
  translations,
  showTip = true,
  canPlay,
  onReplay,
  onLookup,
}: Props) {
  const { t, lang } = useI18n()
  const variant = turn.dualRegister[register]
  return (
    <article aria-current={active || undefined} className="space-y-2 border-l-2 border-transparent p-4 aria-current:border-indigo aria-current:bg-indigo-soft sm:px-6">
      <div className="flex items-center justify-between text-sm font-bold text-indigo">
        <span>{turn.speakerId} · {speaker}</span>
        <button className="flex items-center gap-2 py-2 text-xs disabled:opacity-50" onClick={onReplay} disabled={!canPlay}>
          <RotateCcw size={15} />{t('replay')}
        </button>
      </div>
      <TokenizedJapanese
        tokens={variant.tokens}
        furigana={furigana}
        scriptColors={scriptColors}
        readingRange={readingRange}
        className="text-xl sm:text-2xl"
        onLookup={onLookup}
      />
      {romaji && <p lang="ja-Latn" className="text-sm leading-6 text-secondary">{variant.romaji}</p>}
      {translations && <div className="space-y-1 pt-2 text-sm leading-6">
        <p lang="en"><b className="mr-2 text-secondary">EN</b>{turn.en}</p>
        <p lang="id"><b className="mr-2 text-secondary">ID</b>{turn.id}</p>
      </div>}
      {showTip && turn.pronunciationTip && <aside className="border-l-2 border-ochre pl-3 text-sm leading-6 text-secondary">{turn.pronunciationTip[lang]}</aside>}
    </article>
  )
}
