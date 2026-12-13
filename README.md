# Deploymo website

SEO-first website for **Deploymo — Event Staffing Agency in Mumbai**.
Built with **Next.js (React, JavaScript)** and styled with **Tailwind CSS v4**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build: every page pre-rendered to static HTML
npm start        # serve the production build
```

## Folder structure

```
src/
├── app/                        Routes (each folder = a URL)
│   ├── layout.js               <html>, fonts, site-wide SEO defaults
│   ├── globals.css             Tailwind + brand colours/fonts (@theme)
│   ├── (site)/                 Pages that share the header and footer
│   │   ├── layout.js           Urgent strip + header + footer + WhatsApp
│   │   ├── page.js             Homepage  →  /
│   │   └── contact/page.js     Contact   →  /contact
│   ├── sitemap.js              /sitemap.xml  (add new pages to LIVE)
│   ├── robots.js               /robots.txt
│   └── manifest.js, icon.js, opengraph-image.js
│
├── components/
│   ├── layout/                 Header, Footer, Logo, UrgentStrip, WhatsAppFloat
│   ├── sections/home/          One file per homepage section
│   ├── sections/contact/       Contact page sections
│   ├── forms/QuoteForm.js      Quote form (opens WhatsApp with the brief)
│   ├── ui/                     Reusable pieces: Container, Section, Button,
│   │                           SectionHeading, Picture, FaqList, Breadcrumbs, Icon
│   └── seo/JsonLd.js           Outputs structured data for Google
│
├── data/                       All the text and lists. Edit content here.
│   ├── site.js                 Name, phone, email, ADDRESS (fill the TODOs)
│   ├── services.js             Service categories + quote form roles
│   ├── clients.js              Client logos for the scrolling strip
│   ├── locations.js            Cities, areas, "who we work with"
│   ├── home.js                 Homepage stats, why-us, steps, case studies, guides
│   ├── faqs.js                 Homepage + contact FAQs (also used for schema)
│   └── navigation.js           Menu, footer and legal links
│
├── seo/
│   ├── keywords.js             Keyword map per page + homepage title/description
│   ├── metadata.js             pageMetadata() helper for every page
│   └── schema.js               JSON-LD builders (business, FAQ, breadcrumbs…)
│
└── lib/cn.js                   Joins Tailwind class names
```

## Styling (Tailwind)

Brand colours and fonts are defined once in `src/app/globals.css` under `@theme`
and become normal Tailwind classes:

| Class | Use |
|---|---|
| `bg-ink`, `text-ink` | Dark navy |
| `bg-accent`, `text-accent` | Brand orange |
| `bg-grey`, `border-line` | Light sections, borders |
| `text-muted` | Body copy on white |
| `font-display` | Space Grotesk (headings) |
| `animate-marquee` | Client logo strip |

Buttons: `<ButtonLink href="…" variant="primary|dark|ghost|white" size="sm|md|lg">`.
Don't pass sizing or display classes to `ButtonLink` through `className`
(they clash with its own); add a size, or wrap it in a `<span>`, instead.

## Adding a new page (e.g. a service page)

1. Create `src/app/(site)/brand-promoters-mumbai/page.js`.
2. `export const metadata = pageMetadata({ title, description, path: "/brand-promoters-mumbai" });`
3. Add JSON-LD with `breadcrumbSchema()` (+ `faqSchema()` if it has FAQs).
4. Add the URL to `LIVE` in `src/app/sitemap.js`.

## Before launch

1. `src/data/site.js`: real address, postal code, geo, opening hours, Google Maps link, social URLs.
2. Replace every `[placeholder]` (rates, third case study).
3. Add event photos to `public/images/` and set `image:` in `src/data/home.js`.
4. Google Search Console: verify (see `layout.js`), submit `/sitemap.xml`.
5. Add 301 redirects for old deploymo.com URLs in `next.config.mjs`.
