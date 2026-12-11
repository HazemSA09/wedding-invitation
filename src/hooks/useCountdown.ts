import { useEffect, useState } from 'react';

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** True once the target moment has passed. */
  finished: boolean;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function timeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };

  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
    finished: false,
  };
}

/**
 * Counts down to `target` (anything `Date` accepts) and re-renders once a
 * second. The interval is cleared as soon as the date is reached.
 */
export function useCountdown(target: string | number | Date): TimeLeft {
  const targetMs = new Date(target).getTime();
  const [left, setLeft] = useState(() => timeLeft(targetMs));

  useEffect(() => {
    setLeft(timeLeft(targetMs));
    const id = window.setInterval(() => {
      const next = timeLeft(targetMs);
      setLeft(next);
      if (next.finished) window.clearInterval(id);
    }, SECOND);

    return () => window.clearInterval(id);
  }, [targetMs]);

  return left;
}

export const pad = (n: number) => String(n).padStart(2, '0');
