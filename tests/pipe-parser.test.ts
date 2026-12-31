import { expect, it } from 'vitest'
import { parsePipeResponse } from '../server/ai/parser'
import { updateRunningSummaryEn } from '../server/ai/prompt'

const reply = { ja: 'はい。', en: 'Yes.', fix: 'ok', tip: 'Polite', next: 'Ask why' }

it.each(['JA:はい。|EN:Yes.|FIX:ok|TIP:Polite|NEXT:Ask why',
  'JA：はい。\nEN：Yes.\nFIX：ok\nTIP：Polite\nNEXT：Ask why',
  JSON.stringify(reply),
])('recovers all fields from %s', text => {
  expect(parsePipeResponse(text)).toEqual(reply)
})

it('recovers raw Japanese or the lesson fallback without leaking delimiters', () => {
  expect(parsePipeResponse('preamble\n**こんにちは。**', reply).ja).toBe('こんにちは。')
  expect(parsePipeResponse('unusable', reply)).toEqual(reply)
  const parsed = parsePipeResponse('JA:はい。|EN:Yes.|FIX:ok|TIP:fast|extra|NEXT:try')
  expect(Object.values(parsed).join('')).not.toMatch(/\||JA:|EN:/)
})

it('keeps the latest turn within the rolling summary budget', () => {
  let summary = ''
  for (let turn = 1; turn <= 10; turn++) {
    summary = updateRunningSummaryEn(summary, turn, '日本語'.repeat(20), 'hello'.repeat(20), 'try again')
    expect(summary.length).toBeLessThanOrEqual(420)
    expect(summary).toContain('T' + turn + ':')
  }
})
