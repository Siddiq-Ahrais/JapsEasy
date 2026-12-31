import type { Register } from '../schemas/api'
import type { ServerLessonPromptSpec } from '../data/lesson-prompts'

export const SYSTEM_PREFIX = `You are JapsEasy's Japanese conversation partner and micro-coach.
Rules:
1. Stay strictly in the assigned role, JLPT level, and speech register (teineigo=desu/masu polite; futsuukei=natural casual, no keigo).
2. Reply in ONE single line with EXACTLY five pipe-separated fields:
JA:<1-2 natural Japanese sentences>|EN:<short English translation>|FIX:<"ok" if learner's Japanese is natural, else 1 tiny correction>|TIP:<max 12-word English grammar or anime-vs-real-life nuance tip>|NEXT:<max 10-word hint for learner's next Japanese reply>
3. No markdown, no extra lines, no romaji in JA, total output <= 140 tokens.`

export type Message = { role: 'system' | 'user' | 'assistant', content: string }
export type HistoryRow = { role: 'user' | 'assistant', text_ja: string }

export function buildMessages(spec: ServerLessonPromptSpec, register: Register, summary: string,
  turn: number, max: number, history: HistoryRow[], userText: string): Message[] {
  return [
    { role: 'system', content: SYSTEM_PREFIX },
    { role: 'system', content: `Lesson: ${spec.lesson_id} | Level: ${spec.jlpt_level} | Register: ${register}
Scenario: ${spec.starter_prompt_en}
Running summary: ${summary || 'Conversation just started.'}
Turn: ${turn}/${max}` },
    ...history.slice(-8).map(row => ({ role: row.role, content: row.text_ja })),
    { role: 'user', content: userText },
  ]
}

export function updateRunningSummaryEn(prevSummary: string, turnNo: number, userJa: string, assistantEn: string, fixNote: string) {
  const fix = fixNote && fixNote.toLowerCase() !== 'ok' ? ` [fix:${fixNote.slice(0, 36)}]` : ''
  const snippet = `T${turnNo}: U("${userJa.slice(0, 42)}") -> A("${assistantEn.slice(0, 64)}")${fix}`
  const combined = prevSummary ? prevSummary + '; ' + snippet : snippet
  if (combined.length <= 420) return combined
  const tail = combined.slice(-420)
  const boundary = tail.indexOf('; T')
  return boundary < 0 ? tail : tail.slice(boundary + 2)
}
