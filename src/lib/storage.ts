type Preference = 'theme' | 'lang_ui' | 'jlpt' | 'onboarding' | 'roadmap_N2' | 'roadmap_N1'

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
