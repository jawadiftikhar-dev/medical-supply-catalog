import { useContext } from 'react';
import { WishlistContext } from '../context/wishlist-context';

/** Access the wishlist state. Must be used inside <WishlistProvider>. */
export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
