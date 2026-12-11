/** Friendly empty state for filtered grids and the wishlist. */
export function EmptyState({ eyebrow = 'Nothing here yet', title, children, action }) {
  return (
    <div className="empty-state">
      <p className="mono-label">{eyebrow}</p>
      <h2 className="empty-state__title">{title}</h2>
      {children && <p className="empty-state__body">{children}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}

export default EmptyState;
