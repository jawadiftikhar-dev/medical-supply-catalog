import { Link } from 'react-router-dom';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { site } from '../data/site';
import { formatPrice } from '../lib/format';

export function ShippingPage() {
  const lede = 'How supplies leave the warehouse, how fast they arrive, and how returns work.';

  return (
    <>
      <Seo title="Shipping & returns" description={lede} path="/shipping-returns" />
      <PageHead index="§ 09 · Policies" title="Shipping & returns" lede={lede} />

      <div className="shell prose">
        <section aria-labelledby="shipping-options">
          <h2 id="shipping-options">Shipping options</h2>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Shipping methods, speeds, and prices</caption>
              <thead>
                <tr>
                  <th scope="col">Method</th>
                  <th scope="col">Speed</th>
                  <th scope="col">Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Nationwide ground</th>
                  <td>2–5 business days</td>
                  <td>
                    Free over {formatPrice(site.freeShippingThreshold)}, otherwise{' '}
                    {formatPrice(500)}
                  </td>
                </tr>
                <tr>
                  <th scope="row">Expedited</th>
                  <td>1–2 business days</td>
                  <td>{formatPrice(1200)}</td>
                </tr>
                <tr>
                  <th scope="row">Same day (Lahore)</th>
                  <td>Order by 11am PKT</td>
                  <td>{formatPrice(1800)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Orders placed before 2pm PKT on a business day ship the same day. Weekends and
            holidays ship the next business day. Tracking is emailed the moment a label is
            created.
          </p>
        </section>

        <section aria-labelledby="returns">
          <h2 id="returns">Returns</h2>
          <ul>
            <li>Unopened, non-sterile items can be returned within 30 days of delivery.</li>
            <li>
              Sterile, single-use, and opened items cannot be returned once their seal is
              broken, for safety and hygiene reasons.
            </li>
            <li>
              Start a return through the <Link to="/contact">supply desk</Link> with your
              order number. Refunds are issued to the original payment method within 5–7
              business days of inspection.
            </li>
            <li>
              Return shipping is free for damaged or incorrect items, and{' '}
              {formatPrice(400)} otherwise.
            </li>
          </ul>
        </section>

        <section aria-labelledby="damaged">
          <h2 id="damaged">Damaged or wrong items</h2>
          <p>
            Contact us within 72 hours of delivery with your order number and a photo of
            the item. We replace or refund it, including shipping, and you don’t need to
            send it back.
          </p>
        </section>

        <section aria-labelledby="international">
          <h2 id="international">International orders</h2>
          <p>
            We ship across Pakistan. For delivery outside Pakistan, contact us about
            freight-forwarding options before ordering.
          </p>
        </section>

        <p className="prose__meta mono">
          Last reviewed December 2026 · Questions: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </>
  );
}

export default ShippingPage;
