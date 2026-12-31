import { createContext, useContext } from 'react'

export const themes = ['system', 'light', 'dark'] as const
type Theme = typeof themes[number]
export const ThemeContext = createContext<{ theme: Theme, setTheme: (value: Theme) => void } | null>(null)

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('Missing ThemeProvider')
  return value
}
