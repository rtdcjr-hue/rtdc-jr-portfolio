import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'
export const THEME_KEY = 'portfolio-theme'

/**
 * Light by default. The theme is only saved when the visitor uses the toggle,
 * so the default can never get "stuck" from an earlier visit.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(THEME_KEY, next)
      } catch {
        /* storage unavailable */
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
