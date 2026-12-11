/**
 * Post-build step:
 * 1. Generates sitemap.xml from the known static routes and every product.
 * 2. Writes a 404.html that restores deep links on static hosts without
 *    server-side redirects (e.g. GitHub Pages).
 */
import { readFile, writeFile } from 'node:fs/promises';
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
  '/wishlist',
  '/about',
  '/contact',
  '/faq',
  '/shipping-returns',
  '/privacy',
  '/terms',
];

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
const redirect = `<script>(function(){try{sessionStorage.setItem('spa:redirect',location.pathname+location.search+location.hash);}catch(e){}location.replace(${JSON.stringify(
  base
)});})();</script>`;
await writeFile(path.join(dist, '404.html'), index.replace('</head>', `${redirect}</head>`));

console.log(`postbuild: wrote sitemap.xml (${routes.length} routes) and 404.html`);
