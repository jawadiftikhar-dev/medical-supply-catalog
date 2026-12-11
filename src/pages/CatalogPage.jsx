import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { Seo } from '../components/Seo';
import { categoryBySlug, categories } from '../data/categories';
import { products } from '../data/products';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { SORT_OPTIONS, queryProducts } from '../lib/search';
import { collectionLd } from '../lib/structuredData';

const countsByCategory = products.reduce((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1;
  return counts;
}, {});

const categoryNames = Object.fromEntries(categories.map((category) => [category.slug, category.name]));

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? 'all';
  const sort = searchParams.get('sort') ?? 'featured';

  const [inputValue, setInputValue] = useState(query);
  const debouncedQuery = useDebouncedValue(inputValue, 250);

  // Keep the URL in sync with the debounced search box. The guard skips stale
  // values when the input changed again (e.g. after "Clear filters") before
  // the debounce settled.
  useEffect(() => {
    if (inputValue !== debouncedQuery) return;
    if (debouncedQuery === query) return;
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (debouncedQuery) next.set('q', debouncedQuery);
        else next.delete('q');
        return next;
      },
      { replace: true }
    );
  }, [debouncedQuery, query, inputValue, setSearchParams]);

  // Keep the search box in sync with back/forward navigation and chip clicks.
  // Adjusting state during render is React's recommended alternative to an
  // effect for deriving state from props or URL changes.
  const [previousQuery, setPreviousQuery] = useState(query);
  if (query !== previousQuery) {
    setPreviousQuery(query);
    setInputValue(query);
  }

  const results = useMemo(
    () => queryProducts(products, { query, category, sort, categoryNames }),
    [query, category, sort]
  );

  const activeCategory = category === 'all' ? null : categoryBySlug[category];
  const hasFilters = Boolean(query) || category !== 'all' || sort !== 'featured';

  const updateParam = (key, value) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      const isDefault = value === 'all' || value === '' || (key === 'sort' && value === 'featured');
      if (isDefault) next.delete(key);
      else next.set(key, value);
      return next;
    });
  };

  const resetFilters = () => {
    setInputValue('');
    setSearchParams({}, { replace: true });
  };

  const title = activeCategory ? activeCategory.name : 'The full catalog';
  const lede = activeCategory
    ? activeCategory.description
    : 'Every supply in the index: searchable, filterable, and filed by category.';

  return (
    <>
      <Seo
        title={activeCategory ? `${activeCategory.name} supplies` : 'Catalog'}
        description={lede}
        path="/catalog"
        jsonLd={collectionLd(title, lede, '/catalog')}
      />

      <PageHead index="§ 01 · The index" title={title} lede={lede} />

      <h2 className="sr-only">Supplies</h2>

      <div className="catalog shell">
        <div className="catalog__toolbar">
          <div className="search-field">
            <label htmlFor="catalog-search" className="sr-only">
              Search supplies
            </label>
            <Icon name="search" size={18} className="search-field__icon" />
            <input
              id="catalog-search"
              type="search"
              placeholder="Search by name, SKU, or description…"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              autoComplete="off"
            />
            {inputValue && (
              <button
                type="button"
                className="search-field__clear"
                aria-label="Clear search"
                onClick={() => {
                  setInputValue('');
                  updateParam('q', '');
                }}
              >
                <Icon name="close" size={16} />
              </button>
            )}
          </div>

          <div className="sort-field">
            <label htmlFor="catalog-sort" className="mono-label">
              Sort
            </label>
            <div className="select-wrap">
              <select id="catalog-sort" value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" size={16} />
            </div>
          </div>
        </div>

        <div className="catalog__chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`chip${category === 'all' ? ' is-active' : ''}`}
            aria-pressed={category === 'all'}
            onClick={() => updateParam('category', 'all')}
          >
            All supplies
            <span className="mono chip__count">{products.length}</span>
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              className={`chip${category === item.slug ? ' is-active' : ''}`}
              aria-pressed={category === item.slug}
              onClick={() => updateParam('category', item.slug)}
            >
              {item.name}
              <span className="mono chip__count">{countsByCategory[item.slug]}</span>
            </button>
          ))}
        </div>

        <div className="catalog__status">
          <p className="mono" role="status" aria-live="polite">
            {results.length} of {products.length} supplies
            {query ? ` matching “${query}”` : ''}
          </p>
          {hasFilters && (
            <button type="button" className="text-link" onClick={resetFilters}>
              Clear filters
              <Icon name="close" size={14} />
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <div className="product-grid">
            {results.map((product, index) => (
              <ProductCard key={product.slug} product={product} eager={index < 3} />
            ))}
          </div>
        ) : (
          <EmptyState
            eyebrow="No matches"
            title="Nothing in the index matches that."
            action={
              <button type="button" className="btn btn--primary" onClick={resetFilters}>
                Reset the filters
              </button>
            }
          >
            Try a shorter search, a different spelling, or one of the seven categories.
          </EmptyState>
        )}
      </div>
    </>
  );
}

export default CatalogPage;
