<script setup lang="ts">
const { t } = useI18n()
const { whatsappLink, whatsappDisplay, instagramUrl, instagramDm, instagramHandle, city, location, timings } = useContact()
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" class="on-ink bg-ink py-20 text-ivory lg:py-32">
    <div class="page-x grid gap-14 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-6">
        <SectionHeading
          id="contact-title"
          dark
          :eyebrow="t('contact.eyebrow')"
          :title="t('contact.title')"
          :intro="t('contact.intro')"
        />
        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn-light">
            <AppIcon name="whatsapp" :size="18" />
            {{ t('cta.whatsapp') }}
            <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
          </a>
          <a :href="instagramDm" target="_blank" rel="noopener" class="btn-outline-light">
            <AppIcon name="instagram" :size="18" />
            {{ t('cta.instagramDm') }}
            <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
          </a>
        </div>
      </div>
      <dl class="border-b border-ivory/20 lg:col-span-5 lg:col-start-8 lg:self-end">
        <div class="grid grid-cols-[7rem_1fr] gap-4 border-t border-ivory/20 py-3 sm:grid-cols-[9rem_1fr]">
          <dt class="label flex min-h-[44px] items-center text-gold">{{ t('contact.whatsapp') }}</dt>
          <dd>
            <a :href="whatsappLink()" target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center"><span class="link-underline">{{ whatsappDisplay }}</span><span class="sr-only"> {{ t('a11y.opensNewTab') }}</span></a>
          </dd>
        </div>
        <div class="grid grid-cols-[7rem_1fr] gap-4 border-t border-ivory/20 py-3 sm:grid-cols-[9rem_1fr]">
          <dt class="label flex min-h-[44px] items-center text-gold">{{ t('contact.instagram') }}</dt>
          <dd>
            <a :href="instagramUrl" target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center" translate="no"><span class="link-underline">&#64;{{ instagramHandle }}</span><span class="sr-only"> {{ t('a11y.opensNewTab') }}</span></a>
          </dd>
        </div>
        <div class="grid grid-cols-[7rem_1fr] gap-4 border-t border-ivory/20 py-3 sm:grid-cols-[9rem_1fr]">
          <dt class="label flex min-h-[44px] items-center text-gold">{{ t('contact.location') }}</dt>
          <dd class="flex min-h-[44px] flex-col justify-center">
            <span>{{ location }}</span>
            <span class="text-sm text-ivory-dim">{{ t('announce.serving', { city }) }}</span>
          </dd>
        </div>
        <div class="grid grid-cols-[7rem_1fr] gap-4 border-t border-ivory/20 py-3 sm:grid-cols-[9rem_1fr]">
          <dt class="label flex min-h-[44px] items-center text-gold">{{ t('contact.timings') }}</dt>
          <dd class="flex min-h-[44px] items-center">{{ timings }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
