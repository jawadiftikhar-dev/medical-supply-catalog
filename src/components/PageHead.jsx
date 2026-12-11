/**
 * Inner-page header: index label, page title, optional lede and actions.
 */
export function PageHead({ index, title, lede, actions, children }) {
  return (
    <header className="page-head">
      <div className="shell">
        <p className="mono-label page-head__index">{index}</p>
        <div className="page-head__row">
          <h1 className="page-head__title">{title}</h1>
          {actions && <div className="page-head__actions">{actions}</div>}
        </div>
        {lede && <p className="page-head__lede">{lede}</p>}
        {children}
      </div>
    </header>
  );
}

export default PageHead;
