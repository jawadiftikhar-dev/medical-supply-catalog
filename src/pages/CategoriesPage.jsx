import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { collectionLd } from '../lib/structuredData';

const byCategory = (slug) => products.filter((product) => product.category === slug);

export function CategoriesPage() {
  const lede = 'Seven categories, one index. Open a door to see every supply filed behind it.';

  return (
    <>
      <Seo
        title="Categories"
        description={lede}
        path="/categories"
        jsonLd={collectionLd('Supply categories', lede, '/categories')}
      />

      <PageHead index="§ 02 · Index of categories" title="Seven doors into the catalog" lede={lede} />

      <div className="shell category-grid">
        {categories.map((category, index) => {
          const items = byCategory(category.slug);
          return (
            <article key={category.slug} className="category-card">
              <p className="mono-label category-card__index">
                {String(index + 1).padStart(2, '0')} · {items.length} supplies
              </p>
              <h2 className="category-card__title">
                <Link to={`/catalog?category=${category.slug}`}>{category.name}</Link>
              </h2>
              <p className="category-card__desc">{category.description}</p>
              <ul className="category-card__sample">
                {items.slice(0, 3).map((product) => (
                  <li key={product.slug}>
                    <Link to={`/product/${product.slug}`}>{product.name}</Link>
                  </li>
                ))}
              </ul>
              <Link className="text-link category-card__link" to={`/catalog?category=${category.slug}`}>
                Browse {category.name}
                <Icon name="arrow-right" size={16} />
              </Link>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default CategoriesPage;
