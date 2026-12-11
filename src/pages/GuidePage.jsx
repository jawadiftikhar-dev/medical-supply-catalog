import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { site } from '../data/site';

const sections = [
  {
    id: 'organization',
    title: 'How the index is organized',
    body: (
      <>
        <p>
          Every supply belongs to exactly one category - exam room, diagnostics,
          monitoring, wound care, injection supplies, instruments, emergency, or hygiene.
          Categories are a filing system, not a recommendation: the same gauze is wound care
          whether you run a clinic or keep a first-aid shelf at home.
        </p>
        <p>
          Each product also has a unique SKU, like <span className="mono">MSC-WOU-01</span>.
          The letters name the category and the number is the order it was indexed, so a SKU
          is stable even if a product is renamed or moved.
        </p>
      </>
    ),
  },
  {
    id: 'listing',
    title: 'Reading a listing',
    body: (
      <>
        <p>A product page carries the four things worth checking before you order:</p>
        <ul>
          <li>
            <strong>Pack size</strong> - a box of 100 gloves is not one glove. The pack size
            sits next to the price on every card.
          </li>
          <li>
            <strong>Price</strong> - the shelf price for the pack as listed, in US dollars.
          </li>
          <li>
            <strong>Category</strong> - where it lives in the index, and what you will find
            nearby.
          </li>
          <li>
            <strong>SKU</strong> - the identifier to quote if you call or email the supply
            desk.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'first-order',
    title: 'Building a first order',
    body: (
      <>
        <p>
          Start from a <Link to="/kits">starter kit</Link> rather than a blank list. The exam
          room kit covers the basics of a first room; the wound care and diagnostics kits
          cover two more of the most common visits. Each kit totals real catalog prices, and
          you can remove anything you already have.
        </p>
        <p>
          Then add the consumables you will actually run out of - gloves, gauze, tape,
          sanitizer - in the quantity you use in a month, not the quantity that fits the
          shelf.
        </p>
      </>
    ),
  },
  {
    id: 'restock',
    title: 'A restock rhythm',
    body: (
      <>
        <p>
          Supplies fail quietly: a box that is almost empty looks the same as a box that is
          full until the day it isn&apos;t. A short monthly sweep is usually enough:
        </p>
        <ul>
          <li>Check gloves, masks, and sanitizer first - they run out fastest.</li>
          <li>Count dressings and tape, and note anything below a two-week supply.</li>
          <li>Check expiry dates on sterile items and rotate the oldest forward.</li>
          <li>Save your core list to the wishlist so the next order starts half-done.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'clinic',
    title: 'Buying for a clinic',
    body: (
      <>
        <p>
          Bulk and clinic orders are quoted rather than checked out on the spot. Send the
          list - SKUs or product names - through the <Link to="/contact">contact form</Link>{' '}
          and the supply desk replies with a written quote, usually within one business day.
          See <Link to="/shipping-returns">shipping &amp; returns</Link> for timelines and the
          return policy.
        </p>
        <p>
          Questions by phone or mail: <a href={site.phoneHref}>{site.phone}</a> ·{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: 'template',
    title: 'Using this as a template',
    body: (
      <>
        <p>
          This storefront is free and open source. The catalog lives in plain data files
          under <span className="mono">src/data</span>, so you can replace the products,
          categories, FAQs, and site details without touching a component. Prices and totals
          recalculate everywhere - cards, kits, sitemap - from that one source.
        </p>
        <p>
          To run it locally: <span className="mono">npm install</span>, then{' '}
          <span className="mono">npm run dev</span>. To publish it, read the README in the
          repository - the included GitHub Pages workflow builds and deploys on every push.
        </p>
        <p>
          <a className="text-link" href={site.repo} target="_blank" rel="noreferrer noopener">
            Download the source on GitHub
          </a>
        </p>
      </>
    ),
  },
];

/** Long-form guide: sticky contents rail plus numbered article sections. */
export function GuidePage() {
  return (
    <>
      <Seo
        title="Ordering guide"
        description="How to read the catalog, build a first order, restock a clinic, request a quote - and how to customize this free storefront template."
        path="/guide"
      />

      <PageHead
        index="§ 10 · Guide"
        title="How to order from an index."
        lede="A practical guide to reading listings, assembling a first order, keeping a shelf stocked, and turning this catalog into your own."
      />

      <div className="shell guide">
        <nav className="guide__toc" aria-label="On this page">
          <p className="mono-label">On this page</p>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="guide__body">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <span className="mono-label">
                {String(index + 1).padStart(2, '0')} · Guide
              </span>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}

export default GuidePage;
