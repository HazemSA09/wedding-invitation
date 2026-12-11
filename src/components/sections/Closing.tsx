import { assets, invitation } from '../../config/invitation';
import { DecorImage } from '../ui/DecorImage';

/** Closing note under a swag of lace, signed off with the names and the date. */
export function Closing() {
  const { closing, couple, date } = invitation;

  return (
    <div className="rv">
      <footer className="relative px-6 pb-20 pt-32 text-center md:pt-44">
        <DecorImage
          loading="lazy"
          src={assets.laceCornerSwag}
          alt=""
          className="pointer-events-none absolute left-1/2 top-5 z-20 h-auto w-[110%] max-w-none -translate-x-1/2 -translate-y-[calc(18%+29px)] select-none md:w-[82%]"
        />

        <div className="rvf">
          <DecorImage
            src={assets.rings}
            alt=""
            className="pointer-events-none mx-auto mb-8 -mt-3 h-auto w-24 select-none text-foreground md:w-32"
          />

          <p className="mb-10 font-display text-xl leading-relaxed text-foreground/80 md:text-3xl">
            <span className="block">{closing.messageLine1}</span>
            <span className="block">{closing.messageLine2}</span>
          </p>

          <p className="mb-3 font-helvetica text-[14px] text-foreground/60">{closing.withLove}</p>

          <p className="mb-4 font-display text-5xl leading-tight text-foreground md:text-6xl">
            <span>{couple.first}</span>{' '}
            <span className="text-3xl italic text-foreground/50 md:text-4xl">
              {couple.ampersand}
            </span>{' '}
            <span>{couple.second}</span>
          </p>

          <p className="font-helvetica text-[14px] text-foreground/50">
            {date.long}
          </p>
        </div>
      </footer>
    </div>
  );
}
