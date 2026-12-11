import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { site } from '../data/site';

export function PrivacyPage() {
  const lede = 'What this storefront collects, why, and what you can do about it.';

  return (
    <>
      <Seo title="Privacy policy" description={lede} path="/privacy" />
      <PageHead index="§ 10 · Policies" title="Privacy policy" lede={lede} />

      <div className="shell prose">
        <p className="prose__meta mono">Effective December 2026</p>

        <section aria-labelledby="who-we-are">
          <h2 id="who-we-are">Who we are</h2>
          <p>
            {site.name} ({site.address.line1}, {site.address.city}, {site.address.region}{' '}
            {site.address.postalCode}) operates this catalog. Questions about this policy
            can go to <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </section>

        <section aria-labelledby="what-we-collect">
          <h2 id="what-we-collect">What we collect</h2>
          <ul>
            <li>
              <strong>Order details</strong> you give us: name, shipping and billing
              address, email, phone, and what you ordered.
            </li>
            <li>
              <strong>Messages</strong> sent through the contact form or supply desk email.
            </li>
            <li>
              <strong>Local preferences</strong>: your wishlist and saved filters are kept
              in your browser’s local storage. They never leave your device.
            </li>
          </ul>
        </section>

        <section aria-labelledby="use">
          <h2 id="use">How we use it</h2>
          <p>
            To process and ship orders, answer questions, handle returns, prevent fraud,
            and meet legal record-keeping requirements. We do not sell personal
            information, and we don’t run advertising trackers on this site.
          </p>
        </section>

        <section aria-labelledby="sharing">
          <h2 id="sharing">Who we share it with</h2>
          <p>
            Only the services needed to run the store: payment processing, shipping
            carriers, and our hosting provider. Each receives the minimum needed to do its
            job and is bound to protect it.
          </p>
        </section>

        <section aria-labelledby="storage">
          <h2 id="storage">Storage and choices</h2>
          <p>
            This site uses no advertising cookies. The wishlist uses local storage and can
            be cleared at any time from the wishlist page or your browser settings. For
            access, correction, or deletion of order information, contact the supply desk.
          </p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">Security</h2>
          <p>
            Orders and messages are transmitted over encrypted connections. No system is
            perfect; if you believe your information is at risk, tell us right away.
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">Changes</h2>
          <p>
            If this policy changes materially, the effective date above changes and a note
            appears on the home page. Continued use of the site after an update means you
            accept the revised policy.
          </p>
        </section>

        <p className="prose__meta mono">
          See also <Link to="/terms">terms of service</Link> ·{' '}
          <Link to="/shipping-returns">shipping & returns</Link>
        </p>
      </div>
    </>
  );
}

export default PrivacyPage;
