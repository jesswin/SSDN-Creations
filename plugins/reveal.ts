// v-reveal: a restrained fade/slide-up as sections enter the viewport.
// Content is fully visible without JavaScript and for prefers-reduced-motion,
// and anything already on screen when the page loads is never hidden.
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null
  const reduce = import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function getObserver() {
    observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    return observer
  }

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (reduce || !('IntersectionObserver' in window)) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) return // already visible
      if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
      el.classList.add('reveal')
      getObserver().observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
})
