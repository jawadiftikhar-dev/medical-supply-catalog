import { Link } from 'react-router-dom';

/** Brand wordmark. `onNavigate` lets the mobile drawer close itself. */
export function Logo({ onNavigate }) {
  return (
    <Link to="/" className="logo" onClick={onNavigate}>
      <svg className="logo__mark" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0c0d10" />
        <rect x="15" y="17" width="26" height="4" rx="1" fill="#ffffff" />
        <circle cx="49" cy="19" r="3.2" fill="#d9d3f0" />
        <rect x="15" y="30" width="34" height="4" rx="1" fill="#ffffff" />
        <rect x="15" y="43" width="21" height="4" rx="1" fill="#ffffff" />
      </svg>
      <span className="logo__text">
        <span className="logo__word">Medical Supply Catalog</span>
      </span>
    </Link>
  );
}

export default Logo;
