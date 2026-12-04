import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const current = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(current)

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement
    root.classList.add('theme-transition')
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* stockage indisponible : le thème reste valable pour cette visite */
    }
    setThemeState(next)
    window.setTimeout(() => root.classList.remove('theme-transition'), 500)
  }, [])

  // Suit le thème du système tant que l'utilisateur n'a pas fait de choix.
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      let stored: string | null = null
      try {
        stored = localStorage.getItem('theme')
      } catch {
        /* ignore */
      }
      if (!stored) {
        document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'
        setThemeState(current())
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return { theme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
