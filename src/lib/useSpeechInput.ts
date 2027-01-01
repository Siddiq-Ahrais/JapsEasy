import { useCallback, useEffect, useRef, useState } from 'react'
import { MAX_SECONDS } from '../../shared/speech'
import type { MessageKey } from '../i18n/messages'
import { useSession } from '../state/useSession'
import { api, ApiFailure } from './api'
import { canRecord, recordClip, type VoiceClip } from './recording'
import { isSttSupported, startJapaneseListening, type ListeningSession, type SttErrorCode } from './stt'

const errors: Record<SttErrorCode, MessageKey> = {
  'unsupported': 'micUnsupported', 'not-allowed': 'micDenied', 'no-speech': 'micNoSpeech',
  'audio-capture': 'micAudioError', 'network': 'micNetworkError', 'unknown': 'micError', 'aborted': 'micError',
}

type Phase = 'idle' | 'starting' | 'browser' | 'recording' | 'processing' | 'review' | 'sending'
type Preview = VoiceClip & { url: string }
interface SpeechActions {
  beforeStart: () => void
  onResult: (text: string, alternatives: string[]) => void
}

// A drill can show fifty independent cards. Give the microphone to just one.
let cancelCurrent: (() => void) | undefined
export function cancelSpeechInput() { cancelCurrent?.() }

export function useSpeechInput({ beforeStart, onResult }: SpeechActions) {
  const { user, isApiOffline, quota, applySpeechQuota, refreshQuota } = useSession()
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<MessageKey>()
  const [interim, setInterim] = useState('')
  const [preview, setPreview] = useState<Preview>()
  const [fallback, setFallback] = useState(false)
  const session = useRef<ListeningSession | null>(null)
  const upload = useRef<AbortController | null>(null)
  const url = useRef<string | null>(null)
  const browser = isSttSupported()
  const cloud = !browser || fallback
  const recordingAvailable = canRecord()
  const offline = !user || isApiOffline || !navigator.onLine
  const remaining = quota && quota.day_utc === new Date().toISOString().slice(0, 10)
    ? Math.max(0, quota.stt_sec_limit - quota.stt_sec_used) : undefined
  const maxSeconds = Math.min(MAX_SECONDS, remaining ?? MAX_SECONDS)

  const dispose = useCallback(() => {
    const active = session.current
    session.current = null
    active?.abort()
    upload.current?.abort()
    upload.current = null
    if (url.current) URL.revokeObjectURL(url.current)
    url.current = null
  }, [])

  const cancel = useCallback(() => {
    dispose()
    setPhase('idle')
    setInterim('')
    setPreview(undefined)
    setError(undefined)
  }, [dispose])

  useEffect(() => {
    function leave() {
      if (cancelCurrent === cancel) {
        cancelCurrent = undefined
        cancel()
      }
    }
    window.addEventListener('pagehide', leave)
    return () => {
      window.removeEventListener('pagehide', leave)
      if (cancelCurrent === cancel) cancelCurrent = undefined
      dispose()
    }
  }, [cancel, dispose])

  const blocked: MessageKey | undefined = !cloud ? undefined
    : !recordingAvailable ? 'micUnavailableShort' : offline ? 'micOffline'
      : maxSeconds === 0 || (preview && preview.seconds > maxSeconds) ? 'micQuota' : undefined

  function begin() {
    if (phase !== 'idle' || blocked) return
    cancelSpeechInput()
    cancelCurrent = cancel
    beforeStart()
    setError(undefined)
    setPhase('starting')
    if (!cloud) {
      session.current = startJapaneseListening({
        onStart: () => setPhase('browser'),
        onInterim: setInterim,
        onResult,
        onError: code => {
          if (recordingAvailable && (code === 'unsupported' || code === 'network')) setFallback(true)
          setError(errors[code])
          setPhase('idle')
        },
        onEnd: () => {
          session.current = null
          setInterim('')
          setPhase('idle')
        },
      })
      return
    }

    session.current = recordClip({
      onStart: () => setPhase('recording'),
      onProcessing: () => setPhase('processing'),
      onClip: clip => {
        session.current = null
        url.current = URL.createObjectURL(clip.wav)
        setPreview({ ...clip, url: url.current })
        setPhase('review')
      },
      onError: code => {
        session.current = null
        setError(errors[code])
        setPhase('idle')
      },
    }, maxSeconds)
  }

  async function send() {
    if (phase !== 'review' || blocked || !preview || upload.current) return
    const controller = new AbortController()
    upload.current = controller
    const timer = setTimeout(() => controller.abort(), 25_000)
    setPhase('sending')
    setError(undefined)
    try {
      const result = await api.transcribe(preview.wav, controller.signal)
      if (upload.current !== controller) return
      applySpeechQuota(result.quota)
      cancel()
      if (result.text) onResult(result.text, [result.text])
      else setError('micNoSpeech')
    } catch (err) {
      if (upload.current !== controller) return
      if (err instanceof ApiFailure && err.status === 429) {
        refreshQuota()
        setError('micQuota')
      } else {
        setError(err instanceof ApiFailure && err.status === 401 ? 'micLogin' : 'micCloudError')
      }
      setPhase('review')
    } finally {
      clearTimeout(timer)
      if (upload.current === controller) upload.current = null
    }
  }

  return {
    phase, interim, preview, error, blocked, cloud, fallback, maxSeconds, remaining,
    listening: phase === 'browser' || phase === 'recording',
    begin, stop: () => session.current?.stop(), send, cancel,
    retryBrowser: () => { cancel(); setFallback(false) },
  }
}

export type SpeechInput = ReturnType<typeof useSpeechInput>
