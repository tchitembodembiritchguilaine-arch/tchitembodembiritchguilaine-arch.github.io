// Génère les icônes PNG et l'image Open Graph à partir de SVG.
// Usage : npm run images (à relancer après avoir modifié le nom ou le titre).
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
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
  <rect width="1200" height="630" fill="#F8F8F5"/>
  <g stroke="#E8E8E5" stroke-width="1">
    ${Array.from({ length: 20 }, (_, i) => `<line x1="${i * 64}" y1="0" x2="${i * 64}" y2="630"/>`).join('')}
  </g>
  <rect x="80" y="80" width="56" height="56" rx="14" fill="#111111"/>
  <text x="92" y="118" font-family="Arial, sans-serif" font-weight="700" font-size="22" fill="#F8F8F5">R</text>
  <text x="108" y="120" font-family="Georgia, serif" font-style="italic" font-size="25" fill="#7CC2A1">G</text>
  <text x="160" y="116" font-family="Arial, sans-serif" font-size="22" fill="#5D5D58" letter-spacing="3">PORTFOLIO</text>
  <text x="80" y="300" font-family="Arial, sans-serif" font-weight="600" font-size="78" letter-spacing="-3" fill="#111111">Je transforme les idées</text>
  <text x="80" y="390" font-family="Arial, sans-serif" font-weight="600" font-size="78" letter-spacing="-3" fill="#111111">en <tspan font-family="Georgia, serif" font-style="italic" font-weight="400" fill="#1E6B50">expériences digitales.</tspan></text>
  <line x1="80" y1="480" x2="1120" y2="480" stroke="#CFCFC9"/>
  <text x="80" y="540" font-family="Arial, sans-serif" font-weight="600" font-size="30" fill="#111111">${esc(identity.shortName)} ${esc(identity.lastName)}</text>
  <text x="80" y="580" font-family="Arial, sans-serif" font-size="22" fill="#5D5D58">${esc(hero.domains.join('  ·  '))}</text>
  <text x="1120" y="540" text-anchor="end" font-family="Arial, sans-serif" font-size="22" fill="#1E6B50">${esc(identity.location)}</text>
</svg>`
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(pub('og-image.png'))
console.log('Images générées dans public/')
