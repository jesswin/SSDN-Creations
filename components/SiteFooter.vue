<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { business, instagramUrl, instagramHandle } = useContact()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line">
    <div class="page-x grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
      <div class="lg:col-span-5">
        <p class="font-display text-xl tracking-[0.24em] text-ink" translate="no">{{ business.wordmark }}</p>
        <p class="mt-4 max-w-sm text-stone">{{ t('tagline.trousseau') }}</p>
        <p class="label mt-6 text-gold-ink">
          {{ t('tagline.handmade') }}<span class="mx-2 text-gold" aria-hidden="true">|</span>{{ t('tagline.customized') }}<span class="mx-2 text-gold" aria-hidden="true">|</span>{{ t('tagline.unique') }}
        </p>
      </div>
      <nav :aria-label="t('a11y.footerNav')" class="lg:col-span-4">
        <ul class="grid grid-cols-2 gap-x-6">
          <li><NuxtLink :to="{ path: localePath('/'), hash: '#collections' }" class="inline-flex min-h-[44px] min-w-[44px] items-center text-ink hover:text-stone">{{ t('nav.collections') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/gallery')" class="inline-flex min-h-[44px] min-w-[44px] items-center text-ink hover:text-stone">{{ t('nav.gallery') }}</NuxtLink></li>
          <li><NuxtLink :to="{ path: localePath('/'), hash: '#process' }" class="inline-flex min-h-[44px] min-w-[44px] items-center text-ink hover:text-stone">{{ t('nav.process') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/about')" class="inline-flex min-h-[44px] min-w-[44px] items-center text-ink hover:text-stone">{{ t('nav.about') }}</NuxtLink></li>
          <li><NuxtLink :to="{ path: localePath('/'), hash: '#faq' }" class="inline-flex min-h-[44px] min-w-[44px] items-center text-ink hover:text-stone">{{ t('nav.faq') }}</NuxtLink></li>
          <li><NuxtLink :to="{ path: localePath('/'), hash: '#contact' }" class="inline-flex min-h-[44px] min-w-[44px] items-center text-ink hover:text-stone">{{ t('nav.contact') }}</NuxtLink></li>
        </ul>
      </nav>
      <div class="lg:col-span-3 lg:text-right">
        <a :href="instagramUrl" target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center gap-2 text-ink hover:text-stone">
          <AppIcon name="instagram" :size="18" />
          <span translate="no">&#64;{{ instagramHandle }}</span>
          <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
        </a>
      </div>
    </div>
    <div class="border-t border-line">
      <div class="page-x flex flex-col gap-1 pb-36 pt-6 text-sm text-stone sm:flex-row sm:justify-between sm:pb-6 lg:pr-72">
        <p>&copy; {{ year }} {{ business.name }}. {{ t('footer.rights') }}</p>
        <p>{{ t('footer.madeBy') }}</p>
      </div>
    </div>
  </footer>
</template>
