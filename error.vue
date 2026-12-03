<script setup lang="ts">
// 404 / error page: localized, noindex, same header/footer as the rest of the site.
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
usePageSeo('notFound')
const { t } = useI18n()
const localePath = useLocalePath()
const { whatsappLink } = useContact()
const i18nHead = useLocaleHead()
useHead(() => ({ htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang } }))
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <main id="main" tabindex="-1" class="page-x flex flex-1 flex-col items-start justify-center py-24 outline-none">
      <SectionHeading as="h1" :eyebrow="String(props.error?.statusCode || 404)" :title="t('error.title')" :intro="t('error.text')" />
      <div class="mt-10 flex flex-col gap-3 sm:flex-row">
        <NuxtLink :to="localePath('/')" class="btn-primary">{{ t('cta.backHome') }}</NuxtLink>
        <NuxtLink :to="localePath('/gallery')" class="btn-outline">{{ t('cta.viewGallery') }}</NuxtLink>
        <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn-outline">
          <AppIcon name="whatsapp" :size="18" />
          {{ t('cta.whatsapp') }}
          <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
        </a>
      </div>
    </main>
    <SiteFooter />
    <FloatingContact />
  </div>
</template>
