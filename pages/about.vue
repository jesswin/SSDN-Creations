<script setup lang="ts">
usePageSeo('about')
const { t } = useI18n()
const { whatsappLink } = useContact()
const values = ['handmade', 'customized', 'unique'] as const
</script>

<template>
  <div>
    <section class="page-x grid gap-12 pb-20 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-32 lg:pt-20">
      <div class="lg:col-span-6">
        <SectionHeading as="h1" :eyebrow="t('about.eyebrow')" :title="t('about.title')" />
        <p class="display mt-10 text-2xl leading-snug text-ink sm:text-[1.75rem]">{{ t('about.lead') }}</p>
        <div class="mt-8 max-w-xl space-y-5 text-stone">
          <p>{{ t('about.story1') }}</p>
          <p>{{ t('about.story2') }}</p>
        </div>
      </div>
      <div class="mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:max-w-none">
        <ArchImage
          src="/gallery/03-money-garland-green-rosettes.jpg"
          :alt="t('gallery.alt.money-garland-green-rosettes')"
          position="50% 25%"
          ratio="3 / 4"
          sizes="xs:100vw sm:448px lg:40vw"
          eager
        />
      </div>
    </section>

    <section aria-labelledby="values-title" class="border-t border-line bg-sand/50 py-20 lg:py-28">
      <div class="page-x">
        <h2 id="values-title" class="display text-[2.25rem] sm:text-5xl">{{ t('about.valuesTitle') }}</h2>
        <ul class="mt-12 grid gap-x-10 sm:grid-cols-3">
          <li v-for="v in values" :key="v" v-reveal class="border-t border-ink/80 pb-10 pt-6">
            <h3 class="text-2xl">{{ t(`tagline.${v}`) }}</h3>
            <p class="mt-3 text-stone">{{ t(`about.values.${v}`) }}</p>
          </li>
        </ul>
        <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn-primary mt-6">
          <AppIcon name="whatsapp" :size="18" />
          {{ t('cta.whatsapp') }}
          <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
        </a>
      </div>
    </section>
  </div>
</template>
