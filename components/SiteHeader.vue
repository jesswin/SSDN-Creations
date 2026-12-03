<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { business, whatsappLink, city } = useContact()
const route = useRoute()
// 'SSDN CREATIONS' → two lines on small phones
const stackedWordmark = business.wordmark.replace(/ (?=\S+$)/, '\n')

const open = useState('menuOpen', () => false)
const toggle = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
const headerEl = ref<HTMLElement>()
// The panel starts where the header ends (the announcement strip may sit above it)
const panelTop = ref<number>()

const links = computed(() => [
  { label: t('nav.collections'), to: { path: localePath('/'), hash: '#collections' } },
  { label: t('nav.process'), to: { path: localePath('/'), hash: '#process' } },
  { label: t('nav.occasions'), to: { path: localePath('/'), hash: '#occasions' } },
  { label: t('nav.gallery'), to: localePath('/gallery') },
  { label: t('nav.about'), to: localePath('/about') },
  { label: t('nav.faq'), to: { path: localePath('/'), hash: '#faq' } },
  { label: t('nav.contact'), to: { path: localePath('/'), hash: '#contact' } },
])

function close(returnFocus = false) {
  open.value = false
  if (returnFocus) nextTick(() => toggle.value?.focus())
}

watch(open, async (isOpen) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    panelTop.value = headerEl.value?.getBoundingClientRect().bottom
    await nextTick()
    panel.value?.querySelector<HTMLElement>('a')?.focus()
  }
})
watch(() => route.fullPath, () => close())

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close(true)
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory">
    {{ t('a11y.skip') }}
  </a>
  <aside :aria-label="t('announce.custom')" class="on-ink bg-ink">
  <a
    :href="whatsappLink()"
    target="_blank"
    rel="noopener"
    class="flex min-h-[44px] flex-wrap items-center justify-center gap-x-3 bg-ink px-4 py-2 text-center text-ivory"
  >
    <span class="label inline-flex items-center gap-2">
      <span class="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
      {{ t('announce.custom') }}
    </span>
    <span class="h-3 w-px bg-ivory/30" aria-hidden="true" />
    <span class="text-[0.8125rem] text-ivory-dim">{{ t('announce.serving', { city }) }}</span>
    <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
  </a>
  </aside>
  <header ref="headerEl" class="sticky top-0 z-40 border-b border-line bg-ivory">
    <div class="page-x flex h-16 items-center justify-between gap-2 lg:h-20 xl:gap-8">
      <NuxtLink :to="localePath('/')" class="flex min-h-[44px] shrink-0 items-center whitespace-nowrap" :aria-label="t('a11y.home')">
        <!-- Stacked on small phones, one line from sm up -->
        <span class="whitespace-pre-line font-display text-[0.8125rem] leading-[1.15] tracking-[0.22em] text-ink sm:hidden" aria-hidden="true">{{ stackedWordmark }}</span>
        <span class="hidden font-display text-[1.0625rem] leading-none tracking-[0.24em] text-ink sm:inline" aria-hidden="true">
          {{ business.wordmark }}
        </span>
      </NuxtLink>

      <nav :aria-label="t('a11y.mainNav')" class="hidden xl:block">
        <ul class="flex items-center gap-4 2xl:gap-7">
          <li v-for="link in links" :key="link.label">
            <NuxtLink :to="link.to" class="label inline-flex min-h-[44px] min-w-[44px] items-center justify-center whitespace-nowrap text-ink/80 transition-colors hover:text-ink">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-1 sm:gap-3">
        <LangSwitcher />
        <a
          :href="whatsappLink()"
          target="_blank"
          rel="noopener"
          class="btn-primary hidden !min-h-[44px] !px-5 sm:inline-flex"
        >
          <AppIcon name="whatsapp" :size="18" />
          {{ t('cta.whatsappShort') }}
          <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
        </a>
        <button
          ref="toggle"
          type="button"
          class="flex h-11 w-11 items-center justify-center text-ink xl:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? t('a11y.menuClose') : t('a11y.menuOpen')"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'close' : 'menu'" :size="24" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-soft"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200 ease-soft"
      leave-to-class="opacity-0"
    >
      <div
        v-show="open"
        id="mobile-menu"
        ref="panel"
        class="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ivory lg:top-20 xl:hidden"
        :style="panelTop !== undefined ? { top: `${panelTop}px` } : undefined"
      >
        <nav :aria-label="t('a11y.mainNav')" class="page-x flex min-h-full flex-col justify-between py-8">
          <ul class="divide-y divide-line border-y border-line">
            <li v-for="link in links" :key="link.label">
              <NuxtLink
                :to="link.to"
                class="display flex min-h-[56px] items-center justify-between py-3 text-[1.75rem] text-ink"
                @click="close()"
              >
                {{ link.label }}
                <AppIcon name="arrow" :size="20" class="text-gold" />
              </NuxtLink>
            </li>
          </ul>
          <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn-primary mt-10 w-full">
            <AppIcon name="whatsapp" :size="18" />
            {{ t('cta.whatsapp') }}
            <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>
