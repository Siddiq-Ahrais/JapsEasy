import { readRate, readVoice } from './storage'
import { useSyncExternalStore } from 'react'
import type { LessonModule, RegisterMode } from '../types/curriculum'

type SpeechOptions = {
  rate?: number
  pitch?: number
  voiceURI?: string
  onStart?: () => void
  onEnd?: () => void
  onError?: () => void
}

let current: SpeechSynthesisUtterance | undefined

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
  if (!isTtsSupported()) return
  try {
    window.speechSynthesis.cancel()
    if (window.speechSynthesis.paused) window.speechSynthesis.resume()
  } catch { /* The engine has already stopped. */ }
}

export function pauseSpeaking(paused: boolean) {
  if (!current) return false
  try {
    if (paused) window.speechSynthesis.pause()
    else window.speechSynthesis.resume()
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
    const utterance = new SpeechSynthesisUtterance(text)
    current = utterance
    utterance.lang = 'ja-JP'
    utterance.voice = voice
    utterance.rate = options.rate ?? readRate()
    utterance.pitch = options.pitch ?? 1
    utterance.onstart = () => { if (current === utterance) options.onStart?.() }
    utterance.onend = () => {
      if (current !== utterance) return
      current = undefined
      options.onEnd?.()
    }
    utterance.onerror = () => {
      if (current !== utterance) return
      current = undefined
      options.onError?.()
    }
    window.speechSynthesis.speak(utterance)
  } catch {
    current = undefined
    options.onError?.()
  }
}

export type ShadowRole = 'both' | 'mute-a' | 'mute-b'
export type SpeakingWindow = { progress: number, remainingMs: number, totalMs: number }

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
    const totalMs = Math.min(8500, Math.max(2200, Math.round((650 + length * 155) / rate)))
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
      rate, pitch: speaker?.ttsHint.pitch,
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
