import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { formatPrice } from '../lib/format';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { site } from '../data/site';

const principles = [
  {
    title: 'Indexed, not endless',
    body: 'Every supply is filed under exactly one category and carries a SKU you can quote on the phone. The catalog is meant to be searched, not scrolled.',
  },
  {
    title: 'Specs before slogans',
    body: 'Pages lead with what an item is, what comes in the pack, and what it costs. If a detail isn’t known, we say so instead of decorating it.',
  },
  {
    title: 'Care for the caregiver',
    body: 'Clinics, solo practitioners, and households all order here. Support stays human: one desk, Monday through Saturday, no phone trees.',
  },
];

const steps = [
  {
    title: 'Source',
    body: 'Supplies come from manufacturers and distributors with documented lots and expiry dates.',
  },
  {
    title: 'Document',
    body: 'Each item is checked in, photographed, and filed with its SKU, pack size, and category.',
  },
  {
    title: 'Ship',
    body: 'In-stock orders leave the warehouse the same business day, packed for the clinic shelf.',
  },
];

export function AboutPage() {
  const lede = `Medical Supply Catalog is a curated index of clinical supplies: ${products.length} SKUs across ${categories.length} categories, documented like specimens and shipped like essentials.`;

  return (
    <>
      <Seo title="About" description={lede} path="/about" />
      <PageHead index="§ 07 · About" title="A catalog, not a marketplace." lede={lede} />

      <section className="shell about-intro">
        <div className="about-intro__copy">
          <p>
            Most medical supply shopping happens in a sea of listings: the same glove
            repeated forty times, sizes buried in titles, and prices that change by the
            scroll. We built this catalog as the opposite: one index, one entry per
            supply, and every entry written the way a clinician would want to read it.
          </p>
          <p>
            The catalog is organized for the moment before an order: checking what a
            pack actually contains, whether an item is in stock, and what it will arrive
            in. If a question isn’t answered on the page, the supply desk is one call
            away.
          </p>
        </div>
        <dl className="about-facts">
          <div>
            <dt className="mono-label">Supplies indexed</dt>
            <dd>{products.length}</dd>
          </div>
          <div>
            <dt className="mono-label">Categories</dt>
            <dd>{categories.length}</dd>
          </div>
          <div>
            <dt className="mono-label">Free shipping over</dt>
            <dd>{formatPrice(site.freeShippingThreshold)}</dd>
          </div>
          <div>
            <dt className="mono-label">Return window</dt>
            <dd>30 days</dd>
          </div>
        </dl>
      </section>

      <section className="section shell">
        <h2 className="about-heading">What the catalog believes</h2>
        <div className="principle-grid">
          {principles.map((principle, index) => (
            <article key={principle.title} className="principle">
              <p className="mono-label">{String(index + 1).padStart(2, '0')}</p>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <h2 className="about-heading">How an item gets indexed</h2>
        <ol className="step-list">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="mono step-list__number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section shell">
        <div className="cta-line">
          <p className="mono-label">Keep in touch</p>
          <p className="cta-line__text">A question the index doesn’t answer?</p>
          <Link className="btn btn--primary" to="/contact">
            Contact the supply desk
            <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
