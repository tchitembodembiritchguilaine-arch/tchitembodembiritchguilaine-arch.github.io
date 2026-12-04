import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useContent } from '../content/ContentProvider'
import { isSet } from '../lib/utils'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Met à jour le titre, la description, l'URL canonique et l'Open Graph de chaque page. */
export function usePageMeta(title: string | null, description?: string, noindex = false) {
  const { site } = useContent()
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} — ${site.identity.shortName} ${site.identity.lastName}` : site.seo.title
    const desc = description || site.seo.description
    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')

    if (isSet(site.siteUrl)) {
      const url = site.siteUrl.replace(/\/$/, '') + pathname
      setMeta('property', 'og:url', url)
      let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = url
    }
  }, [title, description, noindex, pathname, site])
}
