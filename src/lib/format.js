/**
 * Small formatting helpers shared across the storefront.
 */

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

/** Format a number as US dollars, e.g. 18.99 -> "$18.99". */
export function formatPrice(value) {
  return priceFormatter.format(value);
}

/** "1 item" / "3 items", with a sensible automatic plural. */
export function pluralize(count, singular, plural) {
  if (count === 1) return `1 ${singular}`;
  const many = plural ?? autoPlural(singular);
  return `${count} ${many}`;
}

function autoPlural(word) {
  if (/[^aeiou]y$/i.test(word)) return `${word.slice(0, -1)}ies`;
  if (/(s|x|z|ch|sh)$/i.test(word)) return `${word}es`;
  return `${word}s`;
}

/** Human-friendly date, e.g. "December 11, 2026". */
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date instanceof Date ? date : new Date(date));
}
