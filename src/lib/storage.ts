type Preference = 'theme' | 'lang_ui' | 'jlpt' | 'onboarding' | 'roadmap_N2' | 'roadmap_N1'
  | 'furigana' | 'romaji' | 'script_colors' | 'tts_rate' | 'tts_voice'

export function readChoice<T extends string>(key: Preference, choices: readonly T[], fallback: T): T {
  try {
    const saved = localStorage.getItem('japseasy_' + key)
    return choices.find(choice => choice === saved) ?? fallback
  } catch {
    return fallback
  }
}

export function saveChoice(key: Preference, value: string) {
  try {
    localStorage.setItem('japseasy_' + key, value)
  } catch {
    // Private browsing may block persistence. In-memory preferences still work.
  }
}

export const audioRates = ['0.3', '0.5', '0.75', '0.85', '0.95', '1.0', '1.15'] as const
export const numericAudioRates = [0.3, 0.5, 0.75, 0.85, 0.95, 1, 1.15] as const
export const rubyModes = ['auto', 'on', 'off'] as const

export function readFurigana(level: string) {
  const mode = readChoice('furigana', rubyModes, 'auto')
  return mode === 'auto' ? level !== 'N3' : mode === 'on'
}

export function readScriptColors() {
  return readChoice('script_colors', ['off', 'on'] as const, 'on') === 'on'
}

export function readRate(fallback = 1) {
  return Number(readChoice('tts_rate', audioRates, String(fallback))) || fallback
}

export function readVoice() {
  try { return localStorage.getItem('japseasy_tts_voice') ?? '' }
  catch { return '' }
}
