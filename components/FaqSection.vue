<script setup lang="ts">
import { moneyGarlandFrom, formatINR } from '~/data/designs'

const { t } = useI18n()
const priceFrom = formatINR(moneyGarlandFrom)
const { city } = useContact()
const keys = ['customization', 'leadTime', 'budget', 'delivery', 'money'] as const
const openKey = ref<string | null>(null)

function toggle(key: string) {
  openKey.value = openKey.value === key ? null : key
}
</script>

<template>
  <section id="faq" aria-labelledby="faq-title" class="border-t border-line py-20 lg:py-32">
    <div class="page-x grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-4">
        <SectionHeading id="faq-title" :eyebrow="t('faq.eyebrow')" :title="t('faq.title')" />
      </div>
      <ul class="border-b border-line lg:col-span-7 lg:col-start-6">
        <li v-for="key in keys" :key="key" class="border-t border-line">
          <h3 class="font-body text-base">
            <button
              :id="`faq-q-${key}`"
              type="button"
              class="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left"
              :aria-expanded="openKey === key"
              :aria-controls="`faq-a-${key}`"
              @click="toggle(key)"
            >
              <span class="display text-[1.375rem] text-ink sm:text-2xl">{{ t(`faq.items.${key}.q`) }}</span>
              <AppIcon
                name="plus"
                :size="20"
                class="shrink-0 text-gold-ink transition-transform duration-300 ease-soft"
                :class="openKey === key ? 'rotate-45' : ''"
              />
            </button>
          </h3>
          <div
            :id="`faq-a-${key}`"
            role="region"
            :aria-labelledby="`faq-q-${key}`"
            class="grid transition-[grid-template-rows] duration-300 ease-soft"
            :class="openKey === key ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
            :inert="openKey !== key || undefined"
          >
            <div class="overflow-hidden">
              <p class="max-w-xl pb-7 pr-10 text-stone">{{ t(`faq.items.${key}.a`, { price: priceFrom, city }) }}</p>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
