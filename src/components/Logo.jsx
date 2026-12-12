import { Link } from 'react-router-dom';

/**
 * Brand wordmark. `onNavigate` lets the mobile drawer close itself, and
 * `compact` stacks the name for the header so it stays short.
 */
export function Logo({ onNavigate, compact = false }) {
  return (
    <Link to="/" className={`logo${compact ? ' logo--compact' : ''}`} onClick={onNavigate}>
      <svg className="logo__mark" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#1c5c46" />
        <rect x="23" y="13" width="12" height="38" rx="2" fill="#faf8f2" />
        <rect x="10" y="26" width="38" height="12" rx="2" fill="#faf8f2" />
        <circle cx="49" cy="15" r="3.4" fill="#f0e1c8" />
      </svg>
      <span className="logo__text">
        <span className="logo__word">{compact ? 'Medical Supply' : 'Medical Supply Catalog'}</span>
        {compact && <span className="logo__sub">Catalog · Pakistan</span>}
      </span>
    </Link>
  );
}

export default Logo;
