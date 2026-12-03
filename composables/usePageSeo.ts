// Per-page, per-locale meta: title, description, robots, Open Graph, Twitter,
// a page-specific share image, and BreadcrumbList structured data.
// Canonical, hreflang, og:url and og:locale come from useLocaleHead() in app.vue;
// site-wide tags (icons, manifest, geo, author, LocalBusiness/WebSite JSON-LD) live there too.
import { moneyGarlandFrom, formatINR } from '~/data/designs'

type Page = 'home' | 'gallery' | 'about' | 'notFound'

const OG_IMAGE: Record<Page, string> = {
  home: '/og.jpg',
  gallery: '/og-gallery.jpg',
  about: '/og-about.jpg',
  notFound: '/og.jpg',
}
const PATH: Record<Page, string> = { home: '/', gallery: '/gallery', about: '/about', notFound: '/' }

export function usePageSeo(page: Page) {
  const { t } = useI18n()
  const localePath = useLocalePath()
  const siteUrl = useRuntimeConfig().public.siteUrl
  const { city, district } = useContact()

  const params = computed(() => ({ city: city.value, district: district.value, price: formatINR(moneyGarlandFrom) }))
  const title = () => t(`meta.${page}Title`, params.value)
  const description = () => t(`meta.${page}Description`, params.value)
  const image = `${siteUrl}${OG_IMAGE[page]}`
  const imageAlt = () => t(`meta.${page === 'notFound' ? 'home' : page}OgAlt`)
  const robots = page === 'notFound' ? 'noindex, follow' : 'index, follow, max-image-preview:large'

  useSeoMeta({
    title,
    description,
    robots,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogSiteName: () => t('meta.siteName'),
    ogImage: image,
    ogImageSecureUrl: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: imageAlt,
  })

  if (page === 'gallery' || page === 'about') {
    const url = (path: string) => `${siteUrl}${localePath(path) === '/' ? '' : localePath(path)}` || `${siteUrl}/`
    useHead(() => ({
      script: [{
        key: 'ld-breadcrumb',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': t('nav.home'), 'item': url('/') || `${siteUrl}/` },
            { '@type': 'ListItem', 'position': 2, 'name': t(`nav.${page}`), 'item': url(PATH[page]) },
          ],
        }),
      }],
    }))
  }
}
