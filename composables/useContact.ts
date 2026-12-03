// Contact details from app.config.ts, localized, plus WhatsApp / Instagram links.
type Localizable = string | Record<string, string>

export function useContact() {
  const { contact, business } = useAppConfig()
  const { locale, t } = useI18n()

  const pick = (v: Localizable) => (typeof v === 'string' ? v : (v[locale.value] ?? v.en ?? ''))

  const city = computed(() => pick(contact.city))
  const district = computed(() => pick(contact.district))
  const state = computed(() => pick(contact.state))
  /** e.g. "Gandhidham, Kutch, Gujarat 370205" */
  const location = computed(() => `${city.value}, ${district.value}, ${state.value} ${contact.postalCode}`)
  const timings = computed(() => pick(contact.timings))

  // Digits only. While the number is still a placeholder this is empty, and
  // wa.me/?text=… opens WhatsApp with the message so the visitor can pick a contact.
  const waNumber = String(contact.whatsapp).replace(/\D/g, '')

  /** WhatsApp link with a prefilled message in the active language. */
  function whatsappLink(productKey?: string) {
    const text = productKey
      ? t('whatsapp.product', { product: t(`collections.items.${productKey}.name`) })
      : t('whatsapp.general')
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`
  }

  /** WhatsApp link asking about one money garland design, e.g. Design 05 (₹400). */
  function designLink(number: string, price: string) {
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(t('whatsapp.design', { n: number, price }))}`
  }

  const instagramHandle = contact.instagram
  const instagramUrl = `https://www.instagram.com/${contact.instagram}/`
  // Opens a DM thread in the Instagram app
  const instagramDm = `https://ig.me/m/${contact.instagram}`

  return {
    business,
    contact,
    city,
    district,
    state,
    location,
    timings,
    whatsappLink,
    designLink,
    whatsappDisplay: contact.whatsappDisplay,
    instagramHandle,
    instagramUrl,
    instagramDm,
  }
}
