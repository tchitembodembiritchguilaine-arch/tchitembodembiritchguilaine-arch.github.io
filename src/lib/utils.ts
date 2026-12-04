/** Vrai si une valeur de configuration est renseignée (chaîne non vide). */
export const isSet = (v: string | undefined | null): v is string => !!v && v.trim() !== ''

/** En développement, les champs non renseignés sont signalés ; en production, ils sont masqués. */
export const SHOW_PLACEHOLDERS = import.meta.env.DEV

export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')

/** Résout un chemin de /public en tenant compte du base path de Vite. */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

/** Lien WhatsApp : accepte un numéro (+242 06…) ou un lien wa.me complet. */
export function whatsappHref(value: string): string {
  if (/^https?:\/\//.test(value)) return value
  return `https://wa.me/${value.replace(/[^\d]/g, '')}`
}

export function telHref(value: string): string {
  return `tel:${value.replace(/[^\d+]/g, '')}`
}

/** Précharge une liste d'images (ex. au survol d'une carte projet). */
const preloaded = new Set<string>()
export function preloadImages(srcs: string[]) {
  for (const src of srcs) {
    if (!src || preloaded.has(src)) continue
    preloaded.add(src)
    const img = new Image()
    img.decoding = 'async'
    img.src = asset(src)
  }
}
