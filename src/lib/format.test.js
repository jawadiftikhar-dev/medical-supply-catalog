import { describe, expect, it } from 'vitest';
import { formatPrice, pluralize } from './format.js';

describe('formatPrice', () => {
  it('formats US dollars', () => {
    expect(formatPrice(18.99)).toBe('$18.99');
    expect(formatPrice(0)).toBe('$0.00');
    expect(formatPrice(1234.5)).toBe('$1,234.50');
  });
});

describe('pluralize', () => {
  it('uses the singular for one', () => {
    expect(pluralize(1, 'supply')).toBe('1 supply');
  });

  it('uses the plural otherwise', () => {
    expect(pluralize(0, 'supply')).toBe('0 supplies');
    expect(pluralize(3, 'supply')).toBe('3 supplies');
  });

  it('accepts an irregular plural', () => {
    expect(pluralize(2, 'entry', 'entries')).toBe('2 entries');
  });
});
