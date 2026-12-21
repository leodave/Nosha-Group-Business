# Ninghua Industrial Trading — Website

> **Your Trusted Partner in Construction Materials, Heavy Equipment, Vehicles and International Sourcing.**

The company website for **Ninghua Industrial Trading**, an Ethiopian supplier of construction and raw materials,
heavy equipment and power, and vehicles and commercial fleets. The company has offices in
**Addis Ababa, Ethiopia** and **Guangzhou, China**.

## Summary

| | |
| --- | --- |
| **What it is** | A modern, responsive marketing website that introduces the company, shows its product categories, builds credibility and collects customer inquiries |
| **Tech** | Next.js 15 (Pages Router) · React 19 · plain JavaScript · CSS Modules |
| **Backend** | None. Front-end only: inquiries are sent through WhatsApp |
| **Languages** | English (default), Amharic (አማርኛ), Simplified Chinese (简体中文) |
| **Pages** | Home · About Us · Products · 3 product group pages · Our Services · Contact Us · 404 |
| **Design** | Brand palette from the company logo: black `#1A1A1A`, metallic gold `#C5A059` and clean white. Cormorant Garamond headings with Inter body text |
| **Content source** | Built from `Nosha_Home_and_Furnishing_Website_Brief.pdf`, then restructured by `Ninghua_Website_Category_Spec.pdf` (catalog, navigation, brand colors, quote buttons) |

---

## Table of contents

1. [Getting started](#getting-started)
2. [Features](#features)
3. [Pages](#pages)
4. [Project structure](#project-structure)
5. [How the code is organised](#how-the-code-is-organised)
6. [Updating content](#updating-content)
7. [Languages (i18n)](#languages-i18n)
8. [Inquiry form & WhatsApp](#inquiry-form--whatsapp)
9. [Design system](#design-system)
10. [SEO](#seo)
11. [Deployment](#deployment)
12. [Before launch checklist](#before-launch-checklist)
13. [Future improvements](#future-improvements)

---

## Getting started

**Requirements:** Node.js 18.18 or newer (developed on Node 22) and npm.

```bash
npm install          # install dependencies
npm run dev          # start the development server → http://localhost:3000
```

Production build:

```bash
npm run build        # build an optimised version (pre-renders every page in all 3 languages)
npm start            # serve the production build → http://localhost:3000
```

| URL | Page |
| --- | --- |
| `http://localhost:3000/` | English home |
| `http://localhost:3000/am` | Amharic home |
| `http://localhost:3000/zh` | Chinese home |
| `http://localhost:3000/products/construction-raw-materials` | A product group page |
| `http://localhost:3000/contact` | Contact, maps and inquiry form |

---

## Features

- **Responsive design** for phones, tablets and desktops, with a full-screen mobile menu
- **3 languages** with a language switcher in the header. Each language has its own URL (`/`, `/am`, `/zh`)
- **Product catalog:** 3 main groups and 7 subcategories, each with its own image card, plus 22 sample products. Filter tabs by group on `/products` and by subcategory on each group page
- **Products mega-menu** in the header: the 3 groups and 7 subcategories with thumbnails (nested list in the mobile menu)
- **"Request a Quote" on every subcategory and product:** opens the contact form already filled in, and the "WhatsApp" button opens a chat with a ready-made message
- **WhatsApp everywhere:** a floating chat button (visitors choose the Ethiopia or China office), WhatsApp buttons on office cards, and a form that sends through WhatsApp
- **Inquiry form** that checks each field before sending and asks which office to send to
- **Google Maps** for both offices, with tabs to switch between them and "Get directions" links
- **Social media links** in the footer. Any link left empty is hidden automatically
- **Subtle animation:** gentle fade-ins as you scroll, hover effects on images, cards and buttons. Animation switches off for visitors who turn on "reduce motion" on their device
- **Optimised images:** `next/image` serves the right size for each screen, loads images lazily and shows a blurred preview while they load
- **Basic SEO:** page titles and descriptions, canonical URLs, `hreflang` links between the languages, and Open Graph tags for link previews
- **Easy content editing:** all text, products and contact details live in plain data files

---

## Pages

| Route | Sections |
| --- | --- |
| `/` **Home** | Hero with headline and buttons → key figures → 3 product groups + 7 subcategory cards → About Ninghua → Why choose us → Sourcing process (5 steps) → Industries we serve → Contact & inquiry |
| `/about` **About Us** | Company story → timeline (2010 Welin Trading → 2019 Ninghua → today) → Vision & Mission → 6 core values → customers & markets → call to action |
| `/products` **Products** | Filter tabs (All + 3 groups); each group with its cover photo and its subcategory cards. `?group=<slug>` opens one group |
| `/products/[category]` **Group** | Subcategory cards → product gallery with subcategory tabs (`?sub=<id>` selects one) → "Looking for something specific?" banner → the other groups |
| `/services` **Our Services** | Intro → 6 services → sourcing process → industries → call to action |
| `/contact` **Contact Us** | Office cards (call / WhatsApp) → Google Maps → inquiry form |
| `/404` | Page not found |

Group slugs: `construction-raw-materials`, `heavy-equipment-power`, `vehicles-commercial-fleet`.
Subcategory ids: `steel`, `aluminum`, `plywood-mdf`, `building-materials`, `industrial-machinery`, `generators-elevators`, `vehicles`.

---

## Project structure

```
Nosha-Group-Business/
├── public/
│   ├── favicon.png / apple-touch-icon.png   Browser tab and home-screen icons (from the logo)
│   └── og-image.png                Link-preview image (full logo on white)
├── src/
│   ├── pages/                      ← ALL PAGES
│   │   ├── _app.js                 App wrapper: fonts, global CSS, layout
│   │   ├── _document.js            HTML document shell
│   │   ├── index.js                Home
│   │   ├── about.js                About Us
│   │   ├── services.js             Our Services
│   │   ├── contact.js              Contact Us
│   │   ├── 404.js                  Not found
│   │   └── products/
│   │       ├── index.js            Products overview
│   │       └── [category].js       One page per product group (pre-built for every language)
│   │
│   ├── components/                 ← ALL COMPONENTS
│   │   ├── Layout.jsx              Navbar + page + Footer + WhatsApp button
│   │   ├── Navbar.jsx              Header, desktop links + Products mega-menu, mobile menu
│   │   ├── LanguageSwitcher.jsx    EN / አማ / 中文 dropdown
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx                Official logo mark (logo-mark*.png) + text wordmark
│   │   ├── Seo.jsx                 <head> tags for each page
│   │   ├── Hero.jsx                Home hero
│   │   ├── PageHeader.jsx          Header image + breadcrumb for inner pages
│   │   ├── SectionHeading.jsx      Small label + title + text
│   │   ├── Button.jsx              All buttons and button links
│   │   ├── Icon.jsx                Built-in icons (no icon library needed)
│   │   ├── Reveal.jsx              Fade-in-on-scroll wrapper
│   │   ├── CategoryGrid.jsx / CategoryCard.jsx / SubcategoryCard.jsx
│   │   ├── ProductGallery.jsx / ProductCard.jsx
│   │   ├── AboutPreview.jsx / SplitSection.jsx
│   │   ├── WhyChoose.jsx / FeatureCard.jsx
│   │   ├── ProcessSteps.jsx / Timeline.jsx / Industries.jsx
│   │   ├── CtaBanner.jsx
│   │   ├── ContactSection.jsx / OfficeCard.jsx / OfficeMap.jsx / InquiryForm.jsx
│   │   ├── SocialLinks.jsx
│   │   └── WhatsAppFloat.jsx       Floating chat button
│   │
│   ├── styles/                     ← ALL CSS
│   │   ├── globals.css             Colors, spacing, fonts, base styles, fade-in animation
│   │   ├── Section.module.css      SHARED: section, container, eyebrow, title, text
│   │   ├── Button.module.css       SHARED: every button style
│   │   ├── Card.module.css         SHARED: group cards, subcategory cards, industry tiles, product cards
│   │   ├── Features.module.css     SHARED: icon cards (why us, values, services)
│   │   ├── Split.module.css        SHARED: image + text layout
│   │   └── Navbar, Footer, Hero, PageHeader, Process, About, Products,
│   │       Contact, Form, CtaBanner, Logo, Social, WhatsAppFloat .module.css
│   │
│   ├── assets/images/              ← ALL IMAGES (43 stock photos)
│   │
│   ├── data/                       ← ALL EDITABLE CONTENT
│   │   ├── site.js                 Company name, offices, phones, WhatsApp, social links, languages
│   │   ├── categories.js           3 groups + 7 subcategories with images (3 languages)
│   │   ├── products.js             22 sample products (3 languages)
│   │   ├── images.js               Image list: imports each photo once and gives it a name
│   │   └── translations/
│   │       ├── en.js               All interface text, English
│   │       ├── am.js               All interface text, Amharic
│   │       └── zh.js               All interface text, Chinese
│   │
│   └── hooks/
│       └── useTranslation.js       t() and pick() helpers
│
├── next.config.mjs                 Next.js config, including the language settings
├── jsconfig.json                   Lets imports use the "@/" shortcut for src/
└── package.json
```

---

## How the code is organised

- **Pages** only assemble components and set the page's `<Seo>`. They contain very little markup.
- **Components** never hard-code text. They read it with `t('section.key')` from the translation files, or with `pick(item.name)` from the data files.
- **Styles** are CSS Modules in `src/styles/`, imported as `import s from '@/styles/X.module.css'` and used as `className={s.title}`. Shared files are imported by many components instead of repeating CSS:

  ```jsx
  import section from '@/styles/Section.module.css';
  import s from '@/styles/Card.module.css';

  <section className={section.section}>
    <div className={section.container}>
      <div className={s.productGrid}>…</div>
    </div>
  </section>
  ```

- **Colors, spacing and fonts** are defined once as variables in `globals.css`, such as `var(--gold)`, `var(--charcoal)` and `var(--beige)`.
- **Images** are imported once in `data/images.js` and referred to by name (for example `image: 'pRebar'`) everywhere else.

---

## Updating content

No React knowledge is needed for these changes. Edit the file, save, and the site updates.

| To change… | Edit |
| --- | --- |
| Phone numbers, WhatsApp numbers, addresses, map locations | `src/data/site.js` → `offices` |
| Social media links (set `url: ''` to hide one) | `src/data/site.js` → `socialLinks` |
| Production domain (used for SEO links) | `src/data/site.js` → `site.url` |
| Any interface text (headlines, buttons, form labels…) | `src/data/translations/en.js`, `am.js`, `zh.js` |
| Product groups, subcategories and their photos | `src/data/categories.js` |
| Products | `src/data/products.js` |
| Photos | `src/assets/images/` + `src/data/images.js` |
| Logo | `src/components/Logo.jsx` |
| Brand colors | `src/styles/globals.css` → `:root` |

### Add a product

1. Copy the photo to `src/assets/images/`, e.g. `p-steel-pipes.jpg` (landscape, about 1600px wide).
2. Register it in `src/data/images.js`:
   ```js
   import pSteelPipes from '@/assets/images/p-steel-pipes.jpg';
   // …and add pSteelPipes to the images object
   ```
3. Add an entry to `src/data/products.js`:
   ```js
   {
     id: 'steel-pipes',                       // unique, lowercase, hyphens
     category: 'construction-raw-materials',  // one of the 3 group slugs
     sub: 'steel',                            // a subcategory id from categories.js
     image: 'pSteelPipes',
     name: { en: 'Steel Pipes', am: '…', zh: '…' },
     desc: { en: 'Seamless and welded pipes…', am: '…', zh: '…' },
   },
   ```

The product then appears automatically in its group gallery, filter tab count and subcategory card count.

### Replace a stock photo

Overwrite the file in `src/assets/images/` with the same file name, or add a new file and update its import in
`src/data/images.js`.

### Replace the logo

`src/components/Logo.jsx` shows the hexagon mark cut from the company logo, next to a text wordmark. There are two
transparent PNGs in `src/assets/images/`: `logo-mark.png` for light backgrounds and `logo-mark-light.png` (black parts
turned white) for the transparent header and the dark footer, picked by the `light` prop. The browser icons and the
link-preview image in `public/` come from the same artwork. When a high-resolution or vector logo is available,
replace these files with the same names.

---

## Languages (i18n)

- Configured in `next.config.mjs` with Next.js' built-in language routing: `en` (default, no prefix), `am` and `zh`.
- The language switcher keeps the visitor on the same page when they change language.
- **Interface text** lives in `src/data/translations/{en,am,zh}.js`. All three files have the same keys. If a key is missing in Amharic or Chinese, the English text is shown instead.
- **Product and category text** lives next to the data as `{ en, am, zh }` objects.
- Amharic and Chinese characters use Noto Sans Ethiopic and Noto Sans SC, which load only when needed. In those languages, headings switch to the sans-serif font so they're easier to read.

```js
const { t, pick, locale } = useTranslation();
t('hero.title1');          // "Building Industry." / "ኢንዱስትሪን እንገነባለን።" / "助力产业建设。"
pick(product.name);        // picks product.name[locale]
```

**To add another language:** add its code to `next.config.mjs` and to `languages` in `site.js`, create
`translations/<code>.js`, register it in `hooks/useTranslation.js`, and add the new key to every `{ en, am, zh }` object.

---

## Inquiry form & WhatsApp

There is no server, so the form works like this:

1. The visitor fills in their name, company, phone, customer type, product interest (the 7 subcategories, grouped), office and message.
2. Name, phone and message are checked, and errors appear next to the fields.
3. On submit, the inquiry is formatted in the visitor's language and opened with
   `https://wa.me/<office number>?text=…` for the office they chose.
4. A thank-you message is shown, with a button to send another inquiry.

The "Request a Quote" buttons link to `/contact?category=<subcategory id>&product=<product id>` (`product` is optional), which fills in the form for that subcategory or product.

**To switch to email or an API later:** replace the body of `handleSubmit` in `src/components/InquiryForm.jsx`
(for example with Formspree, EmailJS or your own API route). The rest of the form stays the same.

WhatsApp numbers are set in `src/data/site.js` (international format, digits only, e.g. `251960606970`).

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `--gold` | `#C5A059` | Brand metallic gold: accents, main buttons (with black text) |
| `--gold-dark` | `#8F6F2E` | Gold for small text on white, where `#C5A059` is too light to read |
| `--gold-light` | `#E0C88F` | Accents on dark backgrounds |
| `--charcoal` | `#1A1A1A` | Brand black: text, dark sections, dark buttons |
| `--charcoal-deep` | `#111111` | Footer |
| `--beige` | `#F6F6F4` | Light neutral for alternate section backgrounds (name kept from the original theme) |
| `--white` | `#FFFFFF` | Main background, cards |

- **Fonts:** Cormorant Garamond (headings), Inter (body text), Noto Sans Ethiopic and Noto Sans SC (Amharic and Chinese), all loaded with `next/font` so there's no extra request to Google.
- **Layout:** content is at most 1240px wide, and side padding and section spacing scale with the screen size.
- **Motion:** a fade-in when content scrolls into view (`Reveal` component), image zoom on hover, small lifts on cards and buttons. Kept minimal, as the brief asks.

---

## SEO

- Every page sets its own `<title>` and meta description, in the current language.
- Canonical URLs and `hreflang` alternate links connect the 3 language versions.
- Open Graph and Twitter tags give good link previews.
- All pages are pre-rendered as static HTML, so they load fast and search engines can read them.
- Update `site.url` in `src/data/site.js` to the real domain before launch.

---

## Deployment

The easiest option is **Vercel**, made by the creators of Next.js:

1. Push this repository to GitHub.
2. Import it on vercel.com. The defaults work (`npm run build`).
3. Add the custom domain.

It also runs on any Node.js host with `npm run build && npm start`.

> Note: Next.js language routing needs a Node.js server or Vercel. It doesn't work with `next export`
> (purely static hosting).

---

## Before launch checklist

- [ ] Native speakers review the **Amharic** and **Chinese** translations
- [ ] Replace stock photos with company product and office photos
- [ ] Replace the logo PNGs (made from a 392px WhatsApp image) with a high-resolution or vector version
- [ ] Confirm the company history (2010 Welin Trading sister company, founded 2019) and the offices still apply to Ninghua
- [ ] Replace the sample products in `products.js` with the real product list
- [ ] Confirm the official Chinese company name (the Chinese pages currently use "Ninghua Industrial Trading")
- [ ] Set real **social media URLs** in `site.js`
- [ ] Set the production **domain** (`site.url`) and, optionally, a company email
- [ ] Confirm both WhatsApp numbers are active WhatsApp accounts
- [ ] Check the map pins point to the exact office locations (`mapQuery` in `site.js`)

---

## Future improvements

The project is built so features can be added later:

- A headless CMS (e.g. Sanity or Strapi) so staff can edit products without touching code
- Product detail pages with photo galleries and specifications
- Sending the form to email or a CRM alongside WhatsApp
- A projects / portfolio page with completed construction and supply projects
- Analytics (Google Analytics or Plausible) and conversion tracking on inquiry buttons
- A downloadable product catalogue (PDF)

---

## Credits

- Stock photography: [Unsplash](https://unsplash.com) (free to use under the Unsplash License). Temporary until company photos are provided.
- Built with [Next.js](https://nextjs.org).

© Ninghua Industrial Trading, sister company of Welin Trading PLC.
