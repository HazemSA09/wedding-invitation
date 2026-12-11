import { assets, invitation } from '../../config/invitation';
import { DecorImage } from '../ui/DecorImage';
import { directionsUrl, embedUrl } from '../../lib/maps';
import { OutlineButton } from '../ui/OutlineButton';

/** Venue name, directions copy, an embedded map and the lace oval view. */
export function Location() {
  const { location, venue } = invitation;

  return (
    <div className="rv" data-section="venue">
      <section className="px-6 pb-20 pt-32 md:pb-28 md:pt-44">
        <div className="rv mx-auto max-w-md text-center mix-blend-multiply">
          <h2 className="font-display text-5xl leading-[1.2] text-foreground md:text-7xl">
            {location.heading}
          </h2>

          <p className="mt-6 font-doulaise text-[38px] leading-[1.5] text-foreground md:text-[50px]">
            {venue.name}
          </p>

          <p className="mt-4 font-display text-base text-foreground/70 md:text-lg">
            {venue.city}
          </p>

          {location.paragraphs.map((text, i) => (
            <p
              key={text}
              className={`font-helvetica text-[14px] leading-relaxed text-foreground/80 md:text-[15px] ${
                i === 0 ? 'mt-8' : 'mt-4'
              }`}
            >
              {text}
            </p>
          ))}

          <div className="relative left-1/2 mt-8 w-[70%] max-w-none -translate-x-1/2 md:w-[60%]">
            <DecorImage
              loading="lazy"
              src={assets.venueOval}
              alt={`رسم لشرفة ${venue.name}`}
              className="pointer-events-none h-auto w-full select-none"
            />
          </div>

          <div className="lc-map mt-8">
            <iframe
              title={`خريطة ${venue.name}`}
              src={embedUrl(venue.mapQuery)}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <OutlineButton href={directionsUrl(venue.mapQuery)} className="mt-8">
            {location.buttonLabel}
          </OutlineButton>
        </div>
      </section>
    </div>
  );
}
