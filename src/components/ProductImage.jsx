/**
 * Responsive product image: two widths of WebP with intrinsic dimensions so
 * the layout never shifts while images load.
 */
export function ProductImage({
  product,
  alt = '',
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  eager = false,
  className = '',
}) {
  return (
    <img
      src={`${product.image}-960.webp`}
      srcSet={`${product.image}-480.webp 480w, ${product.image}-960.webp 960w`}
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
