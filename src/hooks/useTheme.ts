import { useCallback, useState } from 'react'

export type Theme = 'light' | 'dark'

// Le thème sombre est celui par défaut ; le clair est un choix du visiteur.
const current = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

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

  return { theme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
