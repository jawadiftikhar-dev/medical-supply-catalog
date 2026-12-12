# Asset Licenses — Medical Supply Catalog

**Copyright © 2026 Jawad Iftikhar.** All rights reserved except where a different license is stated below.

This file covers every non-code asset used by the project: fonts, icons, the brand mark, product images and artwork. The source code has its own license (MIT, see [LICENSE](./LICENSE)).

## Summary

| Asset | Location | Owner / license |
| --- | --- | --- |
| Source code | `src/`, `scripts/`, config files | MIT © 2026 Jawad Iftikhar — see [LICENSE](./LICENSE) |
| Brand mark & favicon | `src/components/Logo.jsx`, `public/favicon.svg` | © 2026 Jawad Iftikhar — all rights reserved |
| Interface icons | `src/components/Icon.jsx` | © 2026 Jawad Iftikhar — all rights reserved |
| Product images | `public/images/products/` | © 2026 Jawad Iftikhar — all rights reserved |
| Social preview artwork | `public/og-image.png` | © 2026 Jawad Iftikhar — all rights reserved |
| Instrument Sans (font) | bundled through `@fontsource-variable/instrument-sans` | SIL OFL 1.1 © 2022 The Instrument Sans Project Authors |
| IBM Plex Mono (font) | bundled through `@fontsource/ibm-plex-mono` | SIL OFL 1.1 © 2017 IBM Corp. |
| JavaScript libraries | `package.json` / `node_modules` | Their own licenses (mostly MIT) |

## 1. Fonts

Both typefaces are self-hosted and bundled with the site. They are free for commercial use, embedding and redistribution as part of this project, under the SIL Open Font License 1.1. The OFL does not allow selling the fonts on their own, and any reserved font names must be respected.

### Instrument Sans
- **Copyright:** 2022 The Instrument Sans Project Authors (https://github.com/Instrument/instrument-sans)
- **License:** SIL Open Font License, Version 1.1
- **Full text:** `node_modules/@fontsource-variable/instrument-sans/LICENSE`, or https://openfontlicense.org

### IBM Plex Mono
- **Copyright:** 2017 IBM Corp. All rights reserved.
- **License:** SIL Open Font License, Version 1.1
- **Full text:** `node_modules/@fontsource/ibm-plex-mono/LICENSE`, or https://openfontlicense.org

No other fonts are used. The system font fallbacks (`system-ui`, `Segoe UI`, `Consolas`, etc.) are provided by the visitor's operating system and are not distributed with this project.

## 2. Icons

Every interface icon in this project (search, heart, menu, arrows, chevrons, status icons and the rest of the set) is a custom-drawn inline SVG, created specifically for Medical Supply Catalog. No third-party icon set or icon font is used.

- **Owner:** Jawad Iftikhar
- **License:** © 2026 Jawad Iftikhar. All rights reserved. Not covered by the MIT license.

## 3. Brand mark and favicon

The logo mark and the favicon are original vector artwork drawn for this project.

- **Owner:** Jawad Iftikhar
- **License:** © 2026 Jawad Iftikhar. All rights reserved. Not covered by the MIT license.

## 4. Product images and artwork

All product images in `public/images/products/` and the social preview artwork in `public/og-image.png` were generated/created by **Jawad Iftikhar** for this project.

- **Owner:** Jawad Iftikhar / Medical Supply Catalog
- **License:** © 2026 Jawad Iftikhar. All rights reserved. Not covered by the MIT license.
- **Restrictions:** These images may not be copied, redistributed, resold or reused outside this project without written permission.

No stock photography, third-party illustration or other external artwork is used in this project.

## 5. Third-party software libraries

The application is built with open-source packages, each retaining its own license:

- **React**, **React DOM**, **React Router** — MIT License, © Meta Platforms, Inc. and affiliates / Remix Software Inc.
- **Vite**, **Vitest**, **oxlint**, **@vitejs/plugin-react** — MIT License, © their respective authors.
- **Fontsource** packaging (`@fontsource*` packages) — MIT License for the packaging; the fonts themselves are under the OFL 1.1 described above.

The complete license text for each package is available in its folder under `node_modules/`.

## 6. Contact

For licensing questions or permission requests: **hello@jawadiftikhar.com** · https://www.jawadiftikhar.com
