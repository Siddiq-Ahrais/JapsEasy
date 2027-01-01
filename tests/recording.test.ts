import { afterEach, expect, it, vi } from 'vitest'
import { canRecord, recordClip } from '../src/lib/recording'
import { startJapaneseListening } from '../src/lib/stt'
import { SAMPLE_RATE } from '../shared/speech'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

function recorderFixture() {
  const stop = vi.fn()
  const stream = { getTracks: () => [{ stop }] }
  const getUserMedia = vi.fn(async () => stream)
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia } })
  vi.stubGlobal('MediaRecorder', class {
    state = 'inactive'
    ondataavailable?: (event: { data: Blob }) => void
    onstop?: () => void
    start() { this.state = 'recording' }
    stop() {
      this.state = 'inactive'
      this.ondataavailable?.({ data: new Blob(['fixture']) })
      this.onstop?.()
    }
  })
  vi.stubGlobal('OfflineAudioContext', class {
    async decodeAudioData() {
      return { getChannelData: () => new Float32Array(16 * SAMPLE_RATE).fill(0.1) }
    }
  })
  const events = { onClip: vi.fn(), onStart: vi.fn(), onError: vi.fn(), onProcessing: vi.fn() }
  const fetch = vi.fn()
  vi.stubGlobal('fetch', fetch)
  return { events, getUserMedia, stop, fetch }
}

it('stops automatically at the remaining budget, with a local preview and no upload', async () => {
  vi.useFakeTimers()
  const { events, stop, fetch } = recorderFixture()
  expect(canRecord()).toBe(true)
  recordClip(events, 3)
  await vi.advanceTimersByTimeAsync(2999)
  expect(events.onStart).toHaveBeenCalledOnce()
  expect(stop).not.toHaveBeenCalled()
  await vi.advanceTimersByTimeAsync(1)
  expect(stop).toHaveBeenCalledOnce()
  expect(events.onProcessing).toHaveBeenCalledOnce()
  expect(events.onClip).toHaveBeenCalledOnce()
  expect(events.onClip.mock.calls[0][0]).toMatchObject({
    seconds: 3, wav: { type: 'audio/wav', size: 44 + SAMPLE_RATE * 2 * 3 },
  })
  expect(fetch).not.toHaveBeenCalled()
})

it('releases the microphone if access arrives after cancellation', async () => {
  const { events, stop, fetch } = recorderFixture()
  recordClip(events).abort()
  await Promise.resolve()
  expect(stop).toHaveBeenCalledOnce()
  expect(events.onStart).not.toHaveBeenCalled()
  expect(events.onClip).not.toHaveBeenCalled()
  expect(fetch).not.toHaveBeenCalled()
})

it('cancels an active recording without producing a preview or making a request', async () => {
  const { events, stop, fetch } = recorderFixture()
  const session = recordClip(events)
  await Promise.resolve()
  session.abort()
  session.stop()
  expect(stop).toHaveBeenCalledOnce()
  expect(events.onClip).not.toHaveBeenCalled()
  expect(fetch).not.toHaveBeenCalled()
})

it('reports denied permission without starting another capture', async () => {
  const { events, getUserMedia, fetch } = recorderFixture()
  getUserMedia.mockRejectedValueOnce(new DOMException('mic', 'NotAllowedError'))
  recordClip(events)
  await vi.waitFor(() => expect(events.onError).toHaveBeenCalledWith('not-allowed'))
  expect(getUserMedia).toHaveBeenCalledOnce()
  expect(fetch).not.toHaveBeenCalled()
})

it('does not promote stale interim text or record automatically when browser speech fails', () => {
  const { getUserMedia, fetch } = recorderFixture()
  const recognition = { start: vi.fn(), onerror: vi.fn(), onend: vi.fn(), onresult: vi.fn() }
  vi.stubGlobal('window', { SpeechRecognition: function () { return recognition } })
  const onError = vi.fn(), onEnd = vi.fn(), onResult = vi.fn()
  startJapaneseListening({ onError, onEnd, onResult })
  const lateEnd = recognition.onend
  recognition.onresult({ results: [Object.assign([{ transcript: 'foo' }], { isFinal: false })] })
  recognition.onerror({ error: 'network' })
  lateEnd()
  expect(onError).toHaveBeenCalledWith('network')
  expect(onEnd).toHaveBeenCalledOnce()
  expect(onResult).not.toHaveBeenCalled()
  expect(getUserMedia).not.toHaveBeenCalled()
  expect(fetch).not.toHaveBeenCalled()
})
