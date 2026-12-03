<script setup lang="ts">
// Thin-line icons. Always decorative: the parent element carries the accessible label.
defineProps<{ name: 'whatsapp' | 'instagram' | 'arrow' | 'close' | 'prev' | 'next' | 'plus' | 'menu', size?: number }>()
</script>

<template>
  <svg
    :width="size ?? 20"
    :height="size ?? 20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="name === 'whatsapp'">
      <path d="M3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.6.8-.6.3-1.6.5-3-.1a9.6 9.6 0 0 1-4.6-4.6c-.6-1.4-.4-2.4-.1-3z" stroke-width="1.1" />
    </template>
    <template v-else-if="name === 'instagram'">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" stroke="none" />
    </template>
    <path v-else-if="name === 'arrow'" d="M4 12h15m-5-5 5 5-5 5" />
    <path v-else-if="name === 'close'" d="M5.5 5.5l13 13m0-13-13 13" />
    <path v-else-if="name === 'prev'" d="M15 5l-7 7 7 7" />
    <path v-else-if="name === 'next'" d="M9 5l7 7-7 7" />
    <path v-else-if="name === 'plus'" d="M12 5v14M5 12h14" />
    <path v-else-if="name === 'menu'" d="M3.5 8h17M3.5 16h17" />
  </svg>
</template>
