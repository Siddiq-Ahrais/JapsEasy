import { useSyncExternalStore } from 'react'
import type { ByokProvider } from '../types/api'

const storageKey = 'japseasy_byok_v1'
const changed = 'japseasy:byok'
export const providers: Record<ByokProvider, string> = {
  gemini: 'Gemini', groq: 'Groq', openrouter: 'OpenRouter', cerebras: 'Cerebras',
}
type Byok = { provider: ByokProvider, apiKey: string }

export function readByok(): Byok | null {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (value && Object.hasOwn(providers, value.provider) && typeof value.apiKey === 'string' &&
      /^[!-~]{1,512}$/.test(value.apiKey)) return { provider: value.provider, apiKey: value.apiKey }
  } catch { /* Storage may be unavailable. */ }
  return null
}

export function saveByok({ provider, apiKey }: Byok) {
  if (!Object.hasOwn(providers, provider) || !/^[!-~]{1,512}$/.test(apiKey)) return false
  try {
    localStorage.setItem(storageKey, JSON.stringify({ provider, apiKey }))
    window.dispatchEvent(new Event(changed))
    return true
  } catch { return false }
}

export function clearByok() {
  try {
    localStorage.removeItem(storageKey)
    window.dispatchEvent(new Event(changed))
    return true
  } catch { return false }
}

export function subscribeByok(notify: () => void) {
  const storage = (e: StorageEvent) => { if (!e.key || e.key === storageKey) notify() }
  window.addEventListener(changed, notify)
  window.addEventListener('storage', storage)
  return () => {
    window.removeEventListener(changed, notify)
    window.removeEventListener('storage', storage)
  }
}

export function useByokProvider() {
  return useSyncExternalStore(subscribeByok, () => readByok()?.provider ?? null, () => null)
}
