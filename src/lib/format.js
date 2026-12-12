/**
 * Small formatting helpers shared across the storefront.
 */

const priceFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

/** Format a number as Pakistani rupees, e.g. 5300 -> "Rs 5,300". */
export function formatPrice(value) {
  return `Rs ${priceFormatter.format(Math.round(value))}`;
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
