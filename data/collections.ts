// Which photo each collection card shows. All text lives in locales/*.json
// under collections.items.<key>.
//
// image:    a file in public/gallery, or null to show the "photograph to follow" arch
// position: CSS object-position, to crop tightly to the product inside the 4:5 arch
export interface Collection {
  key: 'moneyGarland' | 'dryFruitGarland' | 'bouquet' | 'hamper' | 'trousseau'
  image: string | null
  position?: string
}

export const collections: Collection[] = [
  { key: 'moneyGarland', image: '/gallery/02-money-garland-rose-ribbon.jpg', position: '50% 35%' },
  { key: 'dryFruitGarland', image: null }, // [PHOTO: DRY FRUIT GARLAND]
  { key: 'bouquet', image: null }, // [PHOTO: BOUQUET]
  { key: 'hamper', image: null }, // [PHOTO: LUXURY HAMPER]
  { key: 'trousseau', image: '/gallery/08-shagun-coconuts.jpg', position: '13% 50%' },
]

// Hero photo (shown in the large arch at the top of the home page)
export const heroImage = {
  // A 3:4 crop of gallery/01 made by `npm run photos` (scripts/prepare-photos.mjs)
  src: '/images/hero.jpg',
  position: '50% 50%',
}
