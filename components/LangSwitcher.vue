<script setup lang="ts">
const { locale, locales, t, setLocaleCookie } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const short: Record<string, string> = { en: 'EN', hi: 'हिं', gu: 'ગુ' }

const items = computed(() =>
  locales.value.map(l => ({
    code: l.code,
    name: l.name ?? l.code,
    language: l.language ?? l.code,
    to: switchLocalePath(l.code),
  })),
)
</script>

<template>
  <nav :aria-label="t('a11y.language')">
    <ul class="flex items-center">
      <li v-for="(item, i) in items" :key="item.code" class="flex items-center">
        <span v-if="i > 0" class="h-3 w-px bg-line" aria-hidden="true" />
        <NuxtLink
          :to="item.to"
          :lang="item.language"
          :hreflang="item.language"
          :aria-current="item.code === locale ? 'true' : undefined"
          class="flex h-11 min-w-[44px] items-center justify-center px-1.5 text-[0.8125rem] transition-colors"
          :class="item.code === locale ? 'text-ink' : 'text-stone hover:text-ink'"
          @click="setLocaleCookie(item.code)"
        >
          <span aria-hidden="true" :class="item.code === locale ? 'border-b border-ink pb-0.5' : 'pb-0.5'">{{ short[item.code] }}</span>
          <span class="sr-only">{{ item.name }}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
