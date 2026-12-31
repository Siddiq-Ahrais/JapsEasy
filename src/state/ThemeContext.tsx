import { useLayoutEffect, useState, type ReactNode } from 'react'
import { readChoice, saveChoice } from '../lib/storage'
import { ThemeContext, themes } from './useTheme'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(() => readChoice('theme', themes, 'system'))

  useLayoutEffect(() => {
    saveChoice('theme', theme)
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle(
      'dark', theme === 'dark' || (theme === 'system' && system.matches),
    )
    apply()
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}
