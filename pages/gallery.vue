<script setup lang="ts">
usePageSeo('gallery')
const { t } = useI18n()
const { whatsappLink } = useContact()
</script>

<template>
  <div class="page-x pb-24 pt-12 lg:pb-32 lg:pt-20">
    <SectionHeading as="h1" :eyebrow="t('gallery.eyebrow')" :title="t('gallery.pageTitle')" :intro="t('gallery.pageIntro')" />
    <div class="mt-12 lg:mt-16">
      <GalleryGrid :eager="2" />
    </div>
    <div class="mt-16 flex flex-col items-center gap-6 border-t border-line pt-14 text-center">
      <p class="display max-w-xl text-3xl sm:text-4xl">{{ t('tagline.packing') }}</p>
      <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn-primary">
        <AppIcon name="whatsapp" :size="18" />
        {{ t('cta.whatsapp') }}
        <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
      </a>
    </div>
  </div>
</template>
