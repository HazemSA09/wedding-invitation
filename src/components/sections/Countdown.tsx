import { assets, invitation } from '../../config/invitation';
import { DecorImage } from '../ui/DecorImage';
import { pad, useCountdown } from '../../hooks/useCountdown';

interface UnitProps {
  value: number;
  label: string;
}

function Unit({ value, label }: UnitProps) {
  return (
    <div className="flex min-w-0 flex-col items-center">
      <span className="font-display text-3xl leading-none tabular-nums text-[#f5f0e8] md:text-6xl">
        {pad(value)}
      </span>
      <span className="mt-2 font-body text-[11px] leading-[1.4] text-[#f5f0e8] md:mt-3 md:text-sm">
        {label}
      </span>
    </div>
  );
}

/**
 * Live countdown on burgundy tulle, framed by the ribbon bows artwork and
 * capped top and bottom with a lace border.
 */
export function Countdown() {
  const { countdown, date } = invitation;
  const left = useCountdown(date.iso);

  return (
    <div className="rv" data-section="countdown">
      <section
        id="countdown"
        className="relative z-30 -mt-14 bg-[#6f2a3b] px-1 py-24 md:py-32"
        style={{
          backgroundImage: `url("${assets.tulleTexture}")`,
          backgroundSize: '640px auto',
          backgroundRepeat: 'repeat',
        }}
      >
        <div className="relative mx-auto aspect-[1627/1513] w-[78%] max-w-[440px] text-center">
          <DecorImage
            loading="lazy"
            src={assets.countdownBows}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full -translate-x-[5px] select-none object-contain"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-[14%] md:gap-4">
            <h2 className="rv font-display text-[28px] leading-[1.25] text-[#f5f0e8] md:text-5xl">
              {countdown.heading}
            </h2>

            <div className="rv grid w-full grid-cols-4 items-center">
              <Unit value={left.days} label={countdown.labels.days} />
              <Unit value={left.hours} label={countdown.labels.hours} />
              <Unit value={left.minutes} label={countdown.labels.minutes} />
              <Unit value={left.seconds} label={countdown.labels.seconds} />
            </div>
          </div>
        </div>

        <DecorImage
          loading="lazy"
          src={assets.laceBorder}
          alt=""
          className="pointer-events-none absolute left-0 top-0 z-40 w-full -translate-y-1/2 rotate-180 select-none"
        />
        <DecorImage
          loading="lazy"
          src={assets.laceBorder}
          alt=""
          className="pointer-events-none absolute bottom-0 left-0 z-40 w-full translate-y-1/2 select-none"
        />
      </section>
    </div>
  );
}
