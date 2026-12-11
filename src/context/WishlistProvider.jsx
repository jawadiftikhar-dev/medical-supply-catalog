import { useCallback, useEffect, useMemo, useState } from 'react';
import { WishlistContext } from './wishlist-context';
import { readWishlist, writeWishlist } from '../lib/wishlist';

/**
 * Provides the saved-products wishlist to the whole app and keeps it in sync
 * with localStorage.
 */
export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => readWishlist());

  useEffect(() => {
    writeWishlist(wishlist);
  }, [wishlist]);

  const toggle = useCallback((slug) => {
    setWishlist((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]
    );
  }, []);

  const remove = useCallback((slug) => {
    setWishlist((current) => current.filter((item) => item !== slug));
  }, []);

  const clear = useCallback(() => setWishlist([]), []);

  const value = useMemo(
    () => ({
      wishlist,
      count: wishlist.length,
      has: (slug) => wishlist.includes(slug),
      toggle,
      remove,
      clear,
    }),
    [wishlist, toggle, remove, clear]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
