import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { ProductImage } from '../components/ProductImage';
import { Seo } from '../components/Seo';
import { kitProducts, kitTotal, kits } from '../data/kits';
import { formatPrice } from '../lib/format';

/** Starter kits assembled from real catalog items, with live totals. */
export function KitsPage() {
  return (
    <>
      <Seo
        title="Starter kits"
        description="Small, sensible starter kits for an exam room, wound care, diagnostics, or hygiene - assembled from the Medical Supply Catalog with real prices."
        path="/kits"
      />

      <PageHead
        index="§ 09 · Kits"
        title="A sensible first order."
        lede="Four bundles assembled from the catalog itself. Each kit lists its exact contents and the shelf total - swap items in or out from the catalog."
      />

      <div className="shell kits-page">
        {kits.map((kit, index) => {
          const items = kitProducts(kit);
          return (
            <section
              key={kit.slug}
              id={kit.slug}
              className={`kit-spread kit-spread--${kit.accent}`}
              aria-labelledby={`${kit.slug}-title`}
            >
              <div className="kit-spread__head">
                <p className="mono-label">
                  {String(index + 1).padStart(2, '0')} · {kit.tagline}
                </p>
                <h2 className="kit-spread__title" id={`${kit.slug}-title`}>
                  {kit.name}
                </h2>
                <p className="kit-spread__note">{kit.note}</p>
                <div className="kit-spread__actions">
                  <Link
                    className="btn btn--primary"
                    to={`/contact?product=${encodeURIComponent(kit.name)}`}
                  >
                    Ask about this kit
                    <Icon name="arrow-right" size={15} />
                  </Link>
                  <span className="kit-spread__total mono">
                    {items.length} items · {formatPrice(kitTotal(kit))}
                  </span>
                </div>
              </div>

              <ul className="kit-spread__items">
                {items.map((product) => (
                  <li key={product.slug}>
                    <Link className="kit-item" to={`/product/${product.slug}`}>
                      <span className="kit-item__thumb">
                        <ProductImage product={product} sizes="64px" />
                      </span>
                      <span className="kit-item__body">
                        <span className="kit-item__name">{product.name}</span>
                        <span className="kit-item__sku mono">{product.sku}</span>
                      </span>
                      <span className="kit-item__price">{formatPrice(product.price)}</span>
                      <Icon name="arrow-up-right" size={16} className="kit-item__arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <p className="kits-page__note">
          Prices are the catalog shelf prices and update with the data. Need a different
          mix? <Link to="/contact">Ask the supply desk</Link> for a custom kit quote.
        </p>
      </div>
    </>
  );
}

export default KitsPage;
