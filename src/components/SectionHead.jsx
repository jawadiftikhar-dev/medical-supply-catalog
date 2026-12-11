import { Link } from 'react-router-dom';
import { Icon } from './Icon';

/** Numbered section header with an optional trailing link. */
export function SectionHead({ index, title, lede, link }) {
  return (
    <header className="section-head">
      <div className="section-head__top">
        <p className="mono-label">{index}</p>
        {link && (
          <Link className="text-link" to={link.to}>
            {link.label}
            <Icon name="arrow-right" size={16} />
          </Link>
        )}
      </div>
      <h2 className="section-head__title">{title}</h2>
      {lede && <p className="section-head__lede">{lede}</p>}
    </header>
  );
}

export default SectionHead;
