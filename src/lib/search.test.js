import { describe, expect, it } from 'vitest';
import {
  SORT_OPTIONS,
  getRelatedProducts,
  matchesQuery,
  queryProducts,
  sortProducts,
} from './search.js';

const products = [
  { slug: 'gloves', name: 'Nitrile Exam Gloves', price: 18.99, category: 'ppe', sku: 'MSC-PPE-01', featured: false, description: 'Powder-free gloves' },
  { slug: 'monitor', name: 'Blood Pressure Monitor', price: 49.95, category: 'diagnostics', sku: 'MSC-DIA-01', featured: true, description: 'Digital monitor' },
  { slug: 'gauze', name: 'Sterile Gauze Pads', price: 8.75, category: 'wound-care', sku: 'MSC-WOU-01', featured: true, description: '12-ply sponges', packSize: '4x4, 25 Count' },
  { slug: 'scissors', name: 'Surgical Scissors', price: 14.75, category: 'instruments', sku: 'MSC-INS-01', featured: false, description: 'Stainless steel' },
];

describe('matchesQuery', () => {
  it('matches everything for an empty query', () => {
    expect(matchesQuery(products[0], '')).toBe(true);
  });

  it('is case-insensitive and matches partial names', () => {
    expect(matchesQuery(products[0], 'GLOVE')).toBe(true);
  });

  it('matches SKUs, pack sizes, and category names', () => {
    expect(matchesQuery(products[0], 'msc-ppe-01')).toBe(true);
    expect(matchesQuery(products[2], '25 count')).toBe(true);
    expect(matchesQuery(products[1], 'diagnostics')).toBe(true);
  });

  it('requires every term to match', () => {
    expect(matchesQuery(products[2], 'gauze sterile')).toBe(true);
    expect(matchesQuery(products[2], 'gauze gloves')).toBe(false);
  });
});

describe('sortProducts', () => {
  it('sorts by price ascending and descending', () => {
    expect(sortProducts(products, 'price-asc').map((p) => p.slug)).toEqual(['gauze', 'scissors', 'gloves', 'monitor']);
    expect(sortProducts(products, 'price-desc').map((p) => p.slug)).toEqual(['monitor', 'gloves', 'scissors', 'gauze']);
  });

  it('sorts by name', () => {
    expect(sortProducts(products, 'name-asc')[0].slug).toBe('monitor');
  });

  it('puts featured items first by default', () => {
    const sorted = sortProducts(products, 'featured');
    expect(sorted.slice(0, 2).every((p) => p.featured)).toBe(true);
  });

  it('does not mutate the input array', () => {
    const original = [...products];
    sortProducts(products, 'price-desc');
    expect(products).toEqual(original);
  });

  it('accepts every documented sort option', () => {
    for (const option of SORT_OPTIONS) {
      expect(sortProducts(products, option.value)).toHaveLength(products.length);
    }
  });
});

describe('queryProducts', () => {
  it('combines query and category filters', () => {
    const result = queryProducts(products, { query: 'gauze', category: 'wound-care' });
    expect(result.map((p) => p.slug)).toEqual(['gauze']);
  });

  it('returns everything for the default options', () => {
    expect(queryProducts(products)).toHaveLength(products.length);
  });

  it('returns an empty list when nothing matches', () => {
    expect(queryProducts(products, { query: 'stethoscope' })).toEqual([]);
  });
});

describe('getRelatedProducts', () => {
  it('prefers the same category and excludes the current product', () => {
    const withSibling = [...products, { ...products[0], slug: 'masks', name: 'Face Masks' }];
    const related = getRelatedProducts(withSibling, products[0], 2);
    expect(related[0].slug).toBe('masks');
    expect(related.some((p) => p.slug === 'gloves')).toBe(false);
  });

  it('fills up with other products when the category is thin', () => {
    expect(getRelatedProducts(products, products[1], 3)).toHaveLength(3);
  });

  it('handles a missing product', () => {
    expect(getRelatedProducts(products, null)).toEqual([]);
  });
});
