export default defineEventHandler((event) => {
  const site = useRuntimeConfig().public.siteUrl as string
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
})
