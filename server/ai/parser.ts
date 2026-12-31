export type ParsedAssistantTurn = { ja: string, en: string, fix: string, tip: string, next: string }

const defaults = {
  ja: 'なるほど！もう少し詳しく教えてくれますか。',
  en: 'I see! Could you tell me a bit more?',
  fix: 'ok',
  tip: 'Try answering with one complete Japanese clause.',
  next: 'Add one detail using desu/masu or casual form.',
}

function clean(value: unknown) {
  return typeof value === 'string' ? value.replace(/[\x60*_#|]/g, '').replace(/\s+/g, ' ').trim() : ''
}

export function parsePipeResponse(rawText: string, lessonFallback: Partial<ParsedAssistantTurn> = {}): ParsedAssistantTurn {
  const raw = rawText.slice(0, 8192).trim().replace(/^\x60{3}[a-z]*/i, '').replace(/\x60{3}$/, '').trim()
  const fields: Partial<ParsedAssistantTurn> = {}
  // Split on delimiters first to keep malformed inputs linear, including whitespace runs.
  let last: keyof ParsedAssistantTurn | undefined
  for (const part of raw.split(/[|\n]/)) {
    const match = /^(JA|EN|FIX|TIP|NEXT)\s*[:：](.*)$/i.exec(part.trim().replace(/[*\x60]/g, ''))
    if (match) {
      const key = match[1].toLowerCase() as keyof ParsedAssistantTurn
      last = fields[key] ? undefined : key
      if (last) fields[last] = clean(match[2])
    } else if (last && part.trim()) fields[last] += ' ' + clean(part)
  }

  if (!fields.ja && raw.startsWith('{')) {
    try {
      const obj: Record<string, unknown> = JSON.parse(raw)
      for (const key of Object.keys(defaults) as (keyof ParsedAssistantTurn)[]) {
        fields[key] = clean(obj[key] ?? obj[key.toUpperCase()])
      }
    } catch { /* Recover a Japanese line below. */ }
  }

  if (!fields.ja) {
    const line = raw.split('\n').find(s => /[ぁ-ヿ一-龯]/.test(s) && !/[|{}]|^(EN|FIX|TIP|NEXT)\s*[:：]/i.test(s.trim()))
    return {
      ja: (clean(line) || clean(lessonFallback.ja) || defaults.ja).slice(0, 280),
      en: clean(lessonFallback.en) || defaults.en,
      fix: 'ok', tip: clean(lessonFallback.tip) || defaults.tip, next: clean(lessonFallback.next) || defaults.next,
    }
  }

  return {
    ja: fields.ja.trim().slice(0, 280),
    en: (fields.en || clean(lessonFallback.en)).slice(0, 280),
    fix: (fields.fix || 'ok').slice(0, 200),
    tip: (fields.tip || clean(lessonFallback.tip) || 'Keep practicing this sentence pattern.').slice(0, 220),
    next: (fields.next || clean(lessonFallback.next) || 'Reply naturally to continue the dialogue.').slice(0, 180),
  }
}
