<script setup lang="ts">
import { heroImage } from '~/data/collections'

const { t } = useI18n()
const { whatsappLink, city } = useContact()
</script>

<template>
  <section aria-labelledby="hero-title" class="page-x grid items-center gap-10 pb-16 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-16">
    <div class="lg:col-span-6">
      <p class="mb-7 inline-flex min-h-[36px] items-center gap-2.5 rounded-full border border-gold px-4 text-[0.875rem] font-medium text-ink">
        <span class="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
        {{ t('announce.custom') }}
      </p>
      <p class="label flex flex-wrap items-center gap-x-3 text-gold-ink">
        <span>{{ t('tagline.handmade') }}</span>
        <span class="h-3 w-px bg-gold" aria-hidden="true" />
        <span>{{ t('tagline.customized') }}</span>
        <span class="h-3 w-px bg-gold" aria-hidden="true" />
        <span>{{ t('tagline.unique') }}</span>
      </p>
      <h1 id="hero-title" class="display mt-6 text-[2.75rem] text-ink sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem]">
        {{ t('hero.title') }}
      </h1>
      <p class="mt-6 max-w-md text-[1.0625rem] text-stone sm:text-lg">
        {{ t('hero.subtitle') }}
      </p>
      <div class="mt-9 flex flex-col gap-3 sm:flex-row">
        <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn-primary">
          <AppIcon name="whatsapp" :size="18" />
          {{ t('cta.whatsapp') }}
          <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
        </a>
        <a href="#collections" class="btn-outline">
          {{ t('cta.collections') }}
        </a>
      </div>
      <p class="mt-5 text-sm text-stone">{{ t('announce.serving', { city }) }}</p>
    </div>
    <div class="mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:max-w-none">
      <ArchImage
        :src="heroImage.src"
        :alt="t('hero.imageAlt')"
        :position="heroImage.position"
        ratio="3 / 4"
        sizes="xs:100vw sm:448px lg:42vw xl:540px"
        :quality="40"
        eager
      />
    </div>
  </section>
</template>
