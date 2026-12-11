/**
 * Wishlist persistence. The wishlist is an array of product slugs stored in
 * localStorage so it survives reloads without an account.
 */
export const STORAGE_KEY = 'msc-wishlist';

/** Read the stored wishlist, tolerating missing or corrupt storage. */
export function readWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

/** Persist the wishlist. Storage failures (private mode, quota) are ignored. */
export function writeWishlist(slugs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  } catch {
    /* storage unavailable: the wishlist still works for this session */
  }
}
