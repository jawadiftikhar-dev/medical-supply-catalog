import { useEffect, useRef, useState } from 'react';
import { useWishlist } from '../hooks/useWishlist';

/** Politely announces wishlist changes to assistive technology. */
export function WishlistAnnouncer() {
  const { count } = useWishlist();
  const [message, setMessage] = useState('');
  const previous = useRef(count);

  useEffect(() => {
    if (count === previous.current) return;
    setMessage(
      count === 0
        ? 'Wishlist cleared.'
        : `${count} ${count === 1 ? 'item' : 'items'} in your wishlist.`
    );
    previous.current = count;
  }, [count]);

  return (
    <p className="sr-only" role="status" aria-live="polite">
      {message}
    </p>
  );
}

export default WishlistAnnouncer;
