export const NAV_ITEMS = [
  { to: '/a-propos', label: 'À propos', index: '01' },
  { to: '/competences', label: 'Compétences', index: '02' },
  { to: '/projets', label: 'Projets', index: '03' },
  { to: '/parcours', label: 'Parcours', index: '04' },
  { to: '/contact', label: 'Contact', index: '05' },
] as const

// Préchargement des pages au survol des liens, pour des transitions instantanées.
const loaders: Record<string, () => Promise<unknown>> = {
  '/a-propos': () => import('../../pages/About'),
  '/competences': () => import('../../pages/Skills'),
  '/projets': () => import('../../pages/Projects'),
  '/parcours': () => import('../../pages/Journey'),
  '/contact': () => import('../../pages/Contact'),
}

export function prefetchRoute(to: string) {
  const key = to.startsWith('/projets/') ? '/projets/:slug' : to
  if (key === '/projets/:slug') void import('../../pages/ProjectDetail')
  else void loaders[key]?.()
}

export function prefetchAllRoutes() {
  Object.values(loaders).forEach((l) => void l())
  void import('../../pages/ProjectDetail')
}
