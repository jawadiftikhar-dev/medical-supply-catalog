import { useEffect } from 'react';
import { site } from '../data/site';

/** Absolute URL for a path on this site, used by canonical and Open Graph tags. */
export function absoluteUrl(path = '/') {
  const base = site.url.endsWith('/') ? site.url : `${site.url}/`;
  return `${base}${String(path).replace(/^\//, '')}`;
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Keeps the document head in sync with the current route: title, description,
 * canonical URL, Open Graph/Twitter tags, robots, and JSON-LD.
 */
export function usePageMeta({
  title,
  description = site.description,
  path = '/',
  image = '/og-image.png',
  type = 'website',
  jsonLd,
  noindex = false,
}) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`;
    const url = absoluteUrl(path);
    const imageUrl = absoluteUrl(image);

    document.title = fullTitle;

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    setMeta('property', 'og:site_name', site.name);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:locale', site.locale);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);

    setLink('canonical', url);

    const existing = document.getElementById('page-jsonld');
    if (jsonLdString) {
      const script = existing ?? document.createElement('script');
      script.id = 'page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = jsonLdString;
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }
  }, [title, description, path, image, type, jsonLdString, noindex]);
}
