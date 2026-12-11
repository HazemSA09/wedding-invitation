import { useEffect, useRef, useState } from 'react';
import { invitation } from '../config/invitation';

interface CoverOverlayProps {
  /** Called once the opening animation has played and the cover is clear. */
  onOpen: () => void;
}

const FADE_MS = 2000;

/**
 * The sealed envelope the guest taps to open. On activation the still cover
 * cross-fades into the opening clip, which then fades the whole overlay away.
 */
export function CoverOverlay({ onOpen }: CoverOverlayProps) {
  const [playing, setPlaying] = useState(false);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  // Hold the page still until the invitation is opened.
  useEffect(() => {
    document.documentElement.classList.add('lock');
    return () => document.documentElement.classList.remove('lock');
  }, []);

  function open() {
    if (playing) return;
    setPlaying(true);

    const el = video.current;
    const begin = () => {
      document.documentElement.classList.remove('lock');
      onOpen();
      setFading(true);
      window.setTimeout(() => setGone(true), FADE_MS);
    };

    if (!el) {
      begin();
      return;
    }

    // Let the clip run, then clear the cover. If playback is refused, open
    // straight away rather than stranding the guest on the cover.
    el.play().then(
      () => window.setTimeout(begin, 1400),
      () => begin(),
    );
  }

  if (gone) return null;

  return (
    <div
      id="cover"
      role="button"
      tabIndex={0}
      aria-label={invitation.cover.label}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      }}
      className="fixed inset-0 z-50 cursor-pointer bg-black transition-opacity duration-[2000ms] ease-in-out"
      style={{ opacity: fading ? 0 : 1, pointerEvents: fading ? 'none' : 'auto' }}
    >
      <img
        src={invitation.cover.poster}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{ opacity: playing ? 0 : 1 }}
      />
      <video
        ref={video}
        src={invitation.cover.video}
        poster={invitation.cover.poster}
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{ opacity: playing ? 1 : 0 }}
      />
    </div>
  );
}
