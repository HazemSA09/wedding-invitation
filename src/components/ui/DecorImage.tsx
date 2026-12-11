import type { ImgHTMLAttributes } from 'react';

/**
 * Intrinsic pixel size of every decorative asset.
 *
 * Some of these images carry layout — the countdown bows set the height of the
 * box the figures sit in, for instance — so the browser needs their ratio before
 * the bytes arrive. Without it the containers collapse to nothing, which both
 * shifts the page as images land and stops lazy loading from ever firing, since
 * the collapsed boxes never look like they are approaching the viewport.
 */
const SIZES: Record<string, [number, number]> = {
  'art-1.svg': [287, 150],
  'art-4.svg': [214, 150],
  'villa-illustration-thick.svg': [300, 144],
  'countdown-bows-ivory.webp': [1627, 1513],
  'lace-border-white.webp': [1584, 672],
  'lace-corner-swag.webp': [1600, 799],
  'transport-lace-oval.webp': [1010, 1496],
};

export function intrinsicSize(src: string): [number, number] | undefined {
  return SIZES[src.split('/').pop() ?? ''];
}

type DecorImageProps = ImgHTMLAttributes<HTMLImageElement> & { src: string };

/**
 * An `<img>` that knows its own intrinsic size. Decorative by default —
 * pass an `alt` to opt back in to the accessibility tree.
 */
export function DecorImage({ src, alt = '', className = '', ...rest }: DecorImageProps) {
  const size = intrinsicSize(src);

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      width={size?.[0]}
      height={size?.[1]}
      draggable={false}
      decoding="async"
      className={`select-none ${className}`}
      {...rest}
    />
  );
}
