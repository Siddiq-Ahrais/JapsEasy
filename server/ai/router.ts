import type { AppBindings } from '../types'
import type { Register, ByokProvider } from '../schemas/api'
import type { ServerLessonPromptSpec } from '../data/lesson-prompts'
import { invoke, type Target } from './providers'
import { parsePipeResponse, type ParsedAssistantTurn } from './parser'
import type { Message } from './prompt'

type SharedTier = 1 | 2 | 3 | 4
type Reason = 'quota_exhausted' | 'no_keys_configured' | 'providers_unavailable'
export type AiResult = {
  assistant: ParsedAssistantTurn
  tier: 0 | SharedTier | 5
  providerUsed: string
  consumesFreeQuota: boolean
  reason: Reason | 'none'
}
export type Byok = { provider: ByokProvider, key: string }
type Request = {
  spec: ServerLessonPromptSpec
  register: Register
  turnsUsed: number
  userText: string
  byok?: Byok
  allowFallback: boolean
  quotaReached: boolean
  messages: Message[]
}

const cooldown = new Map<string, number>()
function coolDown(name: string, seconds: number) {
  if (cooldown.size >= 11) cooldown.delete(cooldown.keys().next().value!)
  cooldown.set(name, Date.now() + seconds * 1000)
}

export function runTier5GuidedFallback({ spec, register, turnsUsed, userText }: Request, reason: Reason): AiResult {
  const script = spec.fallback_script[register]
  const step = script[Math.min(turnsUsed, script.length - 1)]
  let fix = 'ok'
  if (register === 'teineigo' && /(だよ|だね|じゃん|ううん)[。！？!?]*$/.test(userText) && !/です|ます|ください|お願いします/.test(userText)) {
    fix = 'Try polite endings (です / ます) in Teineigo mode.'
  } else if (register === 'futsuukei' && /でございます|かしこまりました/.test(userText)) {
    fix = 'In Futsuukei (casual), drop stiff keigo for a friendlier tone.'
  } else if (!/[ぁ-ヿ一-龯]/.test(userText)) {
    fix = 'Try typing at least one Japanese word (hiragana/katakana/kanji)!'
  }
  return { assistant: { ...step, fix }, tier: 5, providerUsed: 'tier5-fallback', consumesFreeQuota: false, reason }
}

function targets(env: AppBindings, byok?: Byok) {
  const list: (Target & { tier: SharedTier })[] = []
  function add(provider: ByokProvider, tier: SharedTier, models: string[], shared?: string) {
    if (byok && provider !== byok.provider) return
    const key = byok?.key ?? shared
    if (key) for (const model of models) if (model.trim()) list.push({ provider, tier, key, model: model.trim() })
  }
  add('cerebras', 1, [env.CEREBRAS_MODEL], env.CEREBRAS_API_KEY)
  add('gemini', 1, [env.GEMINI_MODEL_PRIMARY, env.GEMINI_MODEL_LITE], env.GEMINI_API_KEY)
  add('groq', 2, env.GROQ_MODELS_CSV.split(',').slice(0, 3), env.GROQ_API_KEY)
  if (!byok && env.AI && env.ENABLE_WORKERS_AI === 'true' && env.WORKERS_AI_MODEL.startsWith('@cf/')) {
    list.push({ provider: 'workers-ai', tier: 3, model: env.WORKERS_AI_MODEL })
  }
  add('openrouter', 4, [env.OPENROUTER_MODEL], env.OPENROUTER_API_KEY)
  return list
}

export async function routeTurn(env: AppBindings, input: Request): Promise<AiResult | { authFailed: boolean, retry: number }> {
  const { byok, messages } = input
  if (!byok && input.quotaReached) return runTier5GuidedFallback(input, 'quota_exhausted')
  const deadline = Date.now() + 20000
  const pool = targets(env, byok)
  let retry = 60
  let authFailed = false
  for (const target of pool) {
    const name = target.provider + ':' + target.model
    const budget = deadline - Date.now()
    if (budget < 2500) break
    if (!byok && (cooldown.get(name) ?? 0) > Date.now()) continue
    const result = await invoke(env, target, messages, budget)
    if (!byok && (!result.text || result.exhausted)) coolDown(name, result.retry)
    if (result.text) {
      const fallback = input.spec.fallback_script[input.register][Math.min(input.turnsUsed, 3)]
      return {
        assistant: parsePipeResponse(result.text, fallback), tier: byok ? 0 : target.tier,
        providerUsed: byok ? 'byok:' + target.provider : name, consumesFreeQuota: !byok, reason: 'none',
      }
    }
    retry = result.retry
    if (byok && [400, 401, 403].includes(result.status)) {
      authFailed = true
      break
    }
  }
  if (byok && !input.allowFallback) return { authFailed, retry }
  return runTier5GuidedFallback(input, pool.length ? 'providers_unavailable' : 'no_keys_configured')
}
