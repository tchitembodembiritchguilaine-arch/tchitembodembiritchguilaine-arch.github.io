import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { loadContent } from './loader'
import type { Content } from './types'

const ContentContext = createContext<Content | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadContent()
      .then(setContent)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)))
  }, [])

  if (error) {
    return (
      <div className="grid min-h-dvh place-items-center px-6 text-center">
        <div className="max-w-md">
          <p className="font-display text-2xl">Le contenu n'a pas pu être chargé.</p>
          <p className="mt-3 text-sm text-muted">{error}</p>
          <button className="btn btn-primary mt-6" onClick={() => location.reload()}>
            Réessayer
          </button>
        </div>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="grid min-h-dvh place-items-center" role="status" aria-label="Chargement">
        <span className="loader" />
      </div>
    )
  }

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}

export function useContent(): Content {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent doit être utilisé dans <ContentProvider>')
  return ctx
}
