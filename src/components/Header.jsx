import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { primaryNav } from '../data/navigation';
import { site } from '../data/site';
import { useWishlist } from '../hooks/useWishlist';

/**
 * Two-tier index header: a dark utility rail with desk status and direct
 * links, over a light navigation bar. The rail is desktop-only; on smaller
 * screens the download link moves into the action cluster.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const { count } = useWishlist();

  const wishlistLabel = `Wishlist, ${count} saved ${count === 1 ? 'item' : 'items'}`;

  return (
    <header className="site-header">
      <div className="header-rail">
        <div className="header-rail__inner">
          <p className="header-rail__status">
            <span className="header-rail__dot" aria-hidden="true" />
            Supply desk · Mon–Sat
          </p>
          <div className="header-rail__links">
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="header-rail__link"
            >
              <Icon name="download" size={13} />
              Download source
            </a>
            <a href={site.phoneHref} className="header-rail__link">
              {site.phone}
            </a>
            <span className="header-rail__place">
              {site.address.city}, {site.address.country}
            </span>
          </div>
        </div>
      </div>

      <div className="header-bar">
        <div className="header-bar__inner">
          <div className="header-bar__lead">
            <Logo compact />
          </div>

          <nav className="primary-nav" aria-label="Primary">
            {primaryNav.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `primary-nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-bar__trail">
            <a
              href={site.repo}
              className="header-download"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Download this project from GitHub"
            >
              <Icon name="download" size={17} />
            </a>
            <Link to="/wishlist" className="wishlist-link" aria-label={wishlistLabel}>
              <Icon name={count > 0 ? 'heart-filled' : 'heart'} size={18} />
              <span className="wishlist-link__count" aria-hidden="true">
                {count}
              </span>
            </Link>
            <Link to="/catalog" className="header-cta">
              Shop supplies
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={18} />
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
      </div>

      <MobileNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        triggerRef={menuButtonRef}
      />
    </header>
  );
}

export default Header;
