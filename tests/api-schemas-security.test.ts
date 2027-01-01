import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { api } from '../src/lib/api'
import { flushProgress, pendingProgress, queueProgress } from '../src/lib/offlineQueue'
import { expect, it, vi } from 'vitest'
import { ChatTurnRequestSchema, SaveSrsItemsRequestSchema, UpsertProgressRequestSchema } from '../server/schemas/api'
import { sanitizeProviderError } from '../server/ai/providers'
import { LESSON_SYSTEM_PROMPTS } from '../server/data/lesson-system-prompts'
import { ALL_LESSONS } from '../src/data/lessons'

it('accepts dictionary and LPK saves across N5-N1 and enforces the three-card cap', () => {
  const card = { surface_ja: 'はい', gloss_en: 'Yes', gloss_id: 'Ya' }
  const save = { lesson_id: 'dictionary', jlpt_level: 'N5', items: [card] }
  expect(SaveSrsItemsRequestSchema.safeParse(save).success).toBe(true)
  expect(SaveSrsItemsRequestSchema.safeParse({ lesson_id: 'dictionary', jlpt_level: 'N2', items: [card] }).success).toBe(true)
  expect(SaveSrsItemsRequestSchema.safeParse({ lesson_id: 'dictionary', jlpt_level: 'N1', items: [card] }).success).toBe(true)
  expect(SaveSrsItemsRequestSchema.safeParse({ lesson_id: 'lpk-n2', jlpt_level: 'N2', items: [card] }).success).toBe(true)
  expect(SaveSrsItemsRequestSchema.safeParse({ ...save, items: Array(4).fill(card) }).success).toBe(false)
})

it('blocks progress on roadmap levels', () => {
  const body = { lesson_id: 'n5-01', listening_done: true }
  for (const jlpt_level of ['N2', 'N1', 'N5']) {
    expect(UpsertProgressRequestSchema.safeParse({ ...body, jlpt_level }).success).toBe(jlpt_level === 'N5')
  }
})

it('validates session IDs, trimmed text, length and strict body fields', () => {
  const turn = { session_id: 'b9e07a5d-55ba-4add-a258-8eec653161e1', user_text_ja: ' はい ' }
  expect(ChatTurnRequestSchema.parse(turn).user_text_ja).toBe('はい')
  for (const change of [{ session_id: 'x' }, { user_text_ja: '  ' }, { user_text_ja: 'あ'.repeat(321) }, { key: 'x' }]) {
    expect(ChatTurnRequestSchema.safeParse({ ...turn, ...change }).success).toBe(false)
  }
})

it('redacts bearer credentials and query keys', () => {
  const safe = sanitizeProviderError(new Error('Bearer private-test ?key=private-test&key=private-test'))
  expect(safe).not.toContain('private-test')
  expect(safe.match(/REDACTED/g)).toHaveLength(3)
})

it('keeps one server prompt for each lesson', () => {
  expect(Object.keys(LESSON_SYSTEM_PROMPTS)).toHaveLength(16)
  expect(Object.keys(LESSON_SYSTEM_PROMPTS).sort()).toEqual(ALL_LESSONS.map(l => l.id).sort())
  for (const prompt of Object.values(LESSON_SYSTEM_PROMPTS)) expect(prompt.trim()).not.toBe('')
})

it('bypasses API, private, cross-origin and mutation requests before respondWith', () => {
  const listeners = new Map<string, (event: { request: Request, respondWith: () => void }) => void>()
  const origin = 'https://japseasy.test'
  const self = { location: { origin }, addEventListener: listeners.set.bind(listeners) }
  runInNewContext(readFileSync('public/sw.js', 'utf8'), { self, URL })
  const respondWith = vi.fn()
  for (const request of [
    new Request(origin + '/api/me'), new Request(origin + '/api/chat/turn', { method: 'POST' }),
    new Request(origin + '/data/example', { method: 'PATCH' }),
    new Request(origin + '/assets/file', { headers: { authorization: 'private' } }),
    new Request(origin + '/data/sample', { headers: { 'x-byok-key': 'private' } }),
    new Request('https://example.com/assets/file'),
  ]) listeners.get('fetch')!({ request, respondWith })
  expect(respondWith).not.toHaveBeenCalled()
})

it('keeps merged progress isolated by account until the server acknowledges it', async () => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: data.get.bind(data), setItem: data.set.bind(data), removeItem: data.delete.bind(data) })
  vi.stubGlobal('window', new EventTarget())
  const record = vi.spyOn(api, 'record').mockRejectedValueOnce(new TypeError('offline'))
  try {
    const lesson = { lesson_id: 'n5-01', jlpt_level: 'N5' } as const
    queueProgress('alice', { ...lesson, listening_done: true, score: 90 })
    queueProgress('alice', { ...lesson, shadowing_done: true, score: 30 })
    queueProgress('bob', { ...lesson, roleplay_done: true })
    await expect(flushProgress('alice')).rejects.toThrow('offline')
    expect(pendingProgress('alice')).toEqual([{ ...lesson, listening_done: true, shadowing_done: true, roleplay_done: false, score: 90 }])
    record.mockResolvedValueOnce({
      lesson: { ...lesson, listening_done: true, shadowing_done: true, roleplay_done: false, best_score: 90, updated_at: 1, completed_at: null },
      jlpt_summary: [],
    })
    await flushProgress('alice')
    expect(pendingProgress('alice')).toHaveLength(0)
    expect(pendingProgress('bob')).toHaveLength(1)
  } finally {
    record.mockRestore()
    vi.unstubAllGlobals()
  }
})
