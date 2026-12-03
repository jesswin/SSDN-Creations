// Builds the social-sharing images and app icons:
//   public/og.jpg          home page   (hero photo in the arch)
//   public/og-gallery.jpg  gallery     (three designs in arches)
//   public/og-about.jpg    about page
//   public/favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png  (from public/favicon.svg)
//
//   npm run og
//
// Re-run after changing the hero photo or the headline.
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

// Lowest making charge, read from data/designs.ts
const minPrice = Math.min(...[...readFileSync('data/designs.ts', 'utf8').matchAll(/price:\s*(\d+)/g)].map(m => Number(m[1])))

const W = 1200
const H = 630
const IVORY = '#FAF7F2'
const INK = '#141210'
const GOLD = '#B8955A'
const SERIF = `'Cormorant Garamond', 'Times New Roman', Georgia, serif`
const SANS = `'Inter', 'Helvetica Neue', Arial, sans-serif`

async function arch(src, w, h, position = 'centre') {
  const photo = await sharp(src).resize(w, h, { fit: 'cover', position }).modulate({ saturation: 0.9 }).toBuffer()
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><path d="M0 ${h} V${w / 2} A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2} V${h} Z" fill="#fff"/></svg>`)
  return sharp(photo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
}

function text({ line, label, kicker }) {
  return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="90" y="190" width="40" height="1.5" fill="${GOLD}"/>
  ${kicker ? `<text x="145" y="196" font-family="${SANS}" font-size="15" letter-spacing="4" fill="#7A5E34">${kicker}</text>` : ''}
  <text x="90" y="275" font-family="${SERIF}" font-size="44" letter-spacing="9" fill="${INK}">SSDN</text>
  <text x="90" y="330" font-family="${SERIF}" font-size="44" letter-spacing="9" fill="${INK}">CREATIONS</text>
  <text x="90" y="400" font-family="${SERIF}" font-size="34" fill="${INK}">${line}</text>
  <text x="90" y="455" font-family="${SANS}" font-size="16" letter-spacing="4" fill="#5E5850">${label}</text>
</svg>`)
}

async function card(file, layers, copy) {
  await sharp({ create: { width: W, height: H, channels: 3, background: IVORY } })
    .composite([...layers, { input: text(copy), left: 0, top: 0 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(file)
  console.log(`${file} written`)
}

const label = 'CUSTOM ORDERS ACCEPTED  |  GANDHIDHAM'

// Home: hero photo
await card('public/og.jpg',
  [{ input: await arch('public/images/hero.jpg', 420, 560, 'north'), left: W - 420 - 90, top: H - 560 }],
  { line: 'Luxury Hampers &amp; Trousseau Packing', label })

// Gallery: three designs side by side
const g = ['01-money-garland-pastel-rosettes', '03-money-garland-green-rosettes', '05-money-garland-orange-notes']
await card('public/og-gallery.jpg',
  await Promise.all(g.map(async (f, i) => { const h = i === 1 ? 460 : 400; return { input: await arch(`public/gallery/${f}.jpg`, 170, h, 'north'), left: 630 + i * 185, top: H - h } })),
  { line: 'Money Garland Designs &amp; Rates', label: `MAKING CHARGES FROM ₹${minPrice}`, kicker: 'GALLERY' })

// About
await card('public/og-about.jpg',
  [{ input: await arch('public/gallery/03-money-garland-green-rosettes.jpg', 420, 560, 'north'), left: W - 420 - 90, top: H - 560 }],
  { line: 'Handmade gifting in Gandhidham', label, kicker: 'OUR STORY' })

// Icons from the SVG favicon
for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp('public/favicon.svg', { density: 600 }).resize(size, size).png().toFile(`public/${file}`)
  console.log(`public/${file} written`)
}
