import { createContext, createElement, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { readChoice, saveChoice } from '../lib/storage'
import { messages, type Language, type MessageKey } from './messages'

const LanguageContext = createContext<{
  lang: Language
  setLang: (lang: Language) => void
} | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState(() => readChoice<Language>('lang_ui', ['id', 'en'], 'id'))
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    saveChoice('lang_ui', lang)
  }, [lang])
  return createElement(LanguageContext.Provider, { value: { lang, setLang } }, children)
}

export function useI18n() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('Missing I18nProvider')
  const { lang } = context
  function t(key: MessageKey, params: Record<string, string | number> = {}) {
    return messages[key][lang].replace(/\{(\w+)\}/g, (match, name) => String(params[name] ?? match))
  }
  return { ...context, t }
}
