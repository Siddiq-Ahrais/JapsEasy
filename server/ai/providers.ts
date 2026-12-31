import type { AppBindings } from '../types'
import type { ByokProvider } from '../schemas/api'
import type { Message } from './prompt'

export type Provider = ByokProvider | 'workers-ai'
export type Target = { provider: Provider, model: string, key?: string }
type Result = { text?: string, status: number, retry: number, exhausted?: boolean }
type Completion = {
  choices?: { message?: { content?: string } }[]
  candidates?: { content?: { parts?: { text?: string, thought?: boolean }[] } }[]
}

const endpoints = {
  cerebras: 'https://api.cerebras.ai/v1/chat/completions',
  groq: 'https://api.groq.com/openai/v1/chat/completions',
  openrouter: 'https://openrouter.ai/api/v1/chat/completions',
}
const timeouts = { cerebras: 8000, gemini: 9000, groq: 7000, 'workers-ai': 9000, openrouter: 10000 }

export function sanitizeProviderError(raw: unknown) {
  return (raw instanceof Error ? raw.message : String(raw))
    .replace(/Bearer\s+[^\s,]+/gi, 'Bearer [REDACTED]')
    .replace(/([?&]key=)[^&\s]+/gi, '$1[REDACTED]').slice(0, 240)
}

function retrySeconds(headers: Headers) {
  const value = headers.get('retry-after')
  const delay = value && !/^\d+$/.test(value) ? (Date.parse(value) - Date.now()) / 1000 : Number(value)
  return Math.min(86400, Math.max(1, Math.ceil(delay) || 60))
}

function geminiPayload(messages: Message[]) {
  return {
    systemInstruction: { parts: messages.filter(m => m.role === 'system').map(m => ({ text: m.content })) },
    contents: messages.filter(m => m.role !== 'system').map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }],
    })),
    generationConfig: { maxOutputTokens: 160, temperature: 0.4 },
  }
}

export async function invoke(env: AppBindings, target: Target, messages: Message[], budget: number): Promise<Result> {
  const { provider, key, model } = target
  const signal = AbortSignal.timeout(Math.min(timeouts[provider], budget))
  const params = { messages, max_tokens: 160, temperature: 0.4 }
  const unavailable = { status: 503, retry: 30 }
  try {
    if (provider === 'workers-ai') {
      if (!env.AI || env.ENABLE_WORKERS_AI !== 'true' || !model.startsWith('@cf/')) return unavailable
      const result = await env.AI.run(model, params, { signal })
      const text = typeof result.response === 'string' ? result.response.trim() : ''
      return text ? { text, status: 200, retry: 0 } : unavailable
    }
    if (!key) return unavailable
    const url = provider === 'gemini'
      ? 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent'
      : endpoints[provider]
    const headers = new Headers({ 'Content-Type': 'application/json' })
    if (provider === 'gemini') headers.set('x-goog-api-key', key)
    else headers.set('Authorization', 'Bearer ' + key)
    const response = await fetch(url, {
      method: 'POST', headers, redirect: 'error', signal,
      body: JSON.stringify(provider === 'gemini' ? geminiPayload(messages) : { ...params, model }),
    })
    const retry = retrySeconds(response.headers)
    const remaining = response.headers.get('x-ratelimit-remaining-requests') ??
      response.headers.get('x-ratelimit-remaining-requests-day') ?? response.headers.get('x-ratelimit-remaining')
    const exhausted = remaining === '0'
    if (!response.ok || (exhausted && provider === 'groq')) {
      await response.body?.cancel()
      return { status: response.status, retry, exhausted }
    }
    const json: Completion = await response.json()
    const output = provider === 'gemini'
      ? json.candidates?.[0]?.content?.parts?.filter(part => !part.thought).map(part => part.text).join('')
      : json.choices?.[0]?.message?.content
    const text = output?.trim()
    if (!text || text.includes(key)) return unavailable
    return { text, status: 200, retry, exhausted }
  } catch {
    // Never propagate an SDK error, URL, header or provider body into application logs.
    return unavailable
  }
}
