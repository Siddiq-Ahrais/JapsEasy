const SMALL_YOOON = new Set('ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ'.split(''))

export function splitMorae(reading: string): string[] {
  const chars = Array.from(reading.trim())
  const morae: string[] = []
  for (const ch of chars) {
    if (SMALL_YOOON.has(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch
    } else if (!/[\s・、。,.]/.test(ch)) {
      morae.push(ch)
    }
  }
  return morae
}

export type PitchPatternKind = 'heiban' | 'atamadaka' | 'nakadaka' | 'odaka'

export function classifyPitchPattern(downstep: number, moraCount: number): PitchPatternKind {
  if (downstep <= 0) return 'heiban'
  if (downstep === 1) return 'atamadaka'
  if (downstep >= moraCount) return 'odaka'
  return 'nakadaka'
}

export function computePitchLevels(moraCount: number, downstep: number): boolean[] {
  const levels: boolean[] = []
  for (let i = 0; i < moraCount; i++) {
    if (downstep === 0) levels.push(i > 0)
    else if (downstep === 1) levels.push(i === 0)
    else levels.push(i > 0 && i < downstep)
  }
  return levels
}
