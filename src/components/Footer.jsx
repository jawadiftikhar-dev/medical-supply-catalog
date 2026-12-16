import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { footerNav } from '../data/navigation';
import { site } from '../data/site';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer__cta">
          <div>
            <p className="mono-label footer__eyebrow">Ready when you are</p>
            <p className="footer__headline">Keep the shelf stocked.</p>
          </div>
          <div className="footer__cta-actions">
            <Link className="btn btn--primary" to="/catalog">
              Shop the catalog
              <Icon name="arrow-right" size={15} />
            </Link>
            <a
              className="btn btn--outline"
              href={site.repo}
              target="_blank"
              rel="noreferrer noopener"
            >
              Download from GitHub
              <Icon name="download" size={15} />
            </a>
          </div>
        </div>

        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__wordmark">
              Medical Supply <em>Catalog</em>
            </p>
            <p className="footer__tagline">
              Clinical supplies, cataloged with care. {site.description.split('. ')[1] ?? ''}
            </p>
            <p className="mono footer__edition">Catalog No. 01 · Revised December 2026</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {footerNav.map((group) => (
              <div key={group.title} className="footer__col">
                <h2 className="footer__heading">{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                  {group.title === 'Company' && (
                    <li>
                      <a href={site.repo} rel="noreferrer noopener" target="_blank">
                        Source code
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}

            <div className="footer__col footer__col--contact">
              <h2 className="footer__heading">Supply desk</h2>
              <address>
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </address>
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <p className="footer__hours">{site.hours}</p>
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} {site.name}. All rights reserved.
          </p>
          <p className="footer__credit">
            Built by{' '}
            <a href={site.author.url} target="_blank" rel="noreferrer noopener">
              {site.author.name}
            </a>
          </p>
          <p className="mono footer__legal">Free &amp; open source · Prices in PKR</p>
          <a href="#top" className="footer__back">
            Back to top ↑
          </a>
                <a className="footer__back" href="https://docs.jawadiftikhar.com/docs/medical-supply.html">Documentation</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
