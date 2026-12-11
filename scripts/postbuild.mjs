/**
 * Post-build step:
 * 1. Generates sitemap.xml from the known static routes and every product.
 * 2. Writes a route shell (index.html with route-specific meta) for every
 *    static route and product, so deep links return HTTP 200 on static hosts
 *    like GitHub Pages instead of a 404 fallback.
 * 3. Writes a 404.html that restores deep links on hosts without redirects.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { products } from '../src/data/products.js';
import { site } from '../src/data/site.js';

const root = process.cwd();
const dist = path.join(root, 'dist');
const base = process.env.VITE_BASE || '/';

const staticRoutes = [
  '/',
  '/catalog',
  '/categories',
  '/kits',
  '/wishlist',
  '/about',
  '/contact',
  '/faq',
  '/guide',
  '/shipping-returns',
  '/privacy',
  '/terms',
];

const staticMeta = {
  '/catalog': {
    title: 'Catalog',
    description:
      'Browse all 30 medical supplies across 8 categories - search, filter by category, and save products to your wishlist.',
  },
  '/categories': {
    title: 'Categories',
    description:
      'Explore 8 supply categories: exam room, diagnostics, monitoring, wound care, injection supplies, instruments, emergency, and hygiene.',
  },
  '/wishlist': {
    title: 'Wishlist',
    description: 'Your saved medical supplies, kept in one place and ready to review or request.',
  },
  '/kits': {
    title: 'Starter kits',
    description:
      'Starter kits for an exam room, wound care, diagnostics, and hygiene - assembled from the catalog with real prices.',
  },
  '/guide': {
    title: 'Ordering guide',
    description:
      'How to read the catalog, build a first order, restock a clinic, request a quote, and customize this free storefront template.',
  },
  '/about': {
    title: 'About',
    description: 'About the Medical Supply Catalog - a free, open-source React storefront template.',
  },
  '/contact': {
    title: 'Contact',
    description: 'Questions about an order, a product, or the free template? Get in touch.',
  },
  '/faq': {
    title: 'FAQ',
    description: 'Answers about ordering, shipping, returns, and customizing this free storefront template.',
  },
  '/shipping-returns': {
    title: 'Shipping & Returns',
    description: 'Shipping timelines, rates, and return policy for medical supply orders.',
  },
  '/privacy': {
    title: 'Privacy Policy',
    description: 'How this catalog handles your data and the information you share.',
  },
  '/terms': {
    title: 'Terms of Use',
    description: 'Terms that apply when you browse or request supplies from this catalog.',
  },
};

const routes = [...staticRoutes, ...products.map((product) => `/product/${product.slug}`)];
const today = new Date().toISOString().slice(0, 10);
const siteBase = site.url.endsWith('/') ? site.url : `${site.url}/`;
const absolute = (route) => `${siteBase}${route.replace(/^\//, '')}`;

const urlset = routes
  .map((route) => {
    const priority = route === '/' ? '1.0' : route.startsWith('/product/') ? '0.6' : '0.8';
    return [
      '  <url>',
      `    <loc>${absolute(route)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlset}\n</urlset>\n`
);

const index = await readFile(path.join(dist, 'index.html'), 'utf8');

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function shellFor(route, meta) {
  const url = absolute(route);
  const fullTitle = `${meta.title} · ${site.name}`;
  const description = escapeHtml(meta.description);

  return index
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeHtml(fullTitle)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeHtml(fullTitle)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${description}$2`);
}

for (const route of staticRoutes) {
  if (route === '/') continue;
  const meta = staticMeta[route];
  const dir = path.join(dist, route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), shellFor(route, meta));
}

for (const product of products) {
  const route = `/product/${product.slug}`;
  const dir = path.join(dist, route);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, 'index.html'),
    shellFor(route, { title: product.name, description: product.description })
  );
}

const redirect = `<script>(function(){try{sessionStorage.setItem('spa:redirect',location.pathname+location.search+location.hash);}catch(e){}location.replace(${JSON.stringify(
  base
 )});})();</script>`;
await writeFile(path.join(dist, '404.html'), index.replace('</head>', `${redirect}</head>`));

console.log(
  `postbuild: wrote sitemap.xml (${routes.length} routes), ${routes.length - 1} route shells and 404.html`
);
