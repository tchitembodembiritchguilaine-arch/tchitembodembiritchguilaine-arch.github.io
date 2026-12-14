// Génère les icônes PNG et l'image Open Graph (aperçu de partage) à partir de SVG.
// Usage : npm run images (à relancer après avoir modifié le nom, l'accroche ou la photo).
import sharp from 'sharp'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const pub = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url))
const site = JSON.parse(readFileSync(pub('content/site.json'), 'utf8'))
const favicon = readFileSync(pub('favicon.svg'))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(favicon, { density: 600 }).resize(size, size).png().toFile(pub(file))
}

const { identity, hero } = site
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="c" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="#8B7DFF"/><stop offset="0.55" stop-color="#5A46E6"/><stop offset="1" stop-color="#3B2DB4"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0A0D1C"/>
  <g stroke="#1E2546" stroke-width="1" opacity="0.6">
    ${Array.from({ length: 22 }, (_, i) => `<line x1="${i * 56}" y1="0" x2="${i * 56}" y2="630"/>`).join('')}
    ${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 56}" x2="1200" y2="${i * 56}"/>`).join('')}
  </g>
  <circle cx="960" cy="315" r="210" fill="url(#c)"/>
  <rect x="70" y="80" width="56" height="56" rx="12" fill="#7366FF"/>
  <text x="98" y="117" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="22" fill="#FFFFFF">RG</text>
  <rect x="146" y="92" width="380" height="32" rx="6" fill="#1E1B4B"/>
  <text x="162" y="114" font-family="Arial, sans-serif" font-weight="700" font-size="15" letter-spacing="2" fill="#C7C1FF">${esc(hero.eyebrow.toUpperCase())}</text>
  <text x="70" y="250" font-family="Arial, sans-serif" font-weight="700" font-size="64" letter-spacing="-2" fill="#F3F4FB">${esc(hero.greeting ?? 'Bonjour, je suis')}</text>
  <text x="70" y="330" font-family="Arial, sans-serif" font-weight="700" font-size="64" letter-spacing="-2" fill="#7366FF">${esc(identity.firstName)}</text>
  <text x="70" y="392" font-family="Arial, sans-serif" font-weight="600" font-size="30" fill="#F3F4FB">Je transforme les idées</text>
  <text x="70" y="432" font-family="Arial, sans-serif" font-weight="600" font-size="30" fill="#F3F4FB">en expériences digitales.</text>
  <text x="70" y="520" font-family="Arial, sans-serif" font-weight="600" font-size="24" fill="#F3F4FB">${esc(identity.shortName)} ${esc(identity.lastName)}</text>
  <text x="70" y="556" font-family="Arial, sans-serif" font-size="19" fill="#9AA2C4">${esc(hero.domains.join('  ·  '))}</text>
</svg>`

const layers = []
const photo = identity.photo ? pub(identity.photo.replace(/^\//, '')) : ''
if (photo && existsSync(photo)) {
  // Portrait découpé en cercle, posé sur le cercle violet.
  const d = 372
  const mask = Buffer.from(`<svg width="${d}" height="${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}" fill="#fff"/></svg>`)
  const round = await sharp(photo).resize(d, d, { fit: 'cover', position: 'top' }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
  layers.push({ input: round, left: 960 - d / 2, top: 315 - d / 2 })
}
await sharp(Buffer.from(og)).composite(layers).png({ compressionLevel: 9 }).toFile(pub('og-image.png'))
console.log('Images générées dans public/')
