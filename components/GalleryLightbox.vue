<script setup lang="ts">
// Keyboard-usable lightbox on the native <dialog> element:
// Esc closes, ←/→ move, Tab stays inside, focus returns to the photo that opened it.
const props = defineProps<{ items: { src: string, large: string, alt: string, width: number, height: number, design: { number: string, price: string } | null }[] }>()
const { t } = useI18n()
const { designLink } = useContact()

const dialog = ref<HTMLDialogElement>()
const index = ref(0)
const isOpen = ref(false)
let opener: HTMLElement | null = null
let touchX = 0

const current = computed(() => props.items[index.value])
const total = computed(() => props.items.length)

async function open(i: number, from: HTMLElement) {
  index.value = i
  opener = from
  isOpen.value = true
  await nextTick()
  dialog.value?.showModal()
  document.documentElement.style.overflow = 'hidden'
}
function close() {
  dialog.value?.close()
}
function onClose() {
  isOpen.value = false
  document.documentElement.style.overflow = ''
  opener?.focus()
}
function go(step: number) {
  index.value = (index.value + step + total.value) % total.value
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
}
function onBackdrop(e: MouseEvent) {
  if (e.target === dialog.value) close()
}
function onTouchStart(e: TouchEvent) {
  touchX = e.changedTouches[0]?.clientX ?? 0
}
function onTouchEnd(e: TouchEvent) {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
}

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    class="on-ink m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink p-0 text-ivory backdrop:bg-ink/90"
    :aria-label="t('a11y.dialog')"
    @close="onClose"
    @click="onBackdrop"
    @keydown="onKey"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <div v-if="isOpen && current" class="flex h-full flex-col">
      <div class="flex items-center justify-between px-4 py-2 sm:px-6">
        <p class="label text-ivory-dim" aria-live="polite">
          {{ t('a11y.photoCount', { n: index + 1, total }) }}
        </p>
        <button
          type="button"
          class="flex h-12 w-12 items-center justify-center text-ivory"
          :aria-label="t('a11y.close')"
          autofocus
          @click="close"
        >
          <AppIcon name="close" :size="26" />
        </button>
      </div>
      <div class="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
        <figure class="flex h-full max-h-full w-full flex-col items-center justify-center">
          <div class="flex min-h-0 w-full flex-1 items-center justify-center">
            <img
            :key="current.src"
            :src="current.large"
            :alt="current.alt"
            :width="current.width"
            :height="current.height"
              class="max-h-full min-h-0 w-auto max-w-full object-contain"
            >
          </div>
          <figcaption class="mt-4 flex max-w-2xl shrink-0 flex-col items-center gap-3 text-center">
            <span v-if="current.design" class="font-display text-2xl text-ivory">{{ t('gallery.designPrice', { n: current.design.number, price: current.design.price }) }}</span>
            <span v-if="current.design" class="label -mt-2 text-gold">{{ t('gallery.makingShort') }}</span>
            <span class="line-clamp-2 text-sm text-ivory-dim">{{ current.alt }}</span>
            <a
              v-if="current.design"
              :href="designLink(current.design.number, current.design.price)"
              target="_blank"
              rel="noopener"
              class="btn-light mt-1"
            >
              <AppIcon name="whatsapp" :size="18" />
              {{ t('cta.enquireDesign', { n: current.design.number }) }}
              <span class="sr-only">{{ t('a11y.opensNewTab') }}</span>
            </a>
          </figcaption>
        </figure>
        <button
          type="button"
          class="absolute left-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory sm:left-4"
          :aria-label="t('a11y.prev')"
          @click="go(-1)"
        >
          <AppIcon name="prev" :size="28" />
        </button>
        <button
          type="button"
          class="absolute right-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory sm:right-4"
          :aria-label="t('a11y.next')"
          @click="go(1)"
        >
          <AppIcon name="next" :size="28" />
        </button>
      </div>
    </div>
  </dialog>
</template>
