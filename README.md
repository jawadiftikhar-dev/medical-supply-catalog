# Medical Supply Catalog

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadiftikhar-dev/medical-supply-catalog/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadiftikhar-dev/medical-supply-catalog).
> **Full documentation:** [docs.jawadiftikhar.com/docs/medical-supply.html](https://docs.jawadiftikhar.com/docs/medical-supply.html) - setup, customisation, deployment and connecting real data.

A free, open-source, multi-page medical supply storefront built with React 19 + Vite. Download it, customize it, and ship it.

- **Live demo (GitHub Pages):** https://medical-supply.jawadiftikhar.com/
- **Repository:** https://github.com/jawadiftikhar-dev/medical-supply-catalog
- **Built by:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

---

## Download this website

This project is free to download, use, and modify:

- **Clone it:** `git clone https://github.com/jawadiftikhar-dev/medical-supply-catalog.git`
- **Download a ZIP:** https://github.com/jawadiftikhar-dev/medical-supply-catalog
- **Fork it:** https://github.com/jawadiftikhar-dev/medical-supply-catalog/fork

There is no account, license fee, or sign-up. It ships with the full source code, 30 demo products, self-hosted fonts, and optimized product images.

## What this is

Medical Supply Catalog is a front-end demonstration of a curated medical supply store: every supply has its own page, every page has real content, and the whole catalog is searchable and filterable from the URL. It is built as a clean starting point for a healthcare storefront, a clinic catalog, or any product index you want to adapt.

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, highlights carousel, category index, supply desk, featured supplies, statement, FAQ preview |
| `/catalog` | Full catalog with search, category filters, and sorting (all URL-addressable) |
| `/categories` | The eight categories, with counts and sample supplies |
| `/product/:slug` | Product detail: plate image, specs, wishlist, quote request, related items |
| `/wishlist` | Saved supplies, persisted in `localStorage` |
| `/about` | What the catalog believes and how an item gets indexed |
| `/contact` | Contact form (Netlify Forms) with client-side validation |
| `/faq` | Grouped questions and answers, with `FAQPage` structured data |
| `/shipping-returns` | Shipping methods, returns, damaged items |
| `/privacy`, `/terms` | Policies |
| any other path | A designed 404 page |

### Features

- **Catalog search** matches names, descriptions, SKUs, pack sizes, and categories; filters and sort order live in the URL so views can be shared and restored.
- **Wishlist** works without an account: saved supplies persist across reloads and are announced to assistive technology.
- **Accessible interactions**: native `<dialog>` drawer with focus restoration, keyboard support, visible focus states, a skip link, and route-change focus management.
- **SEO**: per-route titles, descriptions, canonical URLs, Open Graph/Twitter metadata, JSON-LD (`Organization`, `WebSite`, `Product`, `BreadcrumbList`, `FAQPage`, `CollectionPage`), `robots.txt`, and a sitemap generated at build time.
- **Performance**: route-level code splitting, self-hosted subset fonts, two-width WebP product images with `srcset`/`sizes` and intrinsic dimensions, and no runtime UI libraries.
- **Quality gates**: 25 unit tests (Vitest), Oxlint, and a production build with a post-build sitemap/404 step.

---

## Tech stack

- **React 19** + **React Router 7** (client-side routing)
- **Vite 8** for dev/build
- **Plain CSS** with design tokens (OKLCH palette, fluid type scale) - no UI framework
- **Fontsource** self-hosted fonts: Instrument Sans (display + text), IBM Plex Mono (labels)
- **Vitest** for unit tests, **Oxlint** for linting

The visual direction ("Soft Clinic") is documented in [DESIGN.md](./DESIGN.md).

---

## Getting started

```bash
npm install
npm run dev        # dev server
npm run build      # production build into dist/
npm run preview    # preview the production build
npm test           # unit tests
npm run lint       # Oxlint
```

Node 20+ is required (the CI uses Node 22).

---

## Customize it

- **Brand & contact details:** `src/data/site.js` (name, URL, phone, email, address, hours).
- **Products:** `src/data/products.js` plus images in `public/images/products/`.
- **Categories:** `src/data/categories.js`.
- **Colors, type, spacing:** `src/styles/tokens.css`.
- **SEO copy:** `index.html` and the per-page `<Seo>` calls.

### Adding a product

1. Add an entry to `src/data/products.js` (slug, name, category, price, description, pack size, SKU, image base path).
2. Drop `${slug}-480.webp` and `${slug}-960.webp` into `public/images/products/`.
3. The catalog, category pages, related products, wishlist, sitemap, and structured data pick it up automatically.

---

## Deployment

### GitHub Pages (primary)

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`. Enable Pages with **Settings → Pages → Source: GitHub Actions**.

### Netlify

`netlify.toml` defines the build, an SPA rewrite, long-lived asset caching, and security headers. The contact form is handled by Netlify Forms.

### Any static host

`npm run build` produces a static bundle in `dist/`. `scripts/postbuild.mjs` writes a `404.html` that restores deep links on hosts without redirects, and `VITE_BASE` can be set when serving from a subpath.

---

## SEO

The template ships with:

- per-route title, description, canonical URL, Open Graph and Twitter tags
- JSON-LD structured data for the store, products, breadcrumbs, and FAQs
- `robots.txt` and a build-generated `sitemap.xml`
- semantic headings, a single `h1` per page, and descriptive alt text

If you deploy your own copy, update `site.url` in `src/data/site.js` and the canonical URL in `index.html` to your domain - otherwise search engines will attribute your copy to the original.

---

## Hire me

**Want this customized - or a completely different website?**

I build premium, fully integrated websites and web apps: storefronts, dashboards, landing pages, and custom tools with real payment, CMS, auth, and API integrations. If you want this project tailored to your brand, or you have a new idea, let's talk.

- **Website & contact:** https://www.jawadiftikhar.com#contact
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 698 7496](https://wa.me/923076987496)
- **All projects:** https://www.jawadiftikhar.com/projects

---

## Credits

Designed and built by [Jawad Iftikhar](https://www.jawadiftikhar.com). Product data is illustrative demo content; the contact details point to the real supply desk in Lahore, Pakistan.

The source code is released under the [MIT License](./LICENSE). The product images are owned by this project and are **not** covered by the MIT license - see [`ASSET-LICENSES.md`](./ASSET-LICENSES.md) for every asset (images, icons, fonts) and its license.

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of Medical Supply Catalog and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
