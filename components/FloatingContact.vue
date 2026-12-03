<script setup lang="ts">
// Always-visible contact buttons, bottom-right: Instagram (round) above a WhatsApp pill.
// Hidden while the mobile menu is open (the menu has its own WhatsApp button).
const { t } = useI18n()
const { whatsappLink, instagramUrl } = useContact()
const menuOpen = useState('menuOpen', () => false)
</script>

<template>
  <aside
    v-show="!menuOpen"
    :aria-label="t('nav.contact')"
    class="fixed right-4 z-50 flex flex-col items-end gap-3 sm:right-6"
    style="bottom: calc(env(safe-area-inset-bottom, 0px) + 1rem)"
  >
    <a
      :href="instagramUrl"
      target="_blank"
      rel="noopener"
      class="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-ivory text-ink shadow-[0_6px_20px_rgba(20,18,16,0.18)] transition-transform duration-300 ease-soft hover:-translate-y-0.5"
      :aria-label="`${t('a11y.instagram')} ${t('a11y.opensNewTab')}`"
    >
      <AppIcon name="instagram" :size="22" />
    </a>
    <a
      :href="whatsappLink()"
      target="_blank"
      rel="noopener"
      class="flex min-h-[56px] items-center gap-2.5 rounded-full bg-ink py-3 pl-4 pr-5 text-ivory shadow-[0_8px_28px_rgba(20,18,16,0.32)] ring-1 ring-gold/60 transition-transform duration-300 ease-soft hover:-translate-y-0.5"
    >
      <span class="flex h-8 w-8 items-center justify-center rounded-full bg-ivory text-ink">
        <AppIcon name="whatsapp" :size="18" />
      </span>
      <span class="text-[0.9375rem] font-medium">{{ t('cta.chat') }}</span>
      <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
    </a>
  </aside>
</template>
