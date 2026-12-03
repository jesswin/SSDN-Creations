<script setup lang="ts">
import { designs, formatINR } from '~/data/designs'

const { t } = useI18n()
const localePath = useLocalePath()
const siteUrl = useRuntimeConfig().public.siteUrl
const { business, contact, city, district, state, timings, instagramUrl } = useContact()

// <html lang>, canonical, hreflang alternates (+ x-default), og:locale
const i18nHead = useLocaleHead({ seo: true })

const waDigits = String(contact.whatsapp).replace(/\D/g, '')
const isPlaceholder = (v: string) => v.startsWith('[')
const prices = designs.map(d => d.price)
const homeUrl = computed(() => (localePath('/') === '/' ? `${siteUrl}/` : `${siteUrl}${localePath('/')}`))

// Structured data for Google: the business, the website, and the money garland designs (making charges)
const jsonLd = computed(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#business`,
    'name': business.name,
    'description': t('meta.homeDescription', { city: city.value, district: district.value }),
    'url': homeUrl.value,
    'image': `${siteUrl}/og.jpg`,
    'logo': `${siteUrl}/icon-512.png`,
    'telephone': `+${waDigits}`,
    'priceRange': `${formatINR(Math.min(...prices))}–${formatINR(Math.max(...prices))}`,
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': city.value,
      'addressRegion': state.value,
      'postalCode': contact.postalCode,
      'addressCountry': 'IN',
    },
    'areaServed': { '@type': 'City', 'name': city.value },
    ...(isPlaceholder(timings.value) ? {} : { openingHours: timings.value }),
    'sameAs': [instagramUrl],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': t('collections.items.moneyGarland.name'),
      'itemListElement': designs.map(d => ({
        '@type': 'Offer',
        'name': `${t('collections.items.moneyGarland.name')} – ${t('gallery.design', { n: d.number })}`,
        'description': t('gallery.makingShort'),
        'price': d.price,
        'priceCurrency': 'INR',
        'image': `${siteUrl}/gallery/${d.number}-${d.key}.jpg`,
        'areaServed': city.value,
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    'name': business.name,
    'url': homeUrl.value,
    'inLanguage': i18nHead.value.htmlAttrs?.lang,
    'publisher': { '@id': `${siteUrl}/#business` },
  },
])

useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang, dir: 'ltr' },
  link: [
    ...(i18nHead.value.link || []),
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  meta: [
    ...(i18nHead.value.meta || []),
    { name: 'author', content: business.name },
    { name: 'application-name', content: business.name },
    { name: 'apple-mobile-web-app-title', content: business.name },
    { name: 'format-detection', content: 'telephone=no' },
    { name: 'geo.region', content: 'IN-GJ' },
    { name: 'geo.placename', content: city.value },
  ],
  script: [{ key: 'ld-site', type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd.value) }],
}))
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <main id="main" tabindex="-1" class="flex-1 outline-none">
      <NuxtPage />
    </main>
    <SiteFooter />
    <FloatingContact />
  </div>
</template>
