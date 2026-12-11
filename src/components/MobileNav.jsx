import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';import { Icon } from './Icon';
import { Logo } from './Logo';
import { primaryNav } from '../data/navigation';
import { site } from '../data/site';
import { useWishlist } from '../hooks/useWishlist';

/**
 * Mobile navigation built on the native <dialog> element so focus trapping,
 * Escape handling, and focus restoration come from the platform.
 */
export function MobileNav({ open, onClose, triggerRef }) {
  const dialogRef = useRef(null);
  const { count } = useWishlist();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  // Return focus to the control that opened the drawer, including on Escape.
  const handleClose = () => {
    onClose();
    triggerRef?.current?.focus();
  };

  const handleClick = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      id="mobile-menu"
      className="drawer"
      aria-label="Site menu"
      onClose={handleClose}
      onClick={handleClick}
    >
      <div className="drawer__panel">
        <div className="drawer__head">
          <Logo onNavigate={onClose} />
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>

        <nav className="drawer__nav" aria-label="Mobile">
          <ol>
            {primaryNav.map((link, index) => (
              <li key={link.to}>
                <NavLink to={link.to} onClick={onClose}>
                  <span className="drawer__index">{String(index + 1).padStart(2, '0')}</span>
                  {link.label}
                  <Icon name="arrow-up-right" size={18} />
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/wishlist" onClick={onClose}>
                <span className="drawer__index">{String(primaryNav.length + 1).padStart(2, '0')}</span>
                Wishlist
                <span className="mono drawer__count">{count}</span>
              </NavLink>
            </li>
          </ol>
        </nav>

        <div className="drawer__foot">
          <p className="mono-label">Supply desk</p>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{site.hours}</p>
          <a
            href={site.repo}
            className="drawer__download"
            target="_blank"
            rel="noreferrer noopener"
          >
            <Icon name="download" size={15} />
            Download source
          </a>
        </div>
      </div>
    </dialog>
  );
}

export default MobileNav;
