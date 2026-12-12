import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HeartButton } from '../components/HeartButton';
import { Icon } from '../components/Icon';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';
import { SectionHead } from '../components/SectionHead';
import { Seo } from '../components/Seo';
import { categoryBySlug } from '../data/categories';
import { products } from '../data/products';
import { site } from '../data/site';
import { formatPrice } from '../lib/format';
import { getRelatedProducts } from '../lib/search';
import { breadcrumbLd, graph, productLd } from '../lib/structuredData';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) return <NotFoundPage />;

  const category = categoryBySlug[product.category];
  const related = getRelatedProducts(products, product, 3);
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Catalog', to: '/catalog' },
    { label: category.name, to: `/catalog?category=${category.slug}` },
    { label: product.name },
  ];
  const crumbLd = breadcrumbLd(
    crumbs.map(({ label, to }) => ({ name: label, path: to ?? `/product/${product.slug}` }))
  );

  const specs = [
    { label: 'SKU', value: product.sku },
    {
      label: 'Category',
      value: (
        <Link to={`/catalog?category=${category.slug}`} className="spec-table__link">
          {category.name}
        </Link>
      ),
    },
    ...(product.packSize ? [{ label: 'Pack size', value: product.packSize }] : []),
    { label: 'Availability', value: 'In stock · ships same day' },
    { label: 'Shipping', value: `Free ground over ${formatPrice(site.freeShippingThreshold)}` },
    { label: 'Returns', value: '30 days, unopened items' },
  ];

  return (
    <>
      <Seo
        title={product.name}
        description={product.description}
        path={`/product/${product.slug}`}
        type="product"
        image={`${product.image}-960.webp`}
        jsonLd={graph(productLd(product, category), crumbLd)}
      />

      <div className="shell product-crumbs">
        <Breadcrumbs items={crumbs} />
      </div>

      <article className="product shell">
        <div className="product__media">
          <figure className="plate plate--product">
            <div className="plate__media">
              <ProductImage
                product={product}
                eager
                alt={product.name}
                sizes="(min-width: 960px) 50vw, 92vw"
              />
              <span className="plate__flag mono">In stock</span>
            </div>
            <figcaption className="plate__caption">
              <span className="mono plate__sku">{product.sku}</span>
              <span className="mono plate__price">{formatPrice(product.price)}</span>
            </figcaption>
          </figure>
        </div>

        <div className="product__info">
          <p className="mono-label product__eyebrow">
            {category.name} · {product.sku}
          </p>
          <h1 className="product__title">{product.name}</h1>
          <p className="product__price">{formatPrice(product.price)}</p>
          <p className="product__desc">{product.description}</p>

          <div className="product__actions">
            <HeartButton product={product} size={18} withLabel />
            <Link className="btn btn--primary" to={`/contact?product=${encodeURIComponent(product.name)}`}>
              Request a quote
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>

          <dl className="spec-table">
            {specs.map((spec) => (
              <div key={spec.label} className="spec-table__row">
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>

          <p className="product__note">
            Questions about this item? Call{' '}
            <a href={site.phoneHref}>{site.phone}</a> or{' '}
            <Link to="/contact">contact the supply desk</Link>.
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section shell">
          <SectionHead
            index="§ 03 · Related"
            title="Filed nearby"
            lede="The same shelf, or the same job."
            link={{ to: '/catalog', label: 'All supplies' }}
          />
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default ProductPage;
