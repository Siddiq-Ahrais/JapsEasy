import { readRate, readVoice } from './storage'
import { useSyncExternalStore } from 'react'
import type { LessonModule, RegisterMode, TokenSegment } from '../types/curriculum'
import {
  buildReadingSteps,
  findStepIndexAtChar,
  type ReadingRange,
  type ReadingStep,
} from './japaneseScript'

const BASE_MORA_MS = 152

type SpeechOptions = {
  rate?: number
  pitch?: number
  voiceURI?: string
  tokens?: TokenSegment[]
  onStart?: () => void
  onProgress?: (range: ReadingRange | null) => void
  onEnd?: () => void
  onError?: () => void
}

export interface SpeechProgressTracker {
  start: () => void
  handleBoundary: (charIndex: number, charLength?: number) => void
  pause: () => void
  resume: () => void
  stop: () => void
}

type TrackerDeps = {
  now?: () => number
  setTimeoutFn?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>
  clearTimeoutFn?: (id: ReturnType<typeof setTimeout>) => void
}

function stepToRange(step: ReadingStep): ReadingRange {
  return step.isPause
    ? { start: step.end, end: step.end }
    : { start: step.start, end: step.end }
}

export function createSpeechProgressTracker(
  text: string,
  rate: number,
  options: {
    tokens?: TokenSegment[]
    onProgress?: (range: ReadingRange | null) => void
  } = {},
  deps: TrackerDeps = {},
): SpeechProgressTracker {
  const steps = buildReadingSteps(text, options.tokens)
  const safeRate = Math.max(0.25, Math.min(2, rate || 1))
  const now = deps.now ?? (() => (typeof performance !== 'undefined' ? performance.now() : Date.now()))
  const setTimer = deps.setTimeoutFn ?? ((fn, ms) => globalThis.setTimeout(fn, ms))
  const clearTimer = deps.clearTimeoutFn ?? (id => globalThis.clearTimeout(id))

  let moraMs = BASE_MORA_MS / safeRate
  let started = false
  let stopped = false
  let paused = false
  let currentStep = -1
  let boundaryCapStep = steps.length - 1
  let timer: ReturnType<typeof setTimeout> | undefined
  let nextTickAt = 0
  let remainingMs = 0
  let pausedAt = 0
  let totalPausedMs = 0
  let lastBoundary: { stepIndex: number, time: number } | null = null

  function clearScheduled() {
    if (timer !== undefined) {
      clearTimer(timer)
      timer = undefined
    }
  }

  function effectiveTime() {
    return now() - totalPausedMs
  }

  function emitStep(index: number) {
    if (stopped || index < 0 || index >= steps.length) return
    currentStep = index
    options.onProgress?.(stepToRange(steps[index]))
  }

  function stepDurationMs(index: number) {
    const step = steps[index]
    if (!step) return 100
    return Math.max(35, Math.round(step.weight * moraMs))
  }

  function scheduleAdvance(delayMs: number) {
    clearScheduled()
    if (stopped || paused || currentStep >= steps.length - 1) return
    const wait = Math.max(25, Math.round(delayMs))
    nextTickAt = now() + wait
    timer = setTimer(() => {
      timer = undefined
      if (stopped || paused) return
      if (currentStep < boundaryCapStep) {
        const next = currentStep + 1
        emitStep(next)
        scheduleAdvance(stepDurationMs(next))
      } else if (boundaryCapStep < steps.length - 1) {
        // Hold briefly at the end of an explicit boundary word; if the engine stops emitting
        // boundary events, release the cap so highlighting does not freeze mid-sentence.
        boundaryCapStep = steps.length - 1
        const next = currentStep + 1
        emitStep(next)
        scheduleAdvance(stepDurationMs(next))
      }
    }, wait)
  }

  function start() {
    if (stopped || started || !steps.length) return
    started = true
    boundaryCapStep = steps.length - 1
    emitStep(0)
    scheduleAdvance(stepDurationMs(0))
  }

  function handleBoundary(charIndex: number, charLength?: number) {
    if (stopped || !steps.length || charIndex < 0 || charIndex >= text.length) return
    started = true
    const idx = findStepIndexAtChar(steps, charIndex)
    if (idx < 0) return

    const t = effectiveTime()
    if (lastBoundary && idx > lastBoundary.stepIndex) {
      let deltaWeight = 0
      for (let i = lastBoundary.stepIndex; i < idx; i++) {
        deltaWeight += steps[i].weight
      }
      const elapsed = t - lastBoundary.time
      if (deltaWeight >= 0.8 && elapsed >= 40) {
        const observed = elapsed / deltaWeight
        const minPace = Math.max(45, (BASE_MORA_MS * 0.4) / safeRate)
        const maxPace = Math.min(1100, (BASE_MORA_MS * 2.4) / safeRate)
        moraMs = Math.max(minPace, Math.min(maxPace, moraMs * 0.45 + observed * 0.55))
      }
    }
    lastBoundary = { stepIndex: idx, time: t }

    if (typeof charLength === 'number' && charLength > 0) {
      const endChar = Math.min(text.length - 1, charIndex + charLength - 1)
      const endIdx = findStepIndexAtChar(steps, endChar)
      boundaryCapStep = Math.max(idx, endIdx)
    } else {
      boundaryCapStep = steps.length - 1
    }

    emitStep(idx)
    if (!paused) {
      const baseWait = stepDurationMs(idx)
      const wait = idx === boundaryCapStep && boundaryCapStep < steps.length - 1
        ? Math.round(baseWait * 1.8)
        : baseWait
      scheduleAdvance(wait)
    }
  }

  function pause() {
    if (stopped || paused || !started) return
    paused = true
    pausedAt = now()
    remainingMs = Math.max(25, nextTickAt - pausedAt)
    clearScheduled()
  }

  function resume() {
    if (stopped || !paused) return
    paused = false
    totalPausedMs += Math.max(0, now() - pausedAt)
    scheduleAdvance(remainingMs || stepDurationMs(Math.max(0, currentStep)))
  }

  function stop() {
    if (stopped) return
    stopped = true
    paused = false
    clearScheduled()
    options.onProgress?.(null)
  }

  return { start, handleBoundary, pause, resume, stop }
}

let current: SpeechSynthesisUtterance | undefined
let activeTracker: SpeechProgressTracker | undefined

export function isTtsSupported() {
  return typeof window !== 'undefined' && !!window.speechSynthesis &&
    typeof window.SpeechSynthesisUtterance === 'function'
}

export function getJapaneseVoices() {
  try {
    return isTtsSupported() ? window.speechSynthesis.getVoices()
      .filter(voice => /^ja([-_]JP)?$/i.test(voice.lang)) : []
  } catch {
    return []
  }
}

function subscribe(changed: () => void) {
  if (!isTtsSupported()) return () => {}
  window.speechSynthesis.addEventListener('voiceschanged', changed)
  return () => window.speechSynthesis.removeEventListener('voiceschanged', changed)
}

export function useJapaneseVoice() {
  return useSyncExternalStore(subscribe, () => getJapaneseVoices().length > 0, () => false)
}

export function stopSpeaking() {
  // Invalidate before cancel, as some engines dispatch an error or end on cancel.
  current = undefined
  activeTracker?.stop()
  activeTracker = undefined
  if (!isTtsSupported()) return
  try {
    window.speechSynthesis.cancel()
    if (window.speechSynthesis.paused) window.speechSynthesis.resume()
  } catch { /* The engine has already stopped. */ }
}

export function pauseSpeaking(paused: boolean) {
  if (!current) return false
  try {
    if (paused) {
      window.speechSynthesis.pause()
      activeTracker?.pause()
    } else {
      window.speechSynthesis.resume()
      activeTracker?.resume()
    }
    return true
  } catch {
    return false
  }
}

export function speakJapanese(text: string, options: SpeechOptions = {}) {
  stopSpeaking()
  const voices = getJapaneseVoices()
  const preferred = options.voiceURI ?? readVoice()
  const voice = voices.find(v => v.voiceURI === preferred) ??
    voices.find(v => v.localService) ?? voices[0]
  if (!voice) return options.onError?.()
  try {
    const rate = options.rate ?? readRate()
    const utterance = new SpeechSynthesisUtterance(text)
    const tracker = createSpeechProgressTracker(text, rate, {
      tokens: options.tokens,
      onProgress: options.onProgress,
    })
    current = utterance
    activeTracker = tracker
    utterance.lang = 'ja-JP'
    utterance.voice = voice
    utterance.rate = rate
    utterance.pitch = options.pitch ?? 1
    utterance.onstart = () => {
      if (current !== utterance) return
      tracker.start()
      options.onStart?.()
    }
    utterance.onboundary = event => {
      if (current !== utterance) return
      if (typeof event.charIndex === 'number') {
        tracker.handleBoundary(event.charIndex, event.charLength)
      }
    }
    utterance.onend = () => {
      if (current !== utterance) return
      current = undefined
      activeTracker = undefined
      tracker.stop()
      options.onEnd?.()
    }
    utterance.onerror = () => {
      if (current !== utterance) return
      current = undefined
      activeTracker = undefined
      tracker.stop()
      options.onError?.()
    }
    window.speechSynthesis.speak(utterance)
  } catch {
    current = undefined
    activeTracker?.stop()
    activeTracker = undefined
    options.onError?.()
  }
}

export type ShadowRole = 'both' | 'mute-a' | 'mute-b'
export type SpeakingWindow = { progress: number, remainingMs: number, totalMs: number }

export function calcShadowWindowMs(length: number, rate: number) {
  const safeRate = Math.max(0.3, rate || 1)
  const maxMs = Math.round(8500 / Math.min(1, safeRate))
  return Math.min(maxMs, Math.max(2200, Math.round((650 + length * 155) / safeRate)))
}

type ShadowOptions = {
  lesson: LessonModule
  register: RegisterMode
  role: ShadowRole
  rate: number
  startIndex: number
  loop: boolean
  single?: boolean
  onTurn: (index: number) => void
  onWindow: (value: SpeakingWindow | null) => void
  onProgress?: (range: ReadingRange | null) => void
  onAudioError: () => void
  onEnd: () => void
}

export function startShadowingSequence(options: ShadowOptions) {
  const { lesson, register, role, rate } = options
  const muted = role === 'mute-a' ? 'A' : role === 'mute-b' ? 'B' : null
  let index = options.startIndex
  let looping = options.loop
  let single = options.single
  let timer: number | undefined
  let stopped = false

  function cancelTurn() {
    window.clearTimeout(timer)
    timer = undefined
    stopSpeaking()
    options.onProgress?.(null)
  }

  function stop() {
    stopped = true
    cancelTurn()
  }

  function advance() {
    if (!stopped) play(looping ? index : single ? lesson.turns.length : index + 1)
  }

  // Use elapsed time so a delayed browser tick never stretches the speaking window.
  function waitForReading(length: number, speaking: boolean) {
    const totalMs = calcShadowWindowMs(length, rate)
    const start = performance.now()
    function tick() {
      if (stopped) return
      const remainingMs = Math.max(0, totalMs - (performance.now() - start))
      if (speaking) options.onWindow({ progress: 1 - remainingMs / totalMs, remainingMs, totalMs })
      if (remainingMs <= 0) advance()
      else timer = window.setTimeout(tick, speaking ? Math.min(50, remainingMs) : remainingMs)
    }
    tick()
  }

  function play(next: number) {
    if (stopped) return
    cancelTurn()
    options.onWindow(null)
    const turn = lesson.turns[next]
    if (!turn) {
      stopped = true
      options.onEnd()
      return
    }
    index = next
    options.onTurn(index)
    const line = turn.dualRegister[register]
    const length = (line.reading_kana || line.text_ja).length
    if (turn.speakerId === muted) {
      waitForReading(length, true)
      return
    }
    const speaker = lesson.speakers.find(s => s.id === turn.speakerId)
    speakJapanese(line.text_ja, {
      rate,
      pitch: speaker?.ttsHint.pitch,
      tokens: line.tokens,
      onProgress: options.onProgress,
      onEnd: advance,
      onError: () => {
        if (stopped) return
        options.onAudioError()
        // Preserve the partner's reading time even when a voice is unavailable.
        waitForReading(length, false)
      },
    })
  }

  play(index)
  return {
    stop,
    setLoop(value: boolean) { looping = value },
    move(direction: 1 | -1) {
      looping = false
      single = false
      play(Math.max(0, index + direction))
    },
  }
}
