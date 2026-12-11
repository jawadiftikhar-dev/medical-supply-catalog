import { Link } from 'react-router-dom';
import { Accordion } from '../components/Accordion';
import { PageHead } from '../components/PageHead';
import { Seo } from '../components/Seo';
import { allFaqs, faqGroups } from '../data/faqs';
import { site } from '../data/site';
import { faqPageLd } from '../lib/structuredData';

export function FaqPage() {
  const lede = 'Short, honest answers about ordering, shipping, returns, and product safety.';

  return (
    <>
      <Seo title="FAQ" description={lede} path="/faq" jsonLd={faqPageLd(allFaqs)} />
      <PageHead index="§ 05 · Questions" title="Before you order" lede={lede} />

      <div className="shell faq">
        {faqGroups.map((group, index) => (
          <section key={group.id} className="faq__group" aria-labelledby={`faq-${group.id}`}>
            <div className="faq__group-head">
              <p className="mono-label">{String(index + 1).padStart(2, '0')}</p>
              <h2 id={`faq-${group.id}`}>{group.title}</h2>
            </div>
            <Accordion items={group.items} name={`faq-${group.id}`} />
          </section>
        ))}

        <div className="faq__contact">
          <p className="mono-label">Still stuck?</p>
          <p>
            The supply desk answers Monday through Saturday.{' '}
            <Link to="/contact">Send a message</Link> or call{' '}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      </div>
    </>
  );
}

export default FaqPage;
