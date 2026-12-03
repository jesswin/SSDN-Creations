<script setup lang="ts">
usePageSeo('home')
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div>
    <HeroSection />
    <CollectionsSection />
    <ProcessSection />
    <OccasionsSection />

    <section id="gallery" aria-labelledby="gallery-title" class="border-t border-line py-20 lg:py-32">
      <div class="page-x">
        <div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="gallery-title"
            :eyebrow="t('gallery.eyebrow')"
            :title="t('gallery.title')"
            :intro="t('gallery.intro')"
          />
          <NuxtLink :to="localePath('/gallery')" class="label group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-ink">
            <span class="link-underline">{{ t('cta.viewGallery') }}</span>
            <AppIcon name="arrow" :size="16" class="transition-transform duration-300 group-hover:translate-x-1" />
          </NuxtLink>
        </div>
        <div class="mt-12 lg:mt-16">
          <GalleryGrid :limit="8" />
        </div>
      </div>
    </section>

    <FaqSection />
    <ContactSection />
  </div>
</template>
