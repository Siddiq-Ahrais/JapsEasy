import { useSyncExternalStore } from 'react'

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
  const voice = voices.find(v => v.voiceURI === options.voiceURI) ??
    voices.find(v => v.localService) ?? voices[0]
  if (!voice) return options.onError?.()
  try {
    const utterance = new SpeechSynthesisUtterance(text)
    current = utterance
    utterance.lang = 'ja-JP'
    utterance.voice = voice
    utterance.rate = options.rate ?? 1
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
