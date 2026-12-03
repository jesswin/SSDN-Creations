<script setup lang="ts">
// The signature arch frame. With src = null it renders an elegant
// "photograph to follow" placeholder in the same shape.
const props = withDefaults(defineProps<{
  src: string | null
  alt: string
  ratio?: string
  sizes?: string
  position?: string
  eager?: boolean
  placeholderLabel?: string
  quality?: number
}>(), {
  ratio: '4 / 5',
  sizes: 'xs:100vw sm:50vw lg:33vw',
  position: '50% 50%',
  eager: false,
})

const imgAttrs = computed(() => ({
  class: 'absolute inset-0 h-full w-full object-cover photo-grade',
  style: { objectPosition: props.position },
  decoding: 'async' as const,
  ...(props.eager ? { fetchpriority: 'high' } : {}),
}))
</script>

<template>
  <div class="arch relative w-full bg-sand" :style="{ aspectRatio: ratio }">
    <NuxtPicture
      v-if="src"
      :src="src"
      :alt="alt"
      :sizes="sizes"
      :quality="quality"
      :loading="eager ? 'eager' : 'lazy'"
      :preload="eager ? { fetchPriority: 'high' } : false"
      :img-attrs="imgAttrs"
    />
    <div
      v-else
      role="img"
      :aria-label="alt"
      class="absolute inset-0 flex flex-col items-center justify-end pb-[18%]"
    >
      <span class="absolute inset-x-[14%] top-[14%] bottom-0 rounded-t-full border border-b-0 border-gold/50" aria-hidden="true" />
      <span class="label relative text-stone" aria-hidden="true">{{ placeholderLabel }}</span>
    </div>
  </div>
</template>
