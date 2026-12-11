import { Icon } from './Icon';

/**
 * Disclosure list built on native <details>/<summary>. When `name` is given,
 * only one item stays open at a time in supporting browsers.
 */
export function Accordion({ items, name, className = '' }) {
  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((item) => (
        <details key={item.question} className="accordion__item" name={name}>
          <summary className="accordion__summary">
            <span>{item.question}</span>
            <Icon name="plus" className="accordion__icon" size={18} />
          </summary>
          <div className="accordion__panel">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export default Accordion;
