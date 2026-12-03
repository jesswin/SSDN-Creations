// Scans public/gallery at build time and exposes the photo list as `#gallery`.
// Drop a .jpg/.jpeg/.png/.webp/.avif file into public/gallery and it appears on the site.
// Files are sorted by name, so prefix them with numbers (01-, 02-…) to control the order.
import { defineNuxtModule, addTemplate, updateTemplates } from '@nuxt/kit'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import { imageSize } from 'image-size'

export interface GalleryPhoto {
  /** Public path, e.g. /gallery/01-money-garland.jpg */
  src: string
  /** Alt-text key: file name without the number prefix and extension */
  key: string
  width: number
  height: number
}

const EXT = /\.(jpe?g|png|webp|avif)$/i

function scan(dir: string): GalleryPhoto[] {
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter(f => EXT.test(f) && !f.startsWith('.'))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map((file) => {
      const { width = 1, height = 1 } = imageSize(readFileSync(join(dir, file)))
      return {
        src: `/gallery/${file}`,
        key: file.replace(EXT, '').replace(/^\d+[-_ ]*/, ''),
        width,
        height,
      }
    })
}

export default defineNuxtModule({
  meta: { name: 'gallery' },
  setup(_, nuxt) {
    const dir = join(nuxt.options.rootDir, 'public', 'gallery')
    const template = addTemplate({
      filename: 'gallery.mjs',
      write: true,
      getContents: () => `export default ${JSON.stringify(scan(dir), null, 2)}`,
    })
    addTemplate({
      filename: 'types/gallery.d.ts',
      getContents: () => `declare module '#gallery' {
  const photos: { src: string, key: string, width: number, height: number }[]
  export default photos
}`,
    })
    nuxt.options.alias['#gallery'] = template.dst
    nuxt.hook('prepare:types', ({ references }) => {
      references.push({ path: join(nuxt.options.buildDir, 'types/gallery.d.ts') })
    })
    // Refresh the list when photos are added/removed during `npm run dev`
    nuxt.hook('builder:watch', (_event, path) => {
      const rel = relative(nuxt.options.rootDir, join(nuxt.options.rootDir, path))
      if (rel.startsWith(join('public', 'gallery'))) {
        updateTemplates({ filter: t => t.filename === 'gallery.mjs' })
      }
    })
  },
})
