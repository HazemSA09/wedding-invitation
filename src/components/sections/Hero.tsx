import { useEffect, useRef } from 'react';
import { assets, invitation } from '../../config/invitation';
import { DecorImage } from '../ui/DecorImage';

interface HeroProps {
  /** The cover has been opened, so the hero text may fade up. */
  revealed: boolean;
}

/**
 * Opening screen: the lace video drifts behind the couple's names, the villa
 * illustration and the venue.
 */
export function Hero({ revealed }: HeroProps) {
  const video = useRef<HTMLVideoElement>(null);
  const { couple, date, venue, hero } = invitation;

  // The lace backdrop only starts once the invitation has been opened, so the
  // cover animation keeps the decoding budget to itself.
  useEffect(() => {
    if (!revealed) return;
    const el = video.current;
    if (!el) return;
    el.play().catch(() => {
      /* Autoplay refused — the first poster frame still shows. */
    });
  }, [revealed]);

  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-background">
      <div className="absolute inset-0 bg-background" />

      <div className="absolute inset-0">
        <video
          ref={video}
          src={assets.heroVideo}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>

      <div
        className={`relative z-20 flex flex-1 flex-col items-center justify-center px-6 text-center transition-opacity duration-[2000ms] ease-out ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-display text-[19px] leading-snug text-foreground md:text-[22px]">
          <span className="block">{hero.introLine1}</span>
          <span className="block">{hero.introLine2}</span>
        </p>

        {/* اسم كل عروس يتبعه اسم والده، كما تُكتب الدعوات العربية. */}
        <div className="mt-8 flex flex-col items-center md:mt-10">
          <h1 className="font-ballet text-[44px] leading-[1.35] text-foreground md:text-[56px]">
            {couple.first}
          </h1>
          <p className="font-display text-[14px] leading-snug text-foreground/70 md:text-base">
            {couple.firstFather}
          </p>
          <p className="my-3 font-display text-lg leading-[1.4] text-foreground md:my-4 md:text-xl">
            {couple.ampersand}
          </p>
          <h1 className="font-ballet text-[44px] leading-[1.35] text-foreground md:text-[56px]">
            {couple.second}
          </h1>
          <p className="font-display text-[14px] leading-snug text-foreground/70 md:text-base">
            {couple.secondFather}
          </p>
        </div>

        <p className="mt-6 font-display text-lg leading-snug text-foreground md:mt-8 md:text-xl">
          {date.dots}
        </p>
        <p className="font-display text-[15px] leading-snug text-foreground/75 md:text-[17px]">
          {date.time}
        </p>

        <DecorImage
          src={assets.villaIllustration}
          alt=""
          className="pointer-events-none mt-5 h-auto w-[210px] select-none md:mt-6 md:w-[290px]"
        />

        <div className="mt-5 flex flex-col items-center md:mt-6">
          <p className="font-display text-xl leading-snug text-foreground md:text-2xl">
            {venue.name}
          </p>
          <p className="mt-1 font-display text-[13px] text-foreground md:text-[15px]">
            {venue.city}
          </p>
        </div>
      </div>
    </section>
  );
}
