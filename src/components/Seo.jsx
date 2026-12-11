import { usePageMeta } from '../hooks/usePageMeta';

/**
 * Declarative wrapper around usePageMeta so pages can set their metadata
 * inline. Renders nothing.
 */
export function Seo(props) {
  usePageMeta(props);
  return null;
}

export default Seo;
