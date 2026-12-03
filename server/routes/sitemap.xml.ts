// sitemap.xml with every page in all three languages, cross-linked with hreflang.
// Prerendered to a static file by `npm run generate`.
const PAGES = ['/', '/gallery', '/about']
const LOCALES = [
  { prefix: '', hreflang: 'en-IN' },
  { prefix: '/hi', hreflang: 'hi-IN' },
  { prefix: '/gu', hreflang: 'gu-IN' },
]

export default defineEventHandler((event) => {
  const site = useRuntimeConfig().public.siteUrl as string
  const url = (prefix: string, page: string) => `${site}${prefix}${page === '/' ? '' : page}` || `${site}/`
  const loc = (prefix: string, page: string) => (prefix === '' && page === '/' ? `${site}/` : url(prefix, page))

  const entries = PAGES.flatMap(page =>
    LOCALES.map(({ prefix }) => {
      const alternates = LOCALES.map(
        l => `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${loc(l.prefix, page)}"/>`,
      )
      alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('', page)}"/>`)
      return `  <url>\n    <loc>${loc(prefix, page)}</loc>\n${alternates.join('\n')}\n  </url>`
    }),
  )

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
})
