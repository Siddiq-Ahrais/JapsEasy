import { useEffect, useState } from 'react'

export interface StrokeCatalogFile {
  schemaVersion: '1.0.0'
  generatedAt: string
  viewBox: string
  licenseRef: '/credits'
  source: string
  totalEntries: number
  strokes: Record<string, string[]>
}

export interface Point2D {
  x: number
  y: number
}

export interface StrokeEvaluation {
  score: number
  rating: 'great' | 'close' | 'retry'
  drawnCount: number
  expectedCount: number
}

let strokeMap: Record<string, string[]> = {}
let loading: Promise<void> | undefined
let advancedLoading: Promise<void> | undefined
let advancedReady = false

export function loadStrokeCatalog() {
  loading ??= fetch('/data/strokes.json').then(async response => {
    if (!response.ok) throw new Error('Stroke catalog unavailable')
    const file: StrokeCatalogFile = await response.json()
    strokeMap = { ...(file.strokes ?? {}) }
    advancedReady = false
    advancedLoading = undefined
  }).catch(error => {
    loading = undefined
    throw error
  })
  return loading
}

export function loadAdvancedStrokeCatalog() {
  advancedLoading ??= loadStrokeCatalog().then(async () => {
    const response = await fetch('/data/strokes-n2-n1.json')
    if (!response.ok) throw new Error('Advanced N2-N1 stroke catalog unavailable')
    const file: StrokeCatalogFile = await response.json()
    strokeMap = { ...strokeMap, ...(file.strokes ?? {}) }
    advancedReady = true
  }).catch(error => {
    advancedLoading = undefined
    throw error
  })
  return advancedLoading
}

export function getCharacterStrokes(char: string): string[] {
  return strokeMap[char] ?? []
}

export function useStrokeCatalog(includeAdvanced = false) {
  const [status, setStatus] = useState(Object.keys(strokeMap).length ? 'ready' : 'loading')
  const [advTick, setAdvTick] = useState(0)

  useEffect(() => {
    let live = true
    loadStrokeCatalog().then(
      () => { if (live) setStatus('ready') },
      () => { if (live) setStatus('failed') },
    )
    return () => { live = false }
  }, [])

  useEffect(() => {
    if (!includeAdvanced || advancedReady) return
    let live = true
    loadAdvancedStrokeCatalog().then(
      () => { if (live) setAdvTick(v => v + 1) },
      () => { /* Base Kana + N5-N3 strokes remain usable. */ },
    )
    return () => { live = false }
  }, [includeAdvanced])

  void advTick
  return status
}

/**
 * Extract the starting coordinate of an SVG path string (first M/m command)
 * in the KanjiVG 0..109 coordinate space so we can place stroke-order numbers cleanly.
 */
export function extractPathStart(d: string): Point2D {
  const match = /[Mm]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/.exec(d)
  if (!match) return { x: 54.5, y: 54.5 }
  return {
    x: Math.max(6, Math.min(103, Number(match[1]))),
    y: Math.max(8, Math.min(103, Number(match[2]))),
  }
}

/**
 * Extract approximate start and end points from a KanjiVG path for lightweight
 * direction + position comparison without heavy DOM or ML dependencies.
 */
export function extractPathEndpoints(d: string): { start: Point2D, end: Point2D } {
  const start = extractPathStart(d)
  const tokens = d.match(/[A-Za-z]|-?\d+(?:\.\d+)?/g) ?? []
  let x = 0
  let y = 0
  let cmd = ''
  let i = 0

  const nextNum = () => Number(tokens[i++] ?? 0)

  while (i < tokens.length) {
    const token = tokens[i]
    if (/^[A-Za-z]$/.test(token)) {
      cmd = token
      i++
      continue
    }
    switch (cmd) {
      case 'M':
      case 'L':
      case 'T':
        x = nextNum(); y = nextNum()
        if (cmd === 'M') cmd = 'L'
        break
      case 'm':
      case 'l':
      case 't':
        x += nextNum(); y += nextNum()
        if (cmd === 'm') cmd = 'l'
        break
      case 'H':
        x = nextNum(); break
      case 'h':
        x += nextNum(); break
      case 'V':
        y = nextNum(); break
      case 'v':
        y += nextNum(); break
      case 'C':
        nextNum(); nextNum(); nextNum(); nextNum(); x = nextNum(); y = nextNum(); break
      case 'c':
        nextNum(); nextNum(); nextNum(); nextNum(); x += nextNum(); y += nextNum(); break
      case 'S':
      case 'Q':
        nextNum(); nextNum(); x = nextNum(); y = nextNum(); break
      case 's':
      case 'q':
        nextNum(); nextNum(); x += nextNum(); y += nextNum(); break
      case 'A':
        nextNum(); nextNum(); nextNum(); nextNum(); nextNum(); x = nextNum(); y = nextNum(); break
      case 'a':
        nextNum(); nextNum(); nextNum(); nextNum(); nextNum(); x += nextNum(); y += nextNum(); break
      default:
        i++
    }
  }
  return { start, end: { x, y } }
}

function dist(a: Point2D, b: Point2D): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

/**
 * Evaluate user-drawn strokes (normalized into KanjiVG 0..109 space) against official KanjiVG strokes.
 * Checks stroke count, start/end anchor proximity, and stroke direction.
 */
export function evaluateDrawnStrokes(
  drawnStrokes: Point2D[][],
  expectedPaths: string[],
): StrokeEvaluation {
  const expectedCount = expectedPaths.length
  const validDrawn = drawnStrokes.filter(s => s.length >= 2)
  const drawnCount = validDrawn.length

  if (!expectedCount || !drawnCount) {
    return { score: 0, rating: 'retry', drawnCount, expectedCount }
  }

  const pairCount = Math.min(drawnCount, expectedCount)
  let totalPairScore = 0

  for (let i = 0; i < pairCount; i++) {
    const userStroke = validDrawn[i]
    const target = extractPathEndpoints(expectedPaths[i])
    const uStart = userStroke[0]
    const uEnd = userStroke[userStroke.length - 1]

    const startDist = dist(uStart, target.start)
    const endDist = dist(uEnd, target.end)

    // Generous learner-friendly tolerance in 109x109 box (~28 units = ~25% of box)
    const startScore = Math.max(0, 1 - startDist / 45)
    const endScore = Math.max(0, 1 - endDist / 50)

    // Direction cosine similarity when stroke has meaningful length
    const tx = target.end.x - target.start.x
    const ty = target.end.y - target.start.y
    const ux = uEnd.x - uStart.x
    const uy = uEnd.y - uStart.y
    const tMag = Math.hypot(tx, ty)
    const uMag = Math.hypot(ux, uy)
    let dirScore = 0.85
    if (tMag > 8 && uMag > 5) {
      const cos = (tx * ux + ty * uy) / (tMag * uMag)
      dirScore = Math.max(0, (cos + 1) / 2)
    }

    totalPairScore += startScore * 0.4 + endScore * 0.35 + dirScore * 0.25
  }

  const countRatio = pairCount / Math.max(drawnCount, expectedCount)
  const avgPair = totalPairScore / pairCount
  const score = Math.max(0, Math.min(100, Math.round((avgPair * 0.72 + countRatio * 0.28) * 100)))
  const rating: StrokeEvaluation['rating'] =
    score >= 72 && drawnCount === expectedCount
      ? 'great'
      : score >= 45
        ? 'close'
        : 'retry'

  return { score, rating, drawnCount, expectedCount }
}
