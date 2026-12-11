import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { Seo } from '../components/Seo';
import { products } from '../data/products';
import { useWishlist } from '../hooks/useWishlist';
import { pluralize } from '../lib/format';

export function WishlistPage() {
  const { wishlist, clear, count } = useWishlist();
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 4000);
    return () => clearTimeout(timer);
  }, [confirming]);

  const saved = wishlist
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Seo
        title="Wishlist"
        description="Supplies you have saved in this browser, kept between visits."
        path="/wishlist"
        noindex
      />

      <PageHead
        index="§ 06 · Saved"
        title="Wishlist"
        lede={
          count > 0
            ? `${pluralize(count, 'supply')} saved in this browser.`
            : 'Saved supplies stay in this browser between visits.'
        }
        actions={
          saved.length > 0 ? (
            <button
              type="button"
              className={`btn btn--ghost${confirming ? ' is-danger' : ''}`}
              onClick={() => {
                if (confirming) {
                  clear();
                  setConfirming(false);
                } else {
                  setConfirming(true);
                }
              }}
            >
              <Icon name="trash" size={16} />
              {confirming ? 'Confirm clear' : 'Clear all'}
            </button>
          ) : null
        }
      />

      <div className="shell wishlist">
        <h2 className="sr-only">Saved supplies</h2>
        {saved.length > 0 ? (
          <div className="product-grid">
            {saved.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            eyebrow="Wishlist empty"
            title="Nothing saved yet."
            action={
              <Link className="btn btn--primary" to="/catalog">
                Open the catalog
                <Icon name="arrow-right" size={18} />
              </Link>
            }
          >
            Use the heart on any supply to keep it here for later.
          </EmptyState>
        )}
      </div>
    </>
  );
}

export default WishlistPage;
