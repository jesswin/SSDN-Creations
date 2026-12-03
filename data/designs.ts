// Money garland designs and rates (from the SSDN rate cards).
// Rates are MAKING CHARGES only: the customer provides the currency notes.
// key = gallery file name without the number prefix and extension.
// To change a rate, edit the price here; the gallery captions, lightbox,
// WhatsApp messages and the "From ₹…" line on the collection card all update.
export interface Design {
  number: string
  key: string
  price: number
}

export const designs: Design[] = [
  { number: '01', key: 'money-garland-pastel-rosettes', price: 650 },
  { number: '02', key: 'money-garland-rose-ribbon', price: 500 },
  { number: '03', key: 'money-garland-green-rosettes', price: 600 },
  { number: '04', key: 'money-garland-lime-notes', price: 250 },
  { number: '05', key: 'money-garland-orange-notes', price: 400 },
  { number: '06', key: 'money-garland-fan-medallion', price: 400 },
  { number: '07', key: 'money-garland-star-medallion', price: 300 },
]

export const designByKey = Object.fromEntries(designs.map(d => [d.key, d]))

/** Lowest money garland rate, shown as "From ₹…" */
export const moneyGarlandFrom = Math.min(...designs.map(d => d.price))

export const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`
