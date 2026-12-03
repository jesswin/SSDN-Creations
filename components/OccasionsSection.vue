<script setup lang="ts">
const { t } = useI18n()
const occasions = ['weddings', 'engagement', 'shagun', 'birthdays', 'graduation', 'festivals', 'corporate'] as const
</script>

<template>
  <section id="occasions" aria-labelledby="occasions-title" class="border-t border-line py-20 lg:py-32">
    <div class="page-x grid gap-14 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-5">
        <div class="lg:sticky lg:top-32">
          <SectionHeading id="occasions-title" :eyebrow="t('occasions.eyebrow')" :title="t('occasions.title')" />
          <div class="mt-12 hidden max-w-sm lg:block">
            <ArchImage
              src="/gallery/07-money-garland-star-medallion.jpg"
              :alt="t('gallery.alt.money-garland-star-medallion')"
              position="50% 40%"
              sizes="lg:30vw xl:384px"
            />
          </div>
        </div>
      </div>
      <ul class="border-b border-line lg:col-span-6 lg:col-start-7">
        <li
          v-for="key in occasions"
          :key="key"
          v-reveal
          class="grid gap-2 border-t border-line py-7 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-8 lg:py-9"
        >
          <h3 class="text-[1.75rem] leading-tight text-ink">{{ t(`occasions.items.${key}.name`) }}</h3>
          <p class="text-stone sm:pt-1.5">{{ t(`occasions.items.${key}.text`) }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
