import { timingSafeStringEqual } from './session'

// Cloudflare Workers SubtleCrypto supports up to 100,000 PBKDF2-SHA256 iterations natively.
const ITERATIONS = 100_000
const HASH_BITS = 256
const DUMMY_SALT = '00112233445566778899aabbccddeeff'

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
}

function fromHex(hex: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(new ArrayBuffer(hex.length / 2))
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return bytes
}

export function generateSaltHex(byteLen = 16): string {
  const bytes = new Uint8Array(byteLen)
  crypto.getRandomValues(bytes)
  return toHex(bytes)
}

async function derivePbkdf2(password: string, saltHex: string, pepper: string, iterations = ITERATIONS): Promise<string> {
  const enc = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(`${pepper}:${password}`),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromHex(saltHex), iterations },
    keyMaterial,
    HASH_BITS,
  )
  return `pbkdf2_sha256$${iterations}$${toHex(new Uint8Array(bits))}`
}

export async function hashPassword(password: string, pepper: string): Promise<{ salt: string, hash: string }> {
  const salt = generateSaltHex(16)
  const hash = await derivePbkdf2(password, salt, pepper, ITERATIONS)
  return { salt, hash }
}

export async function verifyPassword(
  password: string,
  saltHex: string | null,
  storedHash: string | null,
  pepper: string,
): Promise<boolean> {
  if (!saltHex || !storedHash || !/^[0-9a-f]{32}$/i.test(saltHex)) {
    // Constant-work dummy derivation to avoid username timing enumeration.
    await derivePbkdf2(password, DUMMY_SALT, pepper, ITERATIONS)
    return false
  }
  const match = storedHash.match(/^pbkdf2_sha256\$(\d+)\$([0-9a-f]{64})$/)
  if (!match) {
    await derivePbkdf2(password, DUMMY_SALT, pepper, ITERATIONS)
    return false
  }
  const iterations = Number(match[1])
  if (!Number.isInteger(iterations) || iterations < 10_000 || iterations > 100_000) {
    return false
  }
  const derived = await derivePbkdf2(password, saltHex, pepper, iterations)
  return timingSafeStringEqual(derived, storedHash)
}
