# Nosha Home and Furnishing — Website

> **Your Trusted Partner in Furniture, Home Furnishing and International Sourcing.**

The company website for **Nosha Home and Furnishing**, an Ethiopian supplier of furniture, home furnishing,
interior materials, sanitary ware and raw materials for furniture manufacturers. The company has offices in
**Addis Ababa, Ethiopia** and **Guangzhou, China**.

## Summary

| | |
| --- | --- |
| **What it is** | A modern, responsive marketing website that introduces the company, shows its product categories, builds credibility and collects customer inquiries |
| **Tech** | Next.js 15 (Pages Router) · React 19 · plain JavaScript · CSS Modules |
| **Backend** | None. Front-end only: inquiries are sent through WhatsApp |
| **Languages** | English (default), Amharic (አማርኛ), Simplified Chinese (简体中文) |
| **Pages** | Home · About Us · Products · 5 product category pages · Our Services · Contact Us · 404 |
| **Design** | Premium, minimal and architectural: warm beige, white, dark charcoal and subtle gold. Cormorant Garamond headings with Inter body text |
| **Content source** | Built from `Nosha_Home_and_Furnishing_Website_Brief.pdf` |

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
| `http://localhost:3000/products/furniture-home` | A category gallery |
| `http://localhost:3000/contact` | Contact, maps and inquiry form |

---

## Features

- **Responsive design** for phones, tablets and desktops, with a full-screen mobile menu
- **3 languages** with a language switcher in the header. Each language has its own URL (`/`, `/am`, `/zh`)
- **Product gallery:** 5 categories and 33 products, with filters by subcategory on each category page
- **Inquiry options on every product:** "Send Inquiry" opens the contact form already filled in, and the "WhatsApp" button opens a chat with a ready-made message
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
| `/` **Home** | Hero with headline and buttons → key figures → 5 product categories → About Nosha → Why choose us → Sourcing process (5 steps) → Industries we serve → Contact & inquiry |
| `/about` **About Us** | Company story → timeline (2010 Welin Trading → 2019 Nosha → today) → Vision & Mission → 6 core values → customers & markets → call to action |
| `/products` **Products** | All 5 categories, each with a photo, its subcategories, product count and a link |
| `/products/[category]` **Category** | Filterable product gallery → "Looking for something specific?" banner → links to the other categories |
| `/services` **Our Services** | Intro → 6 services → sourcing process → industries → call to action |
| `/contact` **Contact Us** | Office cards (call / WhatsApp) → Google Maps → inquiry form |
| `/404` | Page not found |

Category slugs: `furniture-home`, `decorative-interior`, `raw-materials`, `sanitary-bathroom`, `project-supply`.

---

## Project structure

```
Nosha-Group-Business/
├── public/
│   └── favicon.svg                 Browser tab icon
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
│   │       └── [category].js       One page per category (pre-built for every language)
│   │
│   ├── components/                 ← ALL COMPONENTS
│   │   ├── Layout.jsx              Navbar + page + Footer + WhatsApp button
│   │   ├── Navbar.jsx              Header, desktop links, mobile menu
│   │   ├── LanguageSwitcher.jsx    EN / አማ / 中文 dropdown
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx                Temporary wordmark (replace with real logo)
│   │   ├── Seo.jsx                 <head> tags for each page
│   │   ├── Hero.jsx                Home hero
│   │   ├── PageHeader.jsx          Header image + breadcrumb for inner pages
│   │   ├── SectionHeading.jsx      Small label + title + text
│   │   ├── Button.jsx              All buttons and button links
│   │   ├── Icon.jsx                Built-in icons (no icon library needed)
│   │   ├── Reveal.jsx              Fade-in-on-scroll wrapper
│   │   ├── CategoryGrid.jsx / CategoryCard.jsx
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
│   │   ├── Card.module.css         SHARED: category cards, industry tiles, product cards
│   │   ├── Features.module.css     SHARED: icon cards (why us, values, services)
│   │   ├── Split.module.css        SHARED: image + text layout
│   │   └── Navbar, Footer, Hero, PageHeader, Process, About, Products,
│   │       Contact, Form, CtaBanner, Logo, Social, WhatsAppFloat .module.css
│   │
│   ├── assets/images/              ← ALL IMAGES (41 stock photos)
│   │
│   ├── data/                       ← ALL EDITABLE CONTENT
│   │   ├── site.js                 Company name, offices, phones, WhatsApp, social links, languages
│   │   ├── categories.js           5 categories + their subcategories (3 languages)
│   │   ├── products.js             33 products (3 languages)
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
- **Images** are imported once in `data/images.js` and referred to by name (for example `image: 'pLivingSofa'`) everywhere else.

---

## Updating content

No React knowledge is needed for these changes. Edit the file, save, and the site updates.

| To change… | Edit |
| --- | --- |
| Phone numbers, WhatsApp numbers, addresses, map locations | `src/data/site.js` → `offices` |
| Social media links (set `url: ''` to hide one) | `src/data/site.js` → `socialLinks` |
| Production domain (used for SEO links) | `src/data/site.js` → `site.url` |
| Any interface text (headlines, buttons, form labels…) | `src/data/translations/en.js`, `am.js`, `zh.js` |
| Product categories / filter chips | `src/data/categories.js` |
| Products | `src/data/products.js` |
| Photos | `src/assets/images/` + `src/data/images.js` |
| Logo | `src/components/Logo.jsx` |
| Brand colors | `src/styles/globals.css` → `:root` |

### Add a product

1. Copy the photo to `src/assets/images/`, e.g. `p-oak-wardrobe.jpg` (landscape, about 1600px wide).
2. Register it in `src/data/images.js`:
   ```js
   import pOakWardrobe from '@/assets/images/p-oak-wardrobe.jpg';
   // …and add pOakWardrobe to the images object
   ```
3. Add an entry to `src/data/products.js`:
   ```js
   {
     id: 'oak-wardrobe',              // unique, lowercase, hyphens
     category: 'furniture-home',      // one of the 5 category slugs
     sub: 'storage',                  // a sub id from categories.js
     image: 'pOakWardrobe',
     name: { en: 'Oak Wardrobes', am: '…', zh: '…' },
     desc: { en: 'Solid oak wardrobes…', am: '…', zh: '…' },
   },
   ```

The product then appears automatically in its category gallery, filter count and inquiry options.

### Replace a stock photo

Overwrite the file in `src/assets/images/` with the same file name, or add a new file and update its import in
`src/data/images.js`.

### Replace the logo

Put the logo file in `src/assets/images/` and replace what `src/components/Logo.jsx` displays with a
`next/image` `<Image>`. The component accepts a `light` prop: use a white version of the logo on dark backgrounds.

---

## Languages (i18n)

- Configured in `next.config.mjs` with Next.js' built-in language routing: `en` (default, no prefix), `am` and `zh`.
- The language switcher keeps the visitor on the same page when they change language.
- **Interface text** lives in `src/data/translations/{en,am,zh}.js`. All three files have the same keys. If a key is missing in Amharic or Chinese, the English text is shown instead.
- **Product and category text** lives next to the data as `{ en, am, zh }` objects.
- Amharic and Chinese characters use Noto Sans Ethiopic and Noto Sans SC, which load only when needed. In those languages, headings switch to the sans-serif font so they're easier to read.

```js
const { t, pick, locale } = useTranslation();
t('hero.title1');          // "Creating Better Spaces." / "የተሻሉ ቦታዎችን እንፈጥራለን።" / "营造更美好的空间。"
pick(product.name);        // picks product.name[locale]
```

**To add another language:** add its code to `next.config.mjs` and to `languages` in `site.js`, create
`translations/<code>.js`, register it in `hooks/useTranslation.js`, and add the new key to every `{ en, am, zh }` object.

---

## Inquiry form & WhatsApp

There is no server, so the form works like this:

1. The visitor fills in their name, company, phone, customer type, product interest, office and message.
2. Name, phone and message are checked, and errors appear next to the fields.
3. On submit, the inquiry is formatted in the visitor's language and opened with
   `https://wa.me/<office number>?text=…` for the office they chose.
4. A thank-you message is shown, with a button to send another inquiry.

The product "Send Inquiry" buttons link to `/contact?category=…&product=…`, which fills in the form for that product.

**To switch to email or an API later:** replace the body of `handleSubmit` in `src/components/InquiryForm.jsx`
(for example with Formspree, EmailJS or your own API route). The rest of the form stays the same.

WhatsApp numbers are set in `src/data/site.js` (international format, digits only, e.g. `251960606970`).

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `--gold` | `#a8875a` | Accents, main buttons, labels |
| `--gold-light` | `#d9c4a1` | Accents on dark backgrounds |
| `--charcoal` | `#263238` | Text, dark sections, dark buttons |
| `--charcoal-deep` | `#1b2428` | Footer |
| `--beige` | `#f5f0e8` | Alternate section backgrounds |
| `--white` | `#ffffff` | Main background, cards |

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
- [ ] Replace the temporary text logo in `Logo.jsx`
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
- A projects / portfolio page with completed hotel and housing projects
- Analytics (Google Analytics or Plausible) and conversion tracking on inquiry buttons
- A downloadable product catalogue (PDF)

---

## Credits

- Stock photography: [Unsplash](https://unsplash.com) (free to use under the Unsplash License). Temporary until company photos are provided.
- Built with [Next.js](https://nextjs.org).

© Nosha Home and Furnishing, sister company of Welin Trading PLC.
