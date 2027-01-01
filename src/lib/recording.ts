import { encodeSpeech, MAX_SECONDS, SAMPLE_RATE, speechSeconds } from '../../shared/speech'
import type { ListeningSession, SttErrorCode } from './stt'

export interface VoiceClip {
  wav: Blob
  seconds: number
}

export function canRecord() {
  return typeof MediaRecorder !== 'undefined' && typeof OfflineAudioContext !== 'undefined'
    && typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia
}

// Decode the platform's native recording locally. Only the bounded WAV is ever
// offered for upload, so the preview is the same audio the learner will send.
async function prepareClip(chunks: Blob[], maxSeconds: number): Promise<VoiceClip | null> {
  const native = new Blob(chunks)
  if (!native.size) return null
  const context = new OfflineAudioContext(1, 1, SAMPLE_RATE)
  const decoded = await context.decodeAudioData(await native.arrayBuffer())
  const mono = decoded.getChannelData(0).subarray(0, maxSeconds * SAMPLE_RATE)
  if (!mono.some(value => Math.abs(value) > 0.0001)) return null
  const bytes = encodeSpeech(mono)
  return { wav: new Blob([bytes], { type: 'audio/wav' }), seconds: speechSeconds(bytes) }
}

interface RecorderEvents {
  onStart: () => void
  onProcessing: () => void
  onClip: (clip: VoiceClip) => void
  onError: (error: SttErrorCode) => void
}

export function recordClip(events: RecorderEvents, maxSeconds = MAX_SECONDS): ListeningSession {
  let stream: MediaStream | undefined
  let recorder: MediaRecorder | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  let closed = false
  const chunks: Blob[] = []

  function release() {
    clearTimeout(timer)
    stream?.getTracks().forEach(track => track.stop())
    stream = undefined
  }

  function abort() {
    if (closed) return
    closed = true
    try {
      if (recorder) {
        recorder.ondataavailable = recorder.onstop = recorder.onerror = null
        if (recorder.state !== 'inactive') recorder.stop()
      }
    } finally {
      chunks.length = 0
      release()
    }
  }

  function fail(code: SttErrorCode) {
    if (closed) return
    abort()
    events.onError(code)
  }

  function stop() {
    if (closed || !recorder || recorder.state === 'inactive') return
    try {
      recorder.stop()
      events.onProcessing()
    } catch {
      fail('audio-capture')
    } finally {
      release()
    }
  }

  async function start() {
    try {
      const input = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 } })
      if (closed) {
        // The user may have navigated away while the permission prompt was open.
        input.getTracks().forEach(track => track.stop())
        return
      }
      stream = input
      recorder = new MediaRecorder(stream)
      recorder.ondataavailable = event => {
        if (!closed && event.data.size) chunks.push(event.data)
      }
      recorder.onerror = () => fail('audio-capture')
      recorder.onstop = async () => {
        release()
        if (closed) return
        try {
          const clip = await prepareClip(chunks, maxSeconds)
          if (closed) return
          if (!clip) return fail('no-speech')
          closed = true
          chunks.length = 0
          events.onClip(clip)
        } catch {
          fail('unknown')
        }
      }
      recorder.start()
      timer = setTimeout(stop, maxSeconds * 1000)
      events.onStart()
    } catch (error) {
      const denied = error instanceof DOMException && ['NotAllowedError', 'SecurityError'].includes(error.name)
      fail(denied ? 'not-allowed' : 'audio-capture')
    }
  }
  void start()
  return { abort, stop }
}
