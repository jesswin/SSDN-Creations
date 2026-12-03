<script setup lang="ts">
// Masonry grid of every photo in public/gallery (see modules/gallery.ts).
// Alt text comes from locales/*.json → gallery.alt.<file name without number prefix>.
import photos from '#gallery'
import { designByKey, formatINR } from '~/data/designs'

// eager: how many of the first photos load immediately (use on the gallery page, where they are above the fold)
const props = withDefaults(defineProps<{ limit?: number, eager?: number }>(), { eager: 0 })
const { t, te } = useI18n()
const img = useImage()

const items = computed(() =>
  (props.limit ? photos.slice(0, props.limit) : photos).map(p => ({
    ...p,
    alt: te(`gallery.alt.${p.key}`) ? t(`gallery.alt.${p.key}`) : t('gallery.altFallback'),
    // Computed during server render so the large size is generated for the static site
    large: img(p.src, { width: 1200, format: 'webp', quality: 80 }),
    design: designByKey[p.key]
      ? { number: designByKey[p.key]!.number, price: formatINR(designByKey[p.key]!.price) }
      : null,
  })),
)

const lightbox = ref<{ open: (i: number, opener: HTMLElement) => void }>()
function openAt(i: number, e: MouseEvent) {
  lightbox.value?.open(i, e.currentTarget as HTMLElement)
}
</script>

<template>
  <div>
    <ul class="columns-2 gap-4 sm:gap-6 md:columns-3 lg:gap-8 xl:columns-4">
      <li v-for="(photo, i) in items" :key="photo.src" class="mb-4 break-inside-avoid sm:mb-6 lg:mb-8">
        <button
          type="button"
          class="group block w-full"
          :aria-label="t('a11y.openPhoto', { alt: photo.design ? `${t('gallery.designPrice', { n: photo.design.number, price: photo.design.price })}. ${photo.alt}` : photo.alt })"
          @click="openAt(i, $event)"
        >
          <span class="arch relative block bg-sand" :style="{ aspectRatio: `${photo.width} / ${photo.height}` }">
            <NuxtPicture
              :src="photo.src"
              :alt="photo.alt"
              sizes="xs:50vw md:33vw xl:25vw"
              :loading="i < props.eager ? 'eager' : 'lazy'"
              :img-attrs="{
                ...(i < props.eager ? { fetchpriority: 'high' } : {}),
                class: 'absolute inset-0 h-full w-full object-cover photo-grade transition-transform duration-700 ease-soft group-hover:scale-[1.03]',
                decoding: 'async',
              }"
            />
          </span>
          <span v-if="photo.design" class="mt-3 flex items-baseline justify-between gap-3 text-left" aria-hidden="true">
            <span class="label text-ink">{{ t('gallery.design', { n: photo.design.number }) }}</span>
            <span class="text-sm font-medium tabular-nums text-gold-ink">{{ photo.design.price }}</span>
          </span>
        </button>
      </li>
    </ul>
    <p v-if="items.some(i => i.design)" class="mt-2 max-w-2xl text-sm text-stone">{{ t('gallery.priceNote') }}</p>
    <GalleryLightbox ref="lightbox" :items="items" />
  </div>
</template>
