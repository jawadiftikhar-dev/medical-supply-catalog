# Design Direction — Medical Supply Catalog
> **Revision (December 2026) - Dispensary Ledger.** The layout kept its structure, but the visual system moved off the reference-derived pastel lilac palette to a warmer, ownable identity: paper surfaces, pharmacy-green ink, sage/sand/clay accents, tighter radii, a two-tier index header, and a dispatch-log process section. Product imagery is generated for this project with Recraft V4.1 Flash V2 (see public/images/products/LICENSE.txt). Location and pricing are Pakistan-based (Lahore, PKR).


## Brief

For clinicians, practice managers, and home caregivers who need dependable medical supplies without marketplace noise, Medical Supply Catalog is a curated supply catalog. The site must drive one action: browse the catalog and save or request what you need. The register is calm, airy, and reassuring - the visual language of a modern clinic, not a warehouse. Proof available: 30 demo SKUs across 7 categories, real product photography, working search/filter/wishlist. Constraints: static React + Vite SPA, no backend, must stay fast and WCAG AA.

## Chosen direction

**Name:** Soft Clinic
**Concept:** A healthcare storefront built on soft pastel gradients, floating pill navigation, oversized uppercase display type, rounded image cards with caption overlays, and black pill actions - the aesthetic of a contemporary multi-specialty clinic, applied to a supply catalog.
**Why this one:** The user explicitly asked to follow the uploaded reference design. It also fits the audience: warm, human, and trustworthy, with enough editorial structure to scale from a hero to dense catalog pages. The pastel gradient carries the brand without imagery of people we don't have.

## Three directions considered

### 1. Soft Clinic (chosen)
- **Lineage:** modern multi-specialty clinic sites, pastel medical branding, editorial e-commerce.
- **Type:** Instrument Sans (display + text) + IBM Plex Mono (labels/data).
- **Palette:** white and `#f4f4f6` surfaces, ink `#121316`, pastel lavender/blush/peach/mint gradients, black pill actions.
- **Grid:** 1400px shell, generous section rhythm, floating pill header.
- **Navigation:** translucent pill bar with centered links and a black CTA.
- **Hero:** full-bleed pastel gradient, uppercase headline, two pill actions, stacked stat column, product specimen card, bottom note + scroll cue.
- **Motion:** 160–420ms transitions, slow image scales, no scroll-jacking.
- **Risk:** pastel gradients can feel generic; mitigated by strong typography, honest data, and restrained accent use.

### 2. Nocturne
- Dark green-black surfaces, ivory type, copper accents, high-contrast serif.
- **Risk:** rejected by the user as feeling "third class"; it also made the bright product photography feel like a night gallery rather than a clinic.

### 3. Surgical Steel
- Platinum surfaces, graphite type, one razor accent, industrial tabular precision.
- **Risk:** cold and institutional; loses the human warmth the reference communicates.

## Identity

- **Display type:** Instrument Sans 600, tight tracking, uppercase in the hero.
- **Text type:** Instrument Sans Variable.
- **Data/label type:** IBM Plex Mono (SKUs, prices, editions).
- **Palette:**
  - surfaces: `#ffffff`, `#f4f4f6`, `#ececef`
  - ink: `#121316`, soft `#4c4f57`, muted `#82858d`
  - pastels: lavender `#d9d3f0`, blush `#f0d6dd`, peach `#f4e0d2`, mint `#d7e7de`
  - action: black `#0c0d10`
  - accent text: violet `#6b5ca5`
- **Surfaces:** white cards, soft-gray bands, pastel gradient hero and statement band.
- **Grid / max width:** 1400px shell, 1.25–2.75rem gutters, 4–7.5rem section rhythm.
- **Radii / borders / shadows:** pill buttons and chips, 18px cards, 28px large blocks, hairline `rgba(18,19,22,.08)` borders, soft diffuse shadows.
- **Motion:** 160ms micro, 260ms standard, 420ms reveals, `cubic-bezier(0.22, 1, 0.36, 1)`; reduced motion removes all non-essential movement.

## Navigation

- Fixed floating pill: logo left, links center, wishlist + black CTA right; translucent white with blur and a soft shadow.
- Mobile: logo left, wishlist and menu button right; native `<dialog>` drawer.
- Active routes marked with `aria-current` and an underline.

## Hero

Full-bleed pastel gradient with a product specimen card floating right. Left: uppercase kicker, three-line uppercase headline with an italic accent word, a black pill and a white pill action. Right: a stat column (supplies, categories, free-shipping threshold, return window) built from real catalog data. Bottom: a short mission paragraph and a circular scroll cue. At 390px the card hides, stats become a 2×2 grid, and the headline drops to ~43px.

## Section order and job of each section

1. Hero — what the catalog is, one primary action.
2. Highlights carousel — service promises as tall image cards with overlay captions and arrow controls.
3. Category grid — seven white chips with product thumbnails, linking into the catalog.
4. Featured supplies — proof of range with product cards.
5. Statement band (pastel) — trust copy + CTA.
6. FAQ preview — answer the last objection.

## Signature detail

Overlay captions on tall image cards (white type on a dark scrim), paired with airy pastel surfaces and black pill actions.

## Anti-patterns for this project

- Pure black backgrounds, neon gradients, glassmorphism everywhere.
- Fake ratings, testimonials, or company metrics; the stat column only shows real catalog facts.
- Hover-only affordances; white text on light pastels without a scrim.
- Warm cream + serif editorial treatment (used elsewhere in the workspace).

## Open questions

- Real commerce backend / checkout is out of scope; quote requests route to the contact form.
