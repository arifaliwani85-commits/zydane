/**
 * Product photo with responsive WebP variants. Local photos in /public/products
 * come in 480/800/1100px WebP files next to the original JPEG; anything else
 * (e.g. supplier images from the WooCommerce back office) is shown as given.
 */
const LOCAL = /^(\/products\/.+\/\d+)\.jpg$/;

export function photoSources(src: string) {
  const m = LOCAL.exec(src);
  if (!m) return { src, srcSet: undefined as string | undefined };
  const base = m[1];
  return {
    src: `${base}-800.webp`,
    srcSet: `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1100.webp 1100w`,
  };
}

export function Photo({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const s = photoSources(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={s.src}
      srcSet={s.srcSet}
      sizes={sizes}
      alt={alt}
      width={1100}
      height={1100}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchPriority: "high" as const } : {})}
      className={className}
    />
  );
}
