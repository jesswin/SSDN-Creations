<script setup lang="ts">
import { collections } from '~/data/collections'
import { moneyGarlandFrom, formatINR } from '~/data/designs'

const { t } = useI18n()
const { whatsappLink } = useContact()
</script>

<template>
  <section id="collections" aria-labelledby="collections-title" class="border-t border-line py-20 lg:py-32">
    <div class="page-x">
      <SectionHeading
        id="collections-title"
        :eyebrow="t('collections.eyebrow')"
        :title="t('collections.title')"
        :intro="t('collections.intro')"
      />
      <ul v-reveal class="relative -mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:mt-14 sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-16 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-20 lg:gap-x-12 lg:gap-y-20">
        <li
          v-for="item in collections"
          :key="item.key"
          class="flex w-[80%] shrink-0 snap-start flex-col sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-2rem)]"
        >
          <ArchImage
            :src="item.image"
            :alt="t(`collections.items.${item.key}.alt`)"
            :position="item.position"
            :placeholder-label="t('collections.photoSoon')"
            sizes="xs:80vw sm:50vw lg:30vw xl:400px"
          />
          <h3 class="mt-7 text-[1.75rem] text-ink lg:text-[2rem]">
            {{ t(`collections.items.${item.key}.name`) }}
          </h3>
          <p class="mt-3 text-stone">
            {{ t(`collections.items.${item.key}.description`) }}
          </p>
          <div class="mt-auto flex items-center justify-between gap-4 pt-6">
            <p class="text-sm text-stone">{{ item.key === 'moneyGarland' ? t('collections.fromPrice', { price: formatINR(moneyGarlandFrom) }) : t(`collections.items.${item.key}.price`) }}</p>
            <a
              :href="whatsappLink(item.key)"
              target="_blank"
              rel="noopener"
              class="label group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-ink"
            >
              <span class="link-underline">{{ t('cta.enquire') }}</span>
              <span class="sr-only">: {{ t(`collections.items.${item.key}.name`) }} {{ t('a11y.opensNewTab') }}</span>
              <AppIcon name="arrow" :size="16" class="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
