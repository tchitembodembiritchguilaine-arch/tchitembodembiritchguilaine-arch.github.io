// Exécuté après "vite build" : génère sitemap.xml et robots.txt, complète les balises
// Open Graph avec l'URL absolue du site et crée 404.html (hébergement GitHub Pages).
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dist = (p) => fileURLToPath(new URL(`../dist/${p}`, import.meta.url))
const site = JSON.parse(readFileSync(dist('content/site.json'), 'utf8'))
const { projects } = JSON.parse(readFileSync(dist('content/projects.json'), 'utf8'))
// Sur GitHub Pages, l'adresse du site est fournie automatiquement par le workflow (SITE_URL).
const base = (site.siteUrl || process.env.SITE_URL || '').replace(/\/$/, '')
if (base && !site.siteUrl) {
  site.siteUrl = base
  writeFileSync(dist('content/site.json'), JSON.stringify(site, null, 2) + '\n')
}

if (!base) {
  writeFileSync(dist('robots.txt'), 'User-agent: *\nAllow: /\n')
  console.warn('⚠ siteUrl est vide dans public/content/site.json : sitemap.xml non généré, balises og:url non complétées.')
} else {
  const today = new Date().toISOString().slice(0, 10)
  const paths = ['/', '/a-propos', '/competences', '/projets', '/parcours', '/contact', ...projects.map((p) => `/projets/${p.slug}`)]
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    '\n</urlset>\n'
  writeFileSync(dist('sitemap.xml'), xml)
  writeFileSync(dist('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)

  let html = readFileSync(dist('index.html'), 'utf8')
  html = html
    // Vite a déjà préfixé le chemin de publication : on le remplace par l'URL absolue.
    .replace(/content="[^"]*og-image\.png"/, `content="${base}/og-image.png"`)
    .replace('<meta property="og:type"', `<link rel="canonical" href="${base}/" />\n    <meta property="og:url" content="${base}/" />\n    <meta property="og:type"`)
  writeFileSync(dist('index.html'), html)
  console.log(`✓ sitemap.xml (${paths.length} pages) et robots.txt générés pour ${base}`)
}

copyFileSync(dist('index.html'), dist('404.html'))

// Une copie de la page par adresse : les pages internes répondent en 200 (et non 404),
// ce qui permet aux moteurs de recherche de les référencer.
const routes = ['/a-propos', '/competences', '/projets', '/parcours', '/contact', ...projects.map((p) => `/projets/${p.slug}`)]
for (const r of routes) {
  mkdirSync(dist(r.slice(1)), { recursive: true })
  copyFileSync(dist('index.html'), dist(`${r.slice(1)}/index.html`))
}
console.log(`✓ ${routes.length} pages internes générées`)
