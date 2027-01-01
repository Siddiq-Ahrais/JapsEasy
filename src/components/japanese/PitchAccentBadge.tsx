import { useI18n } from '../../i18n/useI18n'
import {
  classifyPitchPattern,
  computePitchLevels,
  splitMorae,
  type PitchPatternKind,
} from '../../lib/pitchAccent'

const PATTERN_LABELS: Record<PitchPatternKind, { ja: string, en: string, id: string }> = {
  heiban: { ja: '平板', en: 'Heiban (flat)', id: 'Heiban (datar)' },
  atamadaka: { ja: '頭高', en: 'Atamadaka (head-high)', id: 'Atamadaka (awal tinggi)' },
  nakadaka: { ja: '中高', en: 'Nakadaka (mid-high)', id: 'Nakadaka (tengah tinggi)' },
  odaka: { ja: '尾高', en: 'Odaka (tail-high)', id: 'Odaka (akhir tinggi)' },
}

export function PitchAccentBadge({
  reading,
  downstep,
  alternates,
}: {
  reading: string
  downstep: number
  alternates?: number[]
}) {
  const { t, lang } = useI18n()
  const morae = splitMorae(reading)
  if (!morae.length) return null

  const levels = computePitchLevels(morae.length, downstep)
  const kind = classifyPitchPattern(downstep, morae.length)
  const label = PATTERN_LABELS[kind]
  const particleHigh = downstep === 0
  const extra = alternates?.filter(n => n !== downstep) ?? []

  return (
    <div className="rounded-lg border border-hairline bg-subtle px-3 py-2.5 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="eyebrow">{t('pitchAccent')}</span>
        <span className="font-semibold text-secondary tabular-nums">
          [{downstep}] <span lang="ja">{label.ja}</span> · {label[lang]}
          {extra.length > 0 && ` (${t('pitchAlt')}: ${extra.map(n => `[${n}]`).join(', ')})`}
        </span>
      </div>
      <div
        className="jp-text inline-flex flex-wrap items-end gap-0 text-base leading-none"
        lang="ja"
        aria-label={`${reading} pitch accent ${downstep}`}
      >
        {morae.map((mora, idx) => {
          const isHigh = levels[idx]
          const hasDrop = downstep > 0 && idx + 1 === downstep
          return (
            <span
              key={`${mora}-${idx}`}
              className={`relative inline-block px-0.5 py-1 ${
                isHigh
                  ? 'border-t-2 border-indigo text-ink font-medium'
                  : 'border-b border-hairline text-secondary'
              } ${hasDrop ? 'border-r-2 border-r-vermilion pr-1' : ''}`}
            >
              {mora}
            </span>
          )
        })}
        <span
          className={`ml-0.5 inline-block px-1 py-1 text-xs italic ${
            particleHigh
              ? 'border-t-2 border-dashed border-indigo/60 text-secondary'
              : 'border-b border-dashed border-hairline text-secondary/70'
          }`}
          title={t('pitchParticleHint')}
        >
          が
        </span>
      </div>
    </div>
  )
}
