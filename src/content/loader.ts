import type { Content } from './types'

// Le contenu est lu à l'exécution depuis /content/*.json : modifier ces fichiers
// sur l'hébergement suffit à mettre le site à jour, sans reconstruction.
// Pour brancher un CMS plus tard, il suffit de faire pointer ces URL vers une API.
const SOURCES = {
  site: 'content/site.json',
  projects: 'content/projects.json',
  journey: 'content/journey.json',
  skills: 'content/skills.json',
  about: 'content/about.json',
} as const

async function fetchJson<T>(path: string): Promise<T> {
  // "no-cache" revalide auprès du serveur : une modification est visible au prochain chargement.
  const res = await fetch(import.meta.env.BASE_URL + path, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`Impossible de charger ${path} (${res.status})`)
  return res.json() as Promise<T>
}

export async function loadContent(): Promise<Content> {
  const entries = await Promise.all(
    Object.entries(SOURCES).map(async ([key, path]) => [key, await fetchJson(path)] as const),
  )
  return Object.fromEntries(entries) as unknown as Content
}
