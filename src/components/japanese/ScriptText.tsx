import { useI18n } from '../../i18n/useI18n'
import type { MessageKey } from '../../i18n/messages'
import {
  getUnitReadingState,
  splitPlainTextToUnits,
  type ReadingRange,
} from '../../lib/japaneseScript'

export function ScriptText({
  text,
  scriptColors = true,
  readingRange,
  as = 'p',
  className = '',
}: {
  text: string
  scriptColors?: boolean
  readingRange?: ReadingRange | null
  as?: 'p' | 'span'
  className?: string
}) {
  const units = splitPlainTextToUnits(text)
  const Tag = as
  return (
    <Tag
      className={`jp-text ${scriptColors ? 'jp-colored' : ''} ${readingRange ? 'jp-reading' : ''} ${className}`.trim()}
      lang="ja"
    >
      {units.map((unit, i) => {
        const state = getUnitReadingState(unit, readingRange)
        return (
          <span
            key={i}
            className="jp-unit"
            data-variant={unit.variant}
            data-reading={state !== 'idle' ? state : undefined}
          >
            {unit.text}
          </span>
        )
      })}
    </Tag>
  )
}

type LegendEntry = {
  key: MessageKey
  sample: string
  colorVar: string
}

const ALL_LEGEND: LegendEntry[] = [
  { key: 'legendKanji', sample: '来', colorVar: 'var(--jp-kanji)' },
  { key: 'legendFurigana', sample: 'き', colorVar: 'var(--jp-furigana)' },
  { key: 'legendHiragana', sample: 'は', colorVar: 'var(--jp-hiragana)' },
  { key: 'legendDakuten', sample: 'じ', colorVar: 'var(--jp-dakuten)' },
  { key: 'legendKatakana', sample: 'ア', colorVar: 'var(--jp-katakana)' },
  { key: 'legendKomoji', sample: 'ィ・ー', colorVar: 'var(--jp-komoji)' },
  { key: 'legendParticle', sample: 'から', colorVar: 'var(--jp-particle)' },
  { key: 'legendPunct', sample: '。', colorVar: 'var(--jp-punct)' },
]

export function ScriptLegend({
  showFurigana = true,
  showParticle = true,
}: {
  showFurigana?: boolean
  showParticle?: boolean
}) {
  const { t } = useI18n()
  const items = ALL_LEGEND.filter(item => {
    if (!showFurigana && item.key === 'legendFurigana') return false
    if (!showParticle && item.key === 'legendParticle') return false
    return true
  })

  return (
    <div
      aria-label={t('scriptLegend')}
      className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 rounded-lg border border-hairline bg-surface/70 px-3 py-2 text-xs text-secondary"
    >
      {items.map(item => (
        <span key={item.key} className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: item.colorVar }}
          />
          <span
            lang="ja"
            className="font-bold"
            style={{ color: item.colorVar, fontFamily: 'var(--font-jp)' }}
          >
            {item.sample}
          </span>
          <span>{t(item.key)}</span>
        </span>
      ))}
    </div>
  )
}
