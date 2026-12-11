import { assets, invitation } from '../../config/invitation';
import { SwansArt } from '../art/SwansArt';
import { AnimatedArt } from '../ui/AnimatedArt';

/** The invitation message, under a pair of swans. */
export function Welcome() {
  const { welcome } = invitation;

  return (
    <div className="rv" data-section="welcome">
      <section className="px-6 pb-44 pt-20 md:pb-56 md:pt-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="rv">
            <div className="mx-auto mb-6 w-40 md:w-52">
              <AnimatedArt
                still={assets.swans}
                aspectRatio="477.595/249.668"
                className="pointer-events-none h-auto w-full select-none text-foreground"
              >
                <SwansArt className="lc-anim" aria-hidden="true" fill="currentColor" />
              </AnimatedArt>
            </div>

            <p className="font-display text-2xl leading-[1.4] text-foreground md:text-3xl">
              <span className="block">{welcome.headingLine1}</span>
              <span className="block">{welcome.headingLine2}</span>
            </p>

            <p className="mt-6 font-helvetica text-[15px] font-light leading-relaxed text-foreground/80 md:text-[17px]">
              {welcome.message}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
