/**
 * Responsive product image: two widths of WebP with intrinsic dimensions so
 * the layout never shifts while images load. Paths come from the data as
 * root-absolute ("/images/..."), so the Vite base is prefixed here to keep
 * them working when the site is hosted under a subpath (GitHub Pages).
 */
export function ProductImage({
  product,
  alt = '',
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  eager = false,
  className = '',
}) {
  const base = import.meta.env.BASE_URL;
  const path = `${base}${String(product.image).replace(/^\//, '')}`;

  return (
    <img
      src={`${path}-960.webp`}
      srcSet={`${path}-480.webp 480w, ${path}-960.webp 960w`}
      sizes={sizes}
      alt={alt}
      width={960}
      height={720}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      className={className}
    />
  );
}

export default ProductImage;
