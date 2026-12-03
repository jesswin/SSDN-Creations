<script setup lang="ts">
const { t } = useI18n()
const steps = ['1', '2', '3', '4'] as const
</script>

<template>
  <section id="process" aria-labelledby="process-title" class="border-t border-line bg-sand/50 py-20 lg:py-32">
    <div class="page-x">
      <SectionHeading
        id="process-title"
        :eyebrow="t('process.eyebrow')"
        :title="t('process.title')"
        :intro="t('process.intro')"
      />
      <ol class="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        <li
          v-for="(step, i) in steps"
          :key="step"
          v-reveal="i * 90"
          class="border-t border-ink/80 pb-10 pt-6 lg:pb-0"
        >
          <p class="font-display text-[2.5rem] leading-none text-gold-ink" aria-hidden="true">0{{ step }}</p>
          <h3 class="mt-6 text-2xl text-ink">{{ t(`process.steps.${step}.title`) }}</h3>
          <p class="mt-3 text-stone">{{ t(`process.steps.${step}.text`) }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
