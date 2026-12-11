import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';
import { primaryNav } from '../data/navigation';
import { site } from '../data/site';
import { useWishlist } from '../hooks/useWishlist';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const { count } = useWishlist();

  const wishlistLabel = `Wishlist, ${count} saved ${count === 1 ? 'item' : 'items'}`;

  return (
    <header className="site-header">
      <div className="header-bar">
        <div className="header-bar__inner">
          <div className="header-bar__lead">
            <Logo />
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
