import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEY, readWishlist, writeWishlist } from './wishlist.js';

function createStorageStub() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  };
}

describe('wishlist storage', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createStorageStub());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('starts empty', () => {
    expect(readWishlist()).toEqual([]);
  });

  it('round-trips saved slugs', () => {
    writeWishlist(['gloves', 'gauze']);
    expect(readWishlist()).toEqual(['gloves', 'gauze']);
  });

  it('ignores corrupt JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{not-json');
    expect(readWishlist()).toEqual([]);
  });

  it('drops non-string entries', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(['gloves', 42, null]));
    expect(readWishlist()).toEqual(['gloves']);
  });

  it('ignores a non-array payload', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ item: 'gloves' }));
    expect(readWishlist()).toEqual([]);
  });

  it('survives storage that throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
    });
    expect(readWishlist()).toEqual([]);
    expect(() => writeWishlist(['gloves'])).not.toThrow();
  });
});
