// https://nuxt.com/docs/api/configuration/nuxt-config

// The public address of the site, used for canonical/hreflang links, sitemap and OG tags.
// [SITE URL] – replace with your real domain once you have it, or set NUXT_PUBLIC_SITE_URL.
const SITE_URL = (process.env.NUXT_PUBLIC_SITE_URL || 'https://www.example.com').replace(/\/$/, '')

const pages = ['/', '/gallery', '/about']
const localePrefixes = ['', '/hi', '/gu']

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: true,

  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', '@nuxt/image', '@nuxt/fonts', '~/modules/gallery'],

  css: ['~/assets/css/main.css'],
  tailwindcss: { cssPath: false },

  runtimeConfig: {
    public: { siteUrl: SITE_URL },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [{ name: 'theme-color', content: '#FAF7F2' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  i18n: {
    // Locale files live in ./locales (en.json, hi.json, gu.json)
    restructureDir: '.',
    langDir: 'locales',
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    baseUrl: SITE_URL,
    locales: [
      { code: 'en', language: 'en-IN', name: 'English', file: 'en.json' },
      { code: 'hi', language: 'hi-IN', name: 'हिन्दी', file: 'hi.json' },
      { code: 'gu', language: 'gu-IN', name: 'ગુજરાતી', file: 'gu.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'ssdn_lang',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'en',
    },
  },

  image: {
    format: ['avif', 'webp'],
    quality: 55,
    screens: { xs: 320, sm: 640, md: 768, lg: 1024, xl: 1280, xxl: 1536 },
  },

  // Fonts are self-hosted at build time. Every family is declared, but the CSS for each
  // locale only names its own families, so browsers download only that locale's files.
  // Not preloaded: metric-matched fallbacks avoid layout shift while they swap in.
  fonts: {
    defaults: {
      subsets: ['latin', 'devanagari', 'gujarati'],
      styles: ['normal'],
      preload: false,
    },
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 500], global: true },
      { name: 'Inter', provider: 'google', weights: [400, 500], global: true },
      { name: 'Tiro Devanagari Hindi', provider: 'google', weights: [400], global: true },
      { name: 'Mukta', provider: 'google', weights: [400, 500], global: true },
      { name: 'Noto Serif Gujarati', provider: 'google', weights: [400], global: true },
      { name: 'Hind Vadodara', provider: 'google', weights: [400, 500], global: true },
    ],
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [
        ...localePrefixes.flatMap(p => pages.map(page => (p + (page === '/' ? '' : page)) || '/')),
        '/sitemap.xml',
        '/robots.txt',
      ],
    },
  },

  typescript: { strict: true },
})
