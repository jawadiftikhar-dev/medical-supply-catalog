import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Accordion } from '../components/Accordion';
import { Icon } from '../components/Icon';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';
import { SectionHead } from '../components/SectionHead';
import { Seo } from '../components/Seo';
import { categories } from '../data/categories';
import { allFaqs } from '../data/faqs';
import { kitProducts, kitTotal, kits } from '../data/kits';
import { products } from '../data/products';
import { site } from '../data/site';
import { formatPrice } from '../lib/format';
import { homePageLd } from '../lib/structuredData';

const featured = products.filter((product) => product.featured).slice(0, 6);
const heroReels = [
  featured.slice(0, 6),
  products.filter((product) => !product.featured).slice(0, 6),
];
const productsIn = (slug) => products.filter((product) => product.category === slug);
const findProduct = (slug, fallbackIndex = 0) =>
  products.find((product) => product.slug === slug) ?? products[fallbackIndex];
const homeFaqs = [allFaqs[0], allFaqs[4], allFaqs[8]];

const highlights = [
  {
    title: 'Same-day dispatch',
    body: 'In-stock orders before 2pm PKT leave the warehouse today.',
    product: findProduct('tourniquet', 0),
  },
  {
    title: 'Clinician support',
    body: 'One supply desk, Monday through Saturday, no phone trees.',
    product: findProduct('stethoscope', 1),
  },
  {
    title: '30-day returns',
    body: 'Unopened items return free; damaged shipments are replaced.',
    product: findProduct('elastic-bandage', 2),
  },
  {
    title: `Free shipping over ${formatPrice(site.freeShippingThreshold)}`,
    body: 'Ground shipping is complimentary on larger orders.',
    product: findProduct('hand-sanitizer-gel-70', 3),
  },
  {
    title: 'Curated index',
    body: 'Every SKU documented once and filed once - no duplicates to sift.',
    product: findProduct('surgical-scissors', 4),
  },
  {
    title: 'Quote in one form',
    body: 'Clinics and bulk orders get a written quote within one business day.',
    product: findProduct('sharps-container', 5),
  },
];

const orderSteps = [
  {
    time: '09:00',
    title: 'Request',
    body: 'Send the list, or build it in the catalog. One form covers product questions and clinic-sized quotes.',
  },
  {
    time: '13:00',
    title: 'Verify',
    body: 'Every SKU is checked against the index - pack size, documentation, and stock - before anything is packed.',
  },
  {
    time: '16:00',
    title: 'Pack',
    body: 'Boxes are packed by the supply desk, not a distant warehouse, and labeled with what is inside.',
  },
  {
    time: 'Day 1–4',
    title: 'Deliver',
    body: 'Same-day dispatch before 2pm PKT, with tracking that actually updates along the way.',
  },
];

export function HomePage() {
  const trackRef = useRef(null);

  const scrollHighlights = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.min(track.clientWidth * 0.9, 620),
      behavior: 'smooth',
    });
  };

  return (
    <>
      <Seo
        path="/"
        title="Free Medical Supply Storefront Template"
        description="A free, open-source medical supply catalog and storefront template built with React and Vite: 30 products, 8 categories, starter kits and a quote request flow."
        jsonLd={homePageLd()}
      />

      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero__inner">
          <div className="hero__top">
            <div className="hero__copy">
              <p className="hero__kicker">
                <span className="hero__kicker-dot" aria-hidden="true" />
                Multi-category medical supply
              </p>
              <h1 className="hero__title" id="hero-title">
                <span>Supplies</span>
                <span>designed</span>
                <span>
                  around <em>care</em>.
                </span>
              </h1>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/catalog">
                  <Icon name="plus" size={15} />
                  Shop the catalog
                </Link>
                <Link className="btn btn--ghost" to="/catalog">
                  <Icon name="search" size={15} />
                  Find a supply
                </Link>
              </div>
              <p className="hero__assure">
                <Icon name="check" size={14} />
                Free &amp; open source
                <span className="hero__assure-sep" aria-hidden="true" />
                <Icon name="truck" size={14} />
                Ships same day
              </p>
            </div>

            <div className="hero__media" aria-hidden="true">
              {heroReels.map((reel, reelIndex) => (
                <div
                  className={`hero__reel${reelIndex === 1 ? ' hero__reel--reverse' : ''}`}
                  key={reelIndex}
                >
                  <div className="hero__reel-track">
                    {[0, 1].map((copy) => (
                      <div className="hero__reel-group" key={copy}>
                        {reel.map((product) => (
                          <figure className="hero__reel-item" key={`${copy}-${product.slug}`}>
                            <ProductImage product={product} sizes="180px" />
                          </figure>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="hero__stats">
            <li>
              <strong>{products.length}</strong>
              <span>Supplies indexed</span>
            </li>
            <li>
              <strong>{categories.length}</strong>
              <span>Supply categories</span>
            </li>
            <li>
              <strong>{formatPrice(site.freeShippingThreshold)}</strong>
              <span>Free shipping from</span>
            </li>
            <li>
              <strong>30</strong>
              <span>Day returns</span>
            </li>
          </ul>

          <div className="hero__bottom">
            <p className="hero__note">
              From exam-room essentials to emergency gear, Medical Supply Catalog brings
              documented, in-stock supplies together under one index - so ordering is
              faster, clearer, and more connected.
            </p>
            <a className="hero__scroll" href="#collection" aria-label="Scroll to the highlights">
              <Icon name="chevron-down" size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="collection" aria-labelledby="highlights-title">
        <div className="section-head section-head--split">
          <div>
            <p className="mono-label">§ 01 · Why order here</p>
            <h2 className="section-head__title" id="highlights-title">
              Everything you need for a well-run practice - in one place.
            </h2>
            <p className="section-head__lede">
              Healthcare ordering shouldn’t mean five tabs, buried specs, and surprise fees.
              One index, one desk, one delivery.
            </p>
          </div>
          <div className="carousel__controls">
            <button
              type="button"
              className="circle-btn"
              aria-label="Scroll highlights left"
              aria-controls="highlights-track"
              onClick={() => scrollHighlights(-1)}
            >
              <Icon name="arrow-left" size={18} />
            </button>
            <button
              type="button"
              className="circle-btn"
              aria-label="Scroll highlights right"
              aria-controls="highlights-track"
              onClick={() => scrollHighlights(1)}
            >
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </div>

        <div
          className="carousel"
          id="highlights-track"
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Ordering highlights"
        >
          {highlights.map((item, index) => (
            <article className="highlight-card" key={item.title}>
              <div className="highlight-card__media">
                <ProductImage product={item.product} sizes="(min-width: 900px) 27vw, 80vw" />
              </div>
              <span className="highlight-card__index mono" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="highlight-card__body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="specialty-title">
        <div className="specialty-head">
          <div>
            <p className="mono-label">§ 02 · The index</p>
            <h2 className="specialty-head__title" id="specialty-title">
              Every supply across every major category.
            </h2>
            <p className="specialty-head__lede">
              Browse exam-room essentials, diagnostics, wound care, and more - filed so
              nothing has to be found twice.
            </p>
          </div>
          <div className="specialty-head__actions">
            <Link className="btn btn--primary" to="/catalog">
              Shop all supplies
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link className="btn btn--outline" to="/categories">
              Browse categories
              <Icon name="search" size={15} />
            </Link>
          </div>
        </div>

        <div className="specialty-grid">
          {categories.map((category) => {
            const items = productsIn(category.slug);
            return (
              <Link
                key={category.slug}
                className="specialty-card"
                to={`/catalog?category=${category.slug}`}
              >
                <span className="specialty-card__thumb">
                  <ProductImage product={items[0]} sizes="44px" />
                </span>
                <span className="specialty-card__name">{category.name}</span>
                <span className="specialty-card__count">{items.length}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section shell" aria-labelledby="desk-title">
        <div className="desk">
          <div className="desk__media" aria-hidden="true">
            <figure className="desk__plate desk__plate--a">
              <ProductImage product={findProduct('stethoscope', 1)} sizes="(min-width: 900px) 20vw, 45vw" />
            </figure>
            <figure className="desk__plate desk__plate--b">
              <ProductImage product={findProduct('sterile-gauze-pads', 2)} sizes="(min-width: 900px) 18vw, 40vw" />
            </figure>
            <span className="desk__tag mono">Supply desk · Mon–Sat</span>
          </div>
          <div className="desk__copy">
            <p className="mono-label">§ 03 · The supply desk</p>
            <h2 className="desk__title" id="desk-title">
              A catalog that answers back.
            </h2>
            <p className="desk__lede">
              A spec you can’t find, an item you need by Friday, a clinic-sized quote -
              one desk handles it, without a phone tree.
            </p>
            <ul className="desk__list">
              <li>
                <Icon name="check" size={16} />
                Same-day replies, Monday through Saturday
              </li>
              <li>
                <Icon name="check" size={16} />
                Bulk and clinic quotes from a single form
              </li>
              <li>
                <Icon name="check" size={16} />
                Real people in Lahore, not a chatbot
              </li>
            </ul>
            <div className="desk__actions">
              <Link className="btn btn--primary" to="/contact">
                Talk to the supply desk
              </Link>
              <Link className="btn btn--outline" to="/faq">
                Read the FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          index="§ 04 · Featured"
          title="From the catalog"
          lede="Six essentials, chosen across the index."
          link={{ to: '/catalog', label: 'All supplies' }}
        />
        <div className="product-grid product-grid--featured">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} variant="featured" />
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="kits-title">
        <div className="kits-head">
          <div>
            <p className="mono-label">§ 05 · Starter kits</p>
            <h2 className="kits-head__title" id="kits-title">
              Start with a kit, add as you grow.
            </h2>
            <p className="kits-head__lede">
              Small, sensible bundles assembled from the catalog - priced from the real
              shelf, not a mystery box.
            </p>
          </div>
          <Link className="btn btn--outline" to="/kits">
            All four kits
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>

        <div className="kit-grid">
          {kits.slice(0, 3).map((kit, index) => {
            const items = kitProducts(kit);
            return (
              <article className={`kit-card kit-card--${kit.accent}`} key={kit.slug}>
                <div className="kit-card__top">
                  <span className="kit-card__index mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="kit-card__count mono">{items.length} items</span>
                </div>
                <h3 className="kit-card__name">{kit.name}</h3>
                <p className="kit-card__note">{kit.note}</p>
                <ul className="kit-card__items">
                  {items.slice(0, 3).map((product) => (
                    <li key={product.slug}>{product.name}</li>
                  ))}
                  {items.length > 3 && <li className="kit-card__more">and {items.length - 3} more</li>}
                </ul>
                <div className="kit-card__foot">
                  <span className="kit-card__total">{formatPrice(kitTotal(kit))}</span>
                  <Link to={`/kits#${kit.slug}`} className="text-link">
                    See the kit
                    <Icon name="arrow-right" size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section shell" aria-labelledby="process-title">
        <div className="dispatch">
          <div className="dispatch__head">
            <div>
              <p className="mono-label">§ 06 · How it moves</p>
              <h2 className="dispatch__title" id="process-title">
                From request to doorstep.
              </h2>
            </div>
            <p className="dispatch__note">
              Four steps, one desk. Times are PKT - in-stock orders placed before 2pm
              leave Lahore the same day.
            </p>
          </div>
          <ol className="dispatch__log">
            {orderSteps.map((step, index) => (
              <li className="dispatch__row" key={step.title}>
                <span className="dispatch__time mono">{step.time}</span>
                <span className="dispatch__marker" aria-hidden="true" />
                <div className="dispatch__body">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <span className="dispatch__index mono" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ol>
          <div className="dispatch__foot">
            <p>A question before you order? The supply desk replies within one business day.</p>
            <Link className="btn btn--inverse" to="/shipping-returns">
              Shipping &amp; returns
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="statement">
          <p className="mono-label">§ 07 · Why the catalog</p>
          <p className="statement__text">
            Care moves fast. The supplies behind it shouldn’t <em>slow anyone down</em>.
          </p>
          <div className="statement__actions">
            <Link className="btn btn--primary" to="/about">
              About the catalog
            </Link>
            <Link className="btn btn--ghost-inverse" to="/contact">
              Talk to the supply desk
            </Link>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="split">
          <SectionHead
            index="§ 08 · Questions"
            title="Before you order"
            lede="Short answers to the three things people ask most."
            link={{ to: '/faq', label: 'All questions' }}
          />
          <Accordion items={homeFaqs} name="home-faq" />
        </div>
      </section>
    </>
  );
}

export default HomePage;
