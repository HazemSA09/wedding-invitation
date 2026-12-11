import type { ReactNode } from 'react';

type Tone = 'dark' | 'light';

interface OutlineButtonProps {
  href: string;
  children: ReactNode;
  /** `dark` draws burgundy on ivory, `light` draws ivory on burgundy. */
  tone?: Tone;
  className?: string;
}

const TONE: Record<Tone, { border: string; text: string }> = {
  dark: {
    border: 'border-foreground/40 hover:border-foreground/70',
    text: 'text-foreground',
  },
  light: {
    border: 'border-background/40 hover:border-background/70',
    text: 'text-background',
  },
};

/**
 * The pill-shaped outline link used by Get Directions, View Pick-Up Point and
 * Book Your Stay.
 */
export function OutlineButton({ href, children, tone = 'dark', className = '' }: OutlineButtonProps) {
  const { border, text } = TONE[tone];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-full border px-14 py-4 transition-colors ${border} ${className}`}
    >
      <span className={`block font-body text-sm ${text}`}>
        {children}
      </span>
    </a>
  );
}
