import type { ReactNode } from 'react';

interface AnimatedArtProps {
  /** Flat artwork shown when the animation is suppressed. */
  still: string;
  /** Intrinsic ratio of the still, e.g. "622/588". */
  aspectRatio: string;
  /** The animated SVG rendered on top of the still. */
  children: ReactNode;
  className?: string;
}

/**
 * Pairs a still image with its animated SVG twin, mirroring the reference's
 * `.lc-swap` block: the still carries the layout box, the SVG is absolutely
 * positioned over it. Under `prefers-reduced-motion` the stylesheet flips the
 * two, so the artwork stays put.
 */
export function AnimatedArt({ still, aspectRatio, children, className = '' }: AnimatedArtProps) {
  return (
    <div className={`lc-swap ${className}`}>
      <img
        className="lc-still"
        src={still}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{ aspectRatio }}
      />
      {children}
    </div>
  );
}
