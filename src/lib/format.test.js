import { describe, expect, it } from 'vitest';
import { formatPrice, pluralize } from './format.js';

describe('formatPrice', () => {
  it('formats Pakistani rupees', () => {
    expect(formatPrice(5300)).toBe('Rs 5,300');
    expect(formatPrice(0)).toBe('Rs 0');
    expect(formatPrice(1234.5)).toBe('Rs 1,235');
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
