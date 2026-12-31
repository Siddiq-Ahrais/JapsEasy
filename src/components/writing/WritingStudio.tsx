import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Eraser, Eye, EyeOff, Play, RotateCcw, Undo2, Volume2 } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import {
  evaluateDrawnStrokes,
  extractPathStart,
  type Point2D,
  type StrokeEvaluation,
} from '../../lib/strokes'
import { speakJapanese, useJapaneseVoice } from '../../lib/tts'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

const CANVAS_SIZE = 280
const VG_SIZE = 109

interface Props {
  char: string
  reading: string
  subtitle?: string
  meaningEn?: string
  meaningId?: string
  tip?: string
  strokes: string[]
  isPracticed: boolean
  onMarkPracticed: (char: string) => void
}

function GridLines() {
  return (
    <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.8" strokeDasharray="3 3" pointerEvents="none">
      <line x1="54.5" y1="0" x2="54.5" y2="109" />
      <line x1="0" y1="54.5" x2="109" y2="54.5" />
      <rect x="0.6" y="0.6" width="107.8" height="107.8" fill="none" strokeDasharray="none" strokeOpacity="0.22" />
    </g>
  )
}

export function WritingStudio({
  char,
  reading,
  subtitle,
  meaningEn,
  meaningId,
  tip,
  strokes,
  isPracticed,
  onMarkPracticed,
}: Props) {
  const { t } = useI18n()
  const voice = useJapaneseVoice()

  // Stroke order guide animation state
  const [step, setStep] = useState(strokes.length)
  const [animating, setAnimating] = useState(false)
  const [showNumbers, setShowNumbers] = useState(true)

  // Interactive drawing canvas state
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawingRef = useRef(false)
  const activeStrokeRef = useRef<Point2D[]>([])
  const [drawnStrokes, setDrawnStrokes] = useState<Point2D[][]>([])
  const [showTrace, setShowTrace] = useState(true)
  const [evaluation, setEvaluation] = useState<StrokeEvaluation | null>(null)

  const total = strokes.length

  // Animate stroke-by-stroke when Play is pressed
  useEffect(() => {
    if (!animating || !total) return
    const timer = window.setTimeout(() => {
      setStep(prev => {
        if (prev >= total) {
          setAnimating(false)
          return total
        }
        return prev + 1
      })
    }, 650)
    return () => window.clearTimeout(timer)
  }, [animating, step, total])

  // Redraw user strokes onto canvas whenever drawnStrokes changes
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const scaled = Math.round(CANVAS_SIZE * dpr)
    if (canvas.width !== scaled || canvas.height !== scaled) {
      canvas.width = scaled
      canvas.height = scaled
    }

    ctx.save()
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
    const inkColor = getComputedStyle(document.documentElement).getPropertyValue('--ink-primary').trim() || '#1A1D24'
    ctx.strokeStyle = inkColor
    ctx.lineWidth = 7
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    const toPx = (v: number) => (v / VG_SIZE) * CANVAS_SIZE
    for (const stroke of drawnStrokes) {
      if (stroke.length < 2) continue
      ctx.beginPath()
      ctx.moveTo(toPx(stroke[0].x), toPx(stroke[0].y))
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(toPx(stroke[i].x), toPx(stroke[i].y))
      }
      ctx.stroke()
    }
    ctx.restore()
  }, [drawnStrokes])

  function pointerToVg(event: React.PointerEvent<HTMLCanvasElement>): Point2D {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * VG_SIZE
    const y = ((event.clientY - rect.top) / rect.height) * VG_SIZE
    return {
      x: Math.max(0, Math.min(VG_SIZE, x)),
      y: Math.max(0, Math.min(VG_SIZE, y)),
    }
  }

  function onPointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    drawingRef.current = true
    const pt = pointerToVg(event)
    activeStrokeRef.current = [pt]
    setEvaluation(null)
  }

  function onPointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return
    const pt = pointerToVg(event)
    const arr = activeStrokeRef.current
    const prev = arr[arr.length - 1]
    if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) < 1.2) return
    arr.push(pt)

    // Draw live segment immediately for 0-latency feel
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx && prev) {
      const dpr = window.devicePixelRatio || 1
      const toPx = (v: number) => (v / VG_SIZE) * CANVAS_SIZE
      const inkColor = getComputedStyle(document.documentElement).getPropertyValue('--ink-primary').trim() || '#1A1D24'
      ctx.save()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.strokeStyle = inkColor
      ctx.lineWidth = 7
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      ctx.moveTo(toPx(prev.x), toPx(prev.y))
      ctx.lineTo(toPx(pt.x), toPx(pt.y))
      ctx.stroke()
      ctx.restore()
    }
  }

  function onPointerUp() {
    if (!drawingRef.current) return
    drawingRef.current = false
    const finished = activeStrokeRef.current
    activeStrokeRef.current = []
    if (finished.length >= 2) {
      setDrawnStrokes(prev => [...prev, finished])
    }
  }

  function handleUndo() {
    setDrawnStrokes(prev => prev.slice(0, -1))
    setEvaluation(null)
  }

  function handleClear() {
    setDrawnStrokes([])
    setEvaluation(null)
  }

  function handleCheck() {
    const result = evaluateDrawnStrokes(drawnStrokes, strokes)
    setEvaluation(result)
    if (result.rating === 'great' || result.rating === 'close') {
      onMarkPracticed(char)
    }
  }

  function playAnimation() {
    if (!total) return
    setStep(1)
    setAnimating(true)
  }

  const nextStrokeIdx = drawnStrokes.length < total ? drawnStrokes.length : -1

  return (
    <Card className="space-y-5 p-4 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="jp-text text-4xl font-bold leading-none" lang="ja">{char}</span>
            <span className="text-lg font-semibold text-indigo">{subtitle ?? reading}</span>
            {isPracticed && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-bold text-sage">
                <Check size={13} />{t('writePracticed')}
              </span>
            )}
          </div>
          {(meaningEn || meaningId) && (
            <div className="space-y-0.5 text-sm">
              {meaningId && <p lang="id"><b className="mr-1.5">ID</b>{meaningId}</p>}
              {meaningEn && <p className="text-secondary" lang="en"><b className="mr-1.5">EN</b>{meaningEn}</p>}
            </div>
          )}
          {tip && <p className="text-xs leading-5 text-secondary">{tip}</p>}
        </div>
        <button
          type="button"
          disabled={!voice}
          onClick={() => speakJapanese(reading || char)}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-indigo-soft px-3 py-2 text-sm font-semibold text-indigo disabled:opacity-50"
        >
          <Volume2 size={16} />{t('playWord')}
        </button>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Left: Official KanjiVG Stroke Order Guide */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="eyebrow">{t('writeStrokeGuide')}</h3>
            <span className="text-xs font-semibold text-secondary tabular-nums">
              {t('writeStrokeCount', { current: Math.min(step, total), total })}
            </span>
          </div>

          <div className="mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-xl border border-hairline bg-canvas p-2">
            {total > 0 ? (
              <svg viewBox="0 0 109 109" className="h-full w-full text-ink" role="img" aria-label={char}>
                <GridLines />
                {/* Ghost preview of remaining strokes */}
                {strokes.map((d, idx) => (
                  <path
                    key={'ghost-' + idx}
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.12"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
                {/* Active strokes up to current step */}
                {strokes.slice(0, step).map((d, idx) => {
                  const isLatest = idx === step - 1
                  return (
                    <path
                      key={'stroke-' + idx}
                      d={d}
                      fill="none"
                      stroke={isLatest ? 'var(--accent-vermilion)' : 'var(--accent-indigo)'}
                      strokeWidth={isLatest ? '4.8' : '4.2'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )
                })}
                {/* Numbered start dots */}
                {showNumbers && strokes.slice(0, step).map((d, idx) => {
                  const pt = extractPathStart(d)
                  const isLatest = idx === step - 1
                  return (
                    <g key={'num-' + idx}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4.2"
                        fill={isLatest ? 'var(--accent-vermilion)' : 'var(--accent-indigo)'}
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 1.8}
                        textAnchor="middle"
                        fontSize="5.2"
                        fontWeight="700"
                        fill="#FFFFFF"
                      >
                        {idx + 1}
                      </text>
                    </g>
                  )
                })}
              </svg>
            ) : (
              <div className="grid h-full place-items-center text-sm text-secondary">{t('unavailable')}</div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={!total || step <= 1}
              aria-label={t('prev')}
              onClick={() => { setAnimating(false); setStep(s => Math.max(1, s - 1)) }}
              className="rounded-lg border border-hairline p-2 hover:border-indigo disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            <Button disabled={!total} onClick={playAnimation}>
              <Play size={15} />{t('writeAnimate')}
            </Button>
            <button
              type="button"
              disabled={!total || step >= total}
              aria-label={t('next')}
              onClick={() => { setAnimating(false); setStep(s => Math.min(total, s + 1)) }}
              className="rounded-lg border border-hairline p-2 hover:border-indigo disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              aria-pressed={showNumbers}
              onClick={() => setShowNumbers(v => !v)}
              className="rounded-lg border border-hairline px-2.5 py-2 text-xs font-semibold text-secondary hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
            >
              1·2·3
            </button>
          </div>
        </section>

        {/* Right: Interactive Drawing Canvas */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="eyebrow">{t('writeCanvasTitle')}</h3>
            <span className="text-xs font-semibold text-secondary tabular-nums">
              {t('writeDrawnCount', { drawn: drawnStrokes.length, total })}
            </span>
          </div>

          <div
            className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-xl border-2 border-hairline bg-surface select-none"
            style={{ touchAction: 'none' }}
          >
            {/* Underlay guide SVG (grid + optional tracing shadow + next stroke cue) */}
            <svg viewBox="0 0 109 109" className="pointer-events-none absolute inset-0 h-full w-full text-ink" aria-hidden>
              <GridLines />
              {showTrace && strokes.map((d, idx) => {
                const isNext = idx === nextStrokeIdx
                return (
                  <path
                    key={'trace-' + idx}
                    d={d}
                    fill="none"
                    stroke={isNext ? 'var(--accent-vermilion)' : 'currentColor'}
                    strokeOpacity={isNext ? '0.32' : '0.11'}
                    strokeWidth={isNext ? '5.2' : '4.4'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )
              })}
              {showTrace && nextStrokeIdx >= 0 && (() => {
                const pt = extractPathStart(strokes[nextStrokeIdx])
                return (
                  <g>
                    <circle cx={pt.x} cy={pt.y} r="4.5" fill="var(--accent-vermilion)" fillOpacity="0.85" />
                    <text x={pt.x} y={pt.y + 1.8} textAnchor="middle" fontSize="5.2" fontWeight="700" fill="#FFFFFF">
                      {nextStrokeIdx + 1}
                    </text>
                  </g>
                )
              })()}
            </svg>

            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className="relative z-10 h-full w-full cursor-crosshair"
              aria-label={t('writeCanvasHint')}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowTrace(v => !v)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-hairline px-2.5 text-xs font-semibold text-secondary hover:border-indigo"
            >
              {showTrace ? <Eye size={14} /> : <EyeOff size={14} />}
              {t('writeTrace')}
            </button>
            <button
              type="button"
              disabled={!drawnStrokes.length}
              onClick={handleUndo}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-hairline px-2.5 text-xs font-semibold text-secondary hover:border-indigo disabled:opacity-40"
            >
              <Undo2 size={14} />{t('writeUndo')}
            </button>
            <button
              type="button"
              disabled={!drawnStrokes.length}
              onClick={handleClear}
              className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-hairline px-2.5 text-xs font-semibold text-secondary hover:border-vermilion hover:text-vermilion disabled:opacity-40"
            >
              <Eraser size={14} />{t('writeClear')}
            </button>
            <Button disabled={!drawnStrokes.length || !total} onClick={handleCheck}>
              <Check size={15} />{t('writeCheck')}
            </Button>
          </div>

          {evaluation ? (
            <div role="status" className="rounded-lg border border-hairline bg-subtle p-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <strong className={
                  evaluation.rating === 'great' ? 'text-sage'
                    : evaluation.rating === 'close' ? 'text-ochre' : 'text-vermilion'
                }>
                  {t(
                    evaluation.rating === 'great' ? 'writeGreat'
                      : evaluation.rating === 'close' ? 'writeClose' : 'writeRetry',
                  )}
                </strong>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums">
                  {evaluation.score}% · {evaluation.drawnCount}/{evaluation.expectedCount}
                </span>
              </div>
              {evaluation.drawnCount !== evaluation.expectedCount && (
                <p className="mt-1 text-xs text-secondary">
                  {t('writeCountMismatch', { drawn: evaluation.drawnCount, expected: evaluation.expectedCount })}
                </p>
              )}
              <button
                type="button"
                onClick={handleClear}
                className="text-link mt-2 text-xs"
              >
                <RotateCcw size={13} />{t('writeTryAgain')}
              </button>
            </div>
          ) : (
            <p className="text-center text-xs text-secondary">{t('writeCanvasHint')}</p>
          )}
        </section>
      </div>
    </Card>
  )
}
