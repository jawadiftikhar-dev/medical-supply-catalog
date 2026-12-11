import { Icon } from './Icon';
import { useWishlist } from '../hooks/useWishlist';

/**
 * Wishlist toggle with a pressed state and an accessible name per product.
 * `withLabel` renders a visible text label for larger surfaces.
 */
export function HeartButton({ product, className = '', size = 20, withLabel = false }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);

  return (
    <button
      type="button"
      className={`heart ${saved ? 'is-saved' : ''} ${withLabel ? 'heart--with-label' : ''} ${className}`.trim()}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={() => toggle(product.slug)}
    >
      <Icon name={saved ? 'heart-filled' : 'heart'} size={size} />
      {withLabel && <span>{saved ? 'Saved to wishlist' : 'Save to wishlist'}</span>}
    </button>
  );
}

export default HeartButton;
