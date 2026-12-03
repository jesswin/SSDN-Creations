<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow: string
  title: string
  intro?: string
  id?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  dark?: boolean
}>(), { align: 'left', as: 'h2' })
</script>

<template>
  <header :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <p class="label flex items-center gap-3" :class="[dark ? 'text-gold' : 'text-gold-ink', align === 'center' ? 'justify-center' : '']">
      <span class="h-px w-8 bg-gold" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <component :is="as" :id="id" class="display mt-5 text-[2.25rem] sm:text-5xl lg:text-[3.5rem]" :class="dark ? 'text-ivory' : 'text-ink'">
      {{ title }}
    </component>
    <p v-if="intro" class="mt-5 max-w-xl text-base sm:text-lg" :class="[dark ? 'text-ivory-dim' : 'text-stone', align === 'center' ? 'mx-auto' : '']">
      {{ intro }}
    </p>
  </header>
</template>
