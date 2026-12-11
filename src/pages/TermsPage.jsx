import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { site } from '../data/site';

export function TermsPage() {
  const lede = 'The ground rules for using this catalog and ordering from it.';

  return (
    <>
      <Seo title="Terms of service" description={lede} path="/terms" />
      <PageHead index="§ 11 · Policies" title="Terms of service" lede={lede} />

      <div className="shell prose">
        <p className="prose__meta mono">Effective December 2026</p>

        <section aria-labelledby="use-of-site">
          <h2 id="use-of-site">Using this site</h2>
          <p>
            This catalog is provided by {site.name}. By browsing or ordering, you agree to
            these terms. Use the site lawfully, and don’t attempt to disrupt it, scrape it
            at scale, or access accounts that aren’t yours.
          </p>
        </section>

        <section aria-labelledby="not-medical-advice">
          <h2 id="not-medical-advice">Not medical advice</h2>
          <p>
            Product descriptions are for information, not diagnosis or treatment. Choosing
            a supply is no substitute for professional judgment. Follow the manufacturer’s
            instructions and your training. For a medical emergency, contact local
            emergency services.
          </p>
        </section>

        <section aria-labelledby="pricing">
          <h2 id="pricing">Pricing and availability</h2>
          <p>
            Prices are in US dollars and may change without notice. If an item is mispriced
            or unavailable after an order, we cancel the affected line and contact you
            before charging anything.
          </p>
        </section>

        <section aria-labelledby="orders">
          <h2 id="orders">Orders</h2>
          <p>
            An order is confirmed by email. We may refuse or cancel orders that appear
            fraudulent, that can’t be shipped to your address, or that require professional
            credentials you haven’t provided. Shipping and returns are governed by the{' '}
            <Link to="/shipping-returns">shipping & returns</Link> policy.
          </p>
        </section>

        <section aria-labelledby="content">
          <h2 id="content">Content and trademarks</h2>
          <p>
            The name, layout, copy, and imagery of this catalog belong to {site.name} or
            their respective owners. You may link to pages and quote short excerpts with
            credit; don’t reproduce the catalog wholesale.
          </p>
        </section>

        <section aria-labelledby="liability">
          <h2 id="liability">Liability</h2>
          <p>
            The site is provided “as is.” To the extent permitted by law, {site.name} is
            not liable for indirect or consequential damages arising from use of the site.
            Nothing here limits rights you have under consumer-protection law.
          </p>
        </section>

        <section aria-labelledby="law">
          <h2 id="law">Governing law</h2>
          <p>
            These terms are governed by the laws of the Commonwealth of Massachusetts,
            without regard to conflict-of-law rules. Disputes will be handled in the state
            or federal courts located in Boston, Massachusetts.
          </p>
        </section>

        <p className="prose__meta mono">
          Questions: <a href={`mailto:${site.email}`}>{site.email}</a> · See also{' '}
          <Link to="/privacy">privacy policy</Link>
        </p>
      </div>
    </>
  );
}

export default TermsPage;
