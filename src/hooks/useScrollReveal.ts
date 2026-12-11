import { useEffect } from 'react';

/**
 * Adds the `in` class to every `.rv` / `.rvf` element as it scrolls into view,
 * which is what drives the reference's fade-and-rise entrance.
 *
 * Elements already inside the viewport on mount are revealed immediately, so
 * the first screen is never blank.
 */
export function useScrollReveal(enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>('.rv, .rvf'));
    if (targets.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);
}
