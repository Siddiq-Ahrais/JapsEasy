// A single wire format lets the server measure the clip without trusting
// container metadata, the recorder's timer or a client-supplied duration.
export const SAMPLE_RATE = 16_000
export const MAX_SECONDS = 15
const HEADER_SIZE = 44
const BYTES_PER_SECOND = SAMPLE_RATE * 2
export const MAX_WAV_BYTES = HEADER_SIZE + MAX_SECONDS * BYTES_PER_SECOND

function header(bytes: number) {
  const buffer = new ArrayBuffer(HEADER_SIZE)
  const view = new DataView(buffer)
  view.setUint32(0, 0x52494646) // RIFF
  view.setUint32(4, bytes - 8, true)
  view.setUint32(8, 0x57415645) // WAVE
  view.setUint32(12, 0x666d7420) // fmt
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true) // linear PCM
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, SAMPLE_RATE, true)
  view.setUint32(28, BYTES_PER_SECOND, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  view.setUint32(36, 0x64617461) // data
  view.setUint32(40, bytes - HEADER_SIZE, true)
  return new Uint8Array(buffer)
}

export function encodeSpeech(samples: Float32Array) {
  const count = Math.min(samples.length, SAMPLE_RATE * MAX_SECONDS)
  const bytes = new Uint8Array(HEADER_SIZE + count * 2)
  bytes.set(header(bytes.length))
  const pcm = new DataView(bytes.buffer, HEADER_SIZE)
  for (let i = 0; i < count; i++) {
    const value = Math.max(-1, Math.min(1, samples[i]))
    pcm.setInt16(i * 2, Math.round(value * (value < 0 ? 32768 : 32767)), true)
  }
  return bytes
}

// Reject empty audio, extra chunks, truncated samples and mismatched lengths.
export function speechSeconds(bytes: Uint8Array) {
  if (bytes.length <= HEADER_SIZE || bytes.length > MAX_WAV_BYTES || bytes.length % 2) return 0
  if (!header(bytes.length).every((byte, i) => bytes[i] === byte)) return 0
  return Math.ceil((bytes.length - HEADER_SIZE) / BYTES_PER_SECOND)
}
