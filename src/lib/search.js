/**
 * Pure catalog query helpers, kept free of React so they are easy to test.
 */

/** Supported sort keys for the catalog grid. */
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

/**
 * Case-insensitive match against a product's name, description, category,
 * SKU, or pack size, so "gloves", "PPE", and "MSC-PPE-01" all find the same item.
 */
export function matchesQuery(product, query, categoryName = '') {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [
    product.name,
    product.description,
    product.sku,
    product.category,
    product.packSize ?? '',
    categoryName,
  ]
    .join(' ')
    .toLowerCase();
  return needle.split(/\s+/).every((term) => haystack.includes(term));
}

/** Sort a copy of the list by one of the SORT_OPTIONS values. */
export function sortProducts(products, sort = 'featured') {
  const list = [...products];
  switch (sort) {
    case 'name-asc':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return list.sort((a, b) => b.name.localeCompare(a.name));
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'featured':
    default:
      return list.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name)
      );
  }
}

/**
 * Filter by free-text query and category slug, then sort.
 * @param {Array} products
 * @param {{ query?: string, category?: string, sort?: string, categoryNames?: Record<string,string> }} options
 */
export function queryProducts(products, { query = '', category = 'all', sort = 'featured', categoryNames = {} } = {}) {
  const filtered = products.filter((product) => {
    const inCategory = category === 'all' || product.category === category;
    return inCategory && matchesQuery(product, query, categoryNames[product.category]);
  });
  return sortProducts(filtered, sort);
}

/** Products in the same category, excluding the current one, then anything else. */
export function getRelatedProducts(products, product, limit = 3) {
  if (!product) return [];
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.slug !== product.slug
  );
  const rest = products.filter(
    (item) => item.category !== product.category && item.slug !== product.slug
  );
  return [...sameCategory, ...sortProducts(rest, 'featured')].slice(0, limit);
}
