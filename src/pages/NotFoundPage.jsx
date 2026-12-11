import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Seo } from '../components/Seo';

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <div className="shell not-found">
        <p className="mono-label">Error 404 · Off the index</p>
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="not-found__title">This page isn’t in the catalog.</h1>
        <p className="not-found__body">
          The link may be old, or the supply may have been refiled. The index is still open.
        </p>
        <div className="not-found__actions">
          <Link className="btn btn--primary" to="/catalog">
            Browse the catalog
            <Icon name="arrow-right" size={18} />
          </Link>
          <Link className="btn btn--ghost" to="/">
            Back to the home page
          </Link>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;
