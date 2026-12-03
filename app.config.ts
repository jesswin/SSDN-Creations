// ─────────────────────────────────────────────────────────────────────────────
//  All contact details live here. Edit this file only; the whole site updates.
//  Anything in [SQUARE BRACKETS] is a placeholder; see README.md.
//
//  Text fields accept either one string for all languages:
//      city: 'Ahmedabad'
//  or a separate value per language:
//      city: { en: 'Ahmedabad', hi: 'अहमदाबाद', gu: 'અમદાવાદ' }
// ─────────────────────────────────────────────────────────────────────────────
export default defineAppConfig({
  business: {
    name: 'SSDN Creations',
    wordmark: 'SSDN CREATIONS',
  },
  contact: {
    // Full number with country code, digits only, e.g. '919876543210'.
    whatsapp: '919978459550',
    // How the number is shown on the page, e.g. '+91 98765 43210'
    whatsappDisplay: '+91 99784 59550',
    // Instagram handle without the @
    instagram: 'ssdn.creations',
    city: { en: 'Gandhidham', hi: 'गांधीधाम', gu: 'ગાંધીધામ' } as string | Record<string, string>,
    district: { en: 'Kutch', hi: 'कच्छ', gu: 'કચ્છ' } as string | Record<string, string>,
    state: { en: 'Gujarat', hi: 'गुजरात', gu: 'ગુજરાત' } as string | Record<string, string>,
    postalCode: '370205',
    timings: '[TIMINGS]' as string | Record<string, string>,
  },
})
