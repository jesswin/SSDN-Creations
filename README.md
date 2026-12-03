# SSDN Creations website

The informational website for SSDN Creations (Instagram: @ssdn.creations), in English, Hindi and Gujarati.
There is no cart or checkout: every button opens WhatsApp (with a message already typed in the visitor's
language) or an Instagram DM.

| Language | Address |
|---|---|
| English | `/`, `/gallery`, `/about` |
| हिन्दी | `/hi`, `/hi/gallery`, `/hi/about` |
| ગુજરાતી | `/gu`, `/gu/gallery`, `/gu/about` |

Built with Nuxt 3, TypeScript, Tailwind CSS, `@nuxtjs/i18n`, `@nuxt/image` and `@nuxt/fonts`. The site is
fully static: `npm run generate` writes plain HTML, CSS, JS and images to `.output/public`.

---

## 1. Running it

You need Node.js 20 or newer.

```bash
npm install          # once (if npm 10 fails with "edgesOut", run: npx npm@11 install)
npm run dev          # open http://localhost:3000 while you edit; it reloads as you save
npm run generate     # build the static site into .output/public
npm run preview      # look at the built site at http://localhost:3000
```

**If `npm run dev` shows `Failed to resolve import "#app-manifest"`:** the build cache is stale.
This usually happens after running `npm run generate`, which rebuilds the same `.nuxt` folder. Stop the
dev server, then run:

```bash
rm -rf .nuxt node_modules/.vite node_modules/.cache
npm run dev
```

Don't run `npm run generate` while `npm run dev` is running.

---

## 2. Your details: `app.config.ts`

Your WhatsApp number, Instagram handle, location and timings all live in **one file**, `app.config.ts`.
Change them there and every page updates: the top strip ("Custom orders accepted · Currently serving
Gandhidham only"), the hero, the floating WhatsApp/Instagram buttons, the contact section, the delivery
FAQ and the Google business data. If you start delivering further afield, edit `announce.serving` and
`faq.items.delivery.a` in the three locale files.

```ts
contact: {
  whatsapp: '919978459550',          // country code + number, digits only
  whatsappDisplay: '+91 99784 59550', // how it is written on the page
  instagram: 'ssdn.creations',
  city: { en: 'Gandhidham', hi: 'गांधीधाम', gu: 'ગાંધીધામ' },
  district: { en: 'Kutch', hi: 'कच्छ', gu: 'કચ્છ' },
  state: { en: 'Gujarat', hi: 'गुजरात', gu: 'ગુજરાત' },
  postalCode: '370205',
  timings: '[TIMINGS]',
}
```

A text field can be one value for all languages (`timings: '11 am – 7 pm'`), or a different value per language:

```ts
timings: { en: 'Mon–Sat, 11 am – 7 pm', hi: 'सोम–शनि, सुबह 11 – शाम 7', gu: 'સોમ–શનિ, સવારે 11 – સાંજે 7' },
```

---

## 3. Money garland rates: `data/designs.ts`

The rates from your rate cards (Designs 01–07) are in `data/designs.ts`. They are **making charges
only**: the customer gives the currency notes, in whatever amount they want. The site says so under the
gallery, in the lightbox, on the Money Garlands card, in the FAQ and in the WhatsApp message.

```ts
{ number: '05', key: 'money-garland-orange-notes', price: 400 },
```

Change a `price` and the following update on their own:
- the "Design 05 · ₹400" caption under the photo in the gallery
- the lightbox caption, and its "Enquire about Design 05" WhatsApp button
- "From ₹250" on the Money Garlands card, which is always the lowest rate
- the FAQ budget answer

To add a design: put its photo in `public/gallery` (see below) and add a line here. `key` is the photo's
file name without the number prefix and `.jpg`.

---

## 4. Adding photos

**Gallery:** drop any `.jpg`, `.png` or `.webp` into `public/gallery/`. It appears in the gallery
automatically the next time you run `npm run dev` or `npm run generate`. Nothing else to edit.

- Photos are shown in file-name order, so start names with a number: `14-dry-fruit-garland-almonds.jpg`.
- Use lower-case names with dashes and no spaces.
- Keep files under about 2000 px on the long side. The site makes small, fast WebP/AVIF copies for each screen.
- **Alt text** (the description read out to blind visitors and used by Google): add a line under
  `gallery.alt` in each of `locales/en.json`, `hi.json` and `gu.json`, using the file name without the number:

  ```json
  "dry-fruit-garland-almonds": "Garland of almonds and cashews tied with gold ribbon"
  ```

  If you skip this, a generic description is used.

**Collection cards** (`data/collections.ts`): Dry Fruit Garlands, Bouquets and Luxury Hampers show a
"photograph to follow" arch, because there were no photos of them yet. Once you have one, add it to
`public/gallery` and set `image`:

```ts
{ key: 'hamper', image: '/gallery/15-luxury-hamper.jpg', position: '50% 40%' },
```

`position` moves the crop inside the arch (left/right %, top/bottom %). Then update that card's `alt`
in the three locale files.

**Hero photo:** `public/images/hero.jpg` is a 3:4 crop of Design 01, made by `npm run photos`. To use a
different photo, change `HERO_SRC` in `scripts/prepare-photos.mjs`, then run `npm run photos` and
`npm run og`.

**Share images and icons:** `npm run og` rebuilds the link previews shown on WhatsApp, Instagram and
Google: `public/og.jpg` (home), `og-gallery.jpg` (gallery) and `og-about.jpg` (about). It also rebuilds
the browser and phone icons (`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) from
`public/favicon.svg`. Run it again after you change the hero photo, the headline or the rates.

**What happened to your original photos** (`./photos`): `npm run photos` copied them into
`public/gallery` with descriptive names. It strips hidden metadata such as GPS location, crops off the
"S. S. D. N. CREATION / Unique Packing" text that was baked into three of them, and rotates the one that
was shot sideways. Two files were deliberately **not** used:
- `WhatsApp Image … 11.22.16.jpeg` is a screenshot of another creator's Instagram post (@craftsby_disha_941).
- `WhatsApp Image … 11.22.19 (1).jpeg` is an exact duplicate.

---

## 5. Editing text, per language

All wording is in three files, one per language. There is no text inside the components.

| File | Language |
|---|---|
| `locales/en.json` | English |
| `locales/hi.json` | Hindi |
| `locales/gu.json` | Gujarati |

The three files have the same structure. To change a sentence, find the same key (for example
`hero.subtitle`) in each file and edit its value. Things to know:

- Do **not** use the characters `|`, `@`, `{` or `}` in text. The translation system treats them as
  special. (`{product}`, `{n}`, `{price}` and `{alt}` are fine where they already appear: they are
  filled in automatically.)
- `whatsapp.general`, `whatsapp.product` and `whatsapp.design` are the messages that open in WhatsApp.
  `\n` starts a new line.
- The Hindi and Gujarati copy was written to read naturally, not translated word for word. Please have
  a native speaker read it once before launch.

---

## 6. Placeholders to fill in

Everything in `[SQUARE BRACKETS]` is a placeholder. Search the project for `[` to find them all.
Nothing was invented: there are no made-up prices, reviews, customer numbers, years or awards.

**`app.config.ts`**
- [ ] `[TIMINGS]`

**`nuxt.config.ts`**
- [ ] `[SITE URL]`: replace `https://www.example.com` with your domain, or set the environment variable
      `NUXT_PUBLIC_SITE_URL` on Vercel/Netlify. It is used for Google (canonical/hreflang links),
      `sitemap.xml`, `robots.txt` and social previews.

**`locales/en.json`, `hi.json`, `gu.json`** (fill in all three)
- [ ] `collections.items.dryFruitGarland.price`, `.bouquet.price`, `.hamper.price`, `.trousseau.price`:
      `[PRICE FROM ₹___]`, e.g. `From ₹1,500` / `₹1,500 से शुरू` / `₹1,500 થી શરૂ`
- [ ] `faq.items.customization.a`: `[ADD ANYTHING YOU CANNOT CUSTOMIZE]`
- [ ] `faq.items.leadTime.a`: `[LEAD TIME]`, `[ADD ANY NOTE ON RUSH ORDERS]`
- [ ] `faq.items.budget.a`: `[PRICES FOR HAMPERS, BOUQUETS, DRY FRUIT GARLANDS AND TROUSSEAU PACKING]`
- [ ] `about.story1`: `[BRAND STORY: who started SSDN Creations and why.]`
- [ ] `about.story2`: `[WHAT THE NAME MEANS, AND WHAT MAKES YOUR WORK DIFFERENT.]`

**Photos** (`data/collections.ts`)
- [ ] `[PHOTO: DRY FRUIT GARLAND]`, `[PHOTO: BOUQUET]`, `[PHOTO: LUXURY HAMPER]`

---

## 7. Deploying

The output of `npm run generate` is a folder of static files (`.output/public`), so any static host works.

**Vercel**
1. Push this folder to a GitHub repository.
2. On vercel.com: *Add New → Project →* pick the repository.
3. Build command: `npm run generate`. Output directory: `.output/public`.
4. Under *Environment Variables*, add `NUXT_PUBLIC_SITE_URL` = `https://your-domain.com`.
5. Deploy, then add your domain under *Settings → Domains*.

**Netlify**
1. *Add new site → Import an existing project →* pick the repository.
2. Build command: `npm run generate`. Publish directory: `.output/public`.
3. Add the environment variable `NUXT_PUBLIC_SITE_URL` under *Site configuration → Environment variables*.

After the first deploy, submit `https://your-domain.com/sitemap.xml` in Google Search Console.

---

## 8. How it is built (for whoever maintains it)

```
app.config.ts            contact details (the only place to edit them)
nuxt.config.ts           i18n, images, fonts, prerender, site URL
tailwind.config.ts       colour tokens
assets/css/main.css      per-language type settings, arch shape, photo grade, scroll motion
locales/*.json           all text, per language
data/collections.ts      which photo each collection card and the hero use
data/designs.ts          money garland rates
components/              header, language switcher, sections, gallery + lightbox, FAQ…
composables/             useContact (WhatsApp/Instagram links), usePageSeo (meta/OG tags)
modules/gallery.ts       reads public/gallery at build time
plugins/reveal.ts        subtle fade/slide-in on scroll (off when the visitor prefers reduced motion)
server/routes/           sitemap.xml and robots.txt (prerendered to static files)
scripts/                 prepare-photos.mjs, og-image.mjs
```

**Design tokens**

| | |
|---|---|
| ivory `#FAF7F2` | background |
| ink `#141210` | text, buttons, contact section |
| gold `#B8955A` | hairlines and small rules only (too light for text on ivory) |
| gold-ink `#7A5E34` | gold-toned small labels (5.6:1 on ivory) |
| stone `#5E5850` | secondary text (6.5:1 on ivory) |
| line `#E5DFD5` · sand `#EFE9DF` | dividers · photo placeholders |

Fonts, each loaded only for its own language:
- **English:** Cormorant Garamond (display) + Inter (body)
- **Hindi:** Tiro Devanagari Hindi + Mukta
- **Gujarati:** Noto Serif Gujarati + Hind Vadodara

Hindi and Gujarati get taller line-heights (headings 1.3–1.4, body 1.85). Their labels aren't uppercased
or letter-spaced, because spacing breaks the joined letters in these scripts.

**Languages:**
- The language switcher stores the choice in a cookie (`ssdn_lang`). Returning visitors who land on `/`
  are sent to their language.
- Each page has `<html lang>`, a canonical link, `hreflang` alternates (plus `x-default`) and `og:locale`.

**Meta and SEO** (`composables/usePageSeo.ts`, `app.vue`; the copy is under `meta` in the locale files):
- Every page, in every language, has its own title, description, Open Graph/Twitter tags and share image.
- Business data for Google (LocalBusiness) includes the address, phone, Instagram, the area served, and
  every money-garland design as an offer at its making charge. The price range (₹250–₹650) is worked out
  from `data/designs.ts`, so it updates when you change the rates.
- The gallery and about pages carry breadcrumb data. The 404 page is translated and set to `noindex`.
- `site.webmanifest` lets people add the site to their phone's home screen.

**Accessibility:**
- semantic landmarks and a skip link
- visible focus outlines
- 44 px minimum touch targets
- labelled icon buttons
- the FAQ accordion uses `aria-expanded`/`aria-controls`
- the lightbox is a native `<dialog>`: Esc closes it, ←/→ move between photos, focus stays inside, and
  focus returns to the photo you opened

**Checked before hand-over** (static build, all 9 pages at 390 px and 1440 px):
- no axe accessibility violations
- no console errors
- no horizontal scrolling
- no touch targets under 44 px

**Lighthouse (mobile, run locally, December 2026):**
- Accessibility, Best Practices and SEO: **100** on every page tested.
- Performance: **88–90** for the English home and About pages, **about 80** for Hindi/Gujarati pages and
  the gallery.

The 95 target has not been reached yet. What holds it back:
- The JavaScript bundle is about 109 KB gzipped, mostly Nuxt plus the translation runtime.
- The Devanagari and Gujarati fonts are larger files than the Latin ones.
- The photos sit on grass, which is fine-grained detail that doesn't compress well.

Lighthouse also simulates a slow phone network from a local run, which tends to understate real
results. Re-measure the deployed site on pagespeed.web.dev. If it is still under 95, the next steps are:
- re-shoot or edit hero/card photos on a plain background (the biggest win)
- lower `image.quality` in `nuxt.config.ts`
- precompile the translation messages so the message compiler can be dropped from the bundle
