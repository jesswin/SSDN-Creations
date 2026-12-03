// One-off helper: copies the original photos from ./photos into ./public/gallery
// with descriptive file names, light crops and stripped metadata (no GPS etc.).
//
//   npm run photos
//
// New photos do NOT need this script: drop any .jpg/.png/.webp into
// public/gallery and the site picks it up automatically (see README).
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'photos'
const OUT = 'public/gallery'
const MAX = 2000 // longest edge in px; @nuxt/image makes the small responsive sizes

// file → output name (number prefix = gallery order), optional crop/rotate.
// cropTop removes text that was baked into the photo (the header already shows the wordmark).
const PHOTOS = [
  // Designs 01–07 from the rate cards come first (see data/designs.ts for prices)
  ['WhatsApp Image 2026-12-03 at 11.22.11.jpeg', '01-money-garland-pastel-rosettes'], // Design 01
  ['WhatsApp Image 2026-12-03 at 11.21.56.jpeg', '02-money-garland-rose-ribbon'], // Design 02
  ['WhatsApp Image 2026-12-03 at 11.22.12.jpeg', '03-money-garland-green-rosettes'], // Design 03
  ['WhatsApp Image 2026-12-03 at 11.22.16 (1).jpeg', '04-money-garland-lime-notes'], // Design 04
  ['WhatsApp Image 2026-12-03 at 11.22.17 (1).jpeg', '05-money-garland-orange-notes'], // Design 05
  ['WhatsApp Image 2026-12-03 at 11.22.13.jpeg', '06-money-garland-fan-medallion'], // Design 06
  ['WhatsApp Image 2026-12-03 at 11.22.14.jpeg', '07-money-garland-star-medallion', { rotate: 270 }], // Design 07
  ['WhatsApp Image 2026-12-03 at 11.22.18 (1).jpeg', '08-shagun-coconuts', { cropTop: 222 }],
  ['WhatsApp Image 2026-12-03 at 11.22.17.jpeg', '09-money-garland-sunburst'],
  ['WhatsApp Image 2026-12-03 at 11.22.19.jpeg', '10-money-garland-initials', { cropTop: 236 }],
  ['WhatsApp Image 2026-12-03 at 11.22.17 (2).jpeg', '11-money-garland-chocolate'],
  ['WhatsApp Image 2026-12-03 at 11.22.18.jpeg', '12-money-garland-classic'],
  ['WhatsApp Image 2026-12-03 at 11.22.18 (2).jpeg', '13-money-garland-roses-dark', { cropTop: 185 }],
  // Not copied:
  //  11.22.16.jpeg      – screenshot of another creator's Instagram post
  //  11.22.19 (1).jpeg  – exact duplicate of 11.22.19.jpeg
]

await mkdir(OUT, { recursive: true })

for (const [file, name, opts = {}] of PHOTOS) {
  const input = join(SRC, file)
  if (!existsSync(input)) {
    console.warn(`skip (missing): ${file}`)
    continue
  }
  let img = sharp(input).rotate() // honour EXIF orientation
  if (opts.rotate) img = sharp(await img.toBuffer()).rotate(opts.rotate)
  if (opts.cropTop) {
    const buf = await img.toBuffer()
    const { width, height } = await sharp(buf).metadata()
    img = sharp(buf).extract({ left: 0, top: opts.cropTop, width, height: height - opts.cropTop })
  }
  const out = join(OUT, `${name}.jpg`)
  await img
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out) // sharp drops EXIF/GPS metadata by default
  const meta = await sharp(out).metadata()
  console.log(`${out}  ${meta.width}x${meta.height}`)
}

// Hero: a 3:4 crop of Design 01 so phones only download what the arch shows.
// HERO_FOCUS is how far down the crop sits (0 = top, 1 = bottom).
const HERO_SRC = join(OUT, '01-money-garland-pastel-rosettes.jpg')
const HERO_FOCUS = 0.22
await mkdir('public/images', { recursive: true })
{
  const { width, height } = await sharp(HERO_SRC).metadata()
  const h = Math.min(height, Math.round(width * 4 / 3))
  await sharp(HERO_SRC)
    .extract({ left: 0, top: Math.round((height - h) * HERO_FOCUS), width, height: h })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile('public/images/hero.jpg')
  console.log('public/images/hero.jpg (3:4 hero crop)')
}
