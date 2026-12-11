import { Link } from 'react-router-dom';
import { HeartButton } from './HeartButton';
import { ProductImage } from './ProductImage';
import { categoryBySlug } from '../data/categories';
import { formatPrice } from '../lib/format';

/** Catalog card: image plate, specimen label, name, price, wishlist toggle. */
export function ProductCard({ product, eager = false, variant }) {
  const category = categoryBySlug[product.category];

  return (
    <article className={`product-card${variant ? ` product-card--${variant}` : ''}`}>
      <div className="product-card__media">
        <Link to={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true" className="product-card__image-link">
          <ProductImage
            product={product}
            eager={eager}
            sizes="(min-width: 1200px) 30vw, (min-width: 768px) 45vw, 92vw"
          />
        </Link>
        <span className="product-card__sku mono">{product.sku}</span>
        <HeartButton product={product} className="product-card__heart" />
      </div>

      <div className="product-card__body">
        <p className="product-card__category mono-label">{category?.name}</p>
        <h3 className="product-card__title">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className="product-card__meta">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {product.packSize && <span className="mono product-card__pack">{product.packSize}</span>}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
