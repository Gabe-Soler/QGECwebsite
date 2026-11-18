import Button from "../components/Button";
import { conference, ctaLinks } from "../data/site";

const heroButton =
  "max-md:min-h-[2.45rem] max-md:w-40 max-md:flex-none max-md:px-[0.72rem] max-md:py-[0.52rem] max-md:text-[0.78rem] " +
  "max-sm:min-h-[2.25rem] max-sm:w-[clamp(8.7rem,38%,9.8rem)] max-sm:px-[0.56rem] max-sm:py-[0.44rem] max-sm:text-[0.72rem] " +
  "max-sm:after:size-[0.34rem] max-sm:after:border-t-[1.5px] max-sm:after:border-r-[1.5px]";

/*
 * Layout: the full team photo (cropped so the group is centred) shown at its
 * natural shape, fading into navy at the bottom. The title is pulled up to start
 * 60% down the photo, just below the front row's chins, so it never covers a
 * face at any screen width. The date, tagline, description and button follow on
 * solid navy.
 *
 * Photo is 2400x1265, so its height is 52.71% of its width. The title's negative
 * top margin (a % of the width) = 52.71% x (1 - 0.60) = 21.08%.
 * If you swap the photo, recalculate this from the new size and face position.
 */
export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="relative">
        <img
          src={conference.heroImage}
          alt=""
          width="2400"
          height="1265"
          fetchPriority="high"
          className="hero-photo-mask block h-auto w-full"
        />
        <div aria-hidden="true" className="hero-overlay absolute inset-0" />
      </div>

      <div className="site-container relative -mt-[21.08%]">
        <h1 className="mb-0 grid max-w-[52rem] gap-[0.04rem] text-[4.55rem] leading-[0.98] font-bold tracking-[-0.02em] max-xl:text-[4.05rem] max-lg:text-[3.45rem] max-md:gap-[0.08rem] max-md:text-[3.12rem] max-sm:text-[2.72rem] max-xs:text-[2.46rem]">
          {conference.titleLines.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </h1>
      </div>

      <div className="site-container relative pt-[1.6rem] pb-[5.6rem] max-lg:pb-[4.6rem] max-md:pb-[4.4rem] max-sm:pt-[1.2rem] max-sm:pb-[4.2rem]">
        <p className="type-label mb-4 text-white/70 max-sm:mb-3">
          {conference.date}
        </p>
        <p className="max-w-[38rem] text-[1.55rem] leading-[1.3] font-normal text-white max-lg:text-[1.35rem] max-sm:text-[1.18rem] max-xs:text-[1.1rem]">
          {conference.tagline}
        </p>
        <p className="mt-3 max-w-[40rem] text-[1.05rem] leading-[1.6] text-white/72 max-sm:text-base max-sm:leading-[1.55]">
          {conference.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-[0.8rem] max-md:items-stretch max-md:justify-end max-sm:mt-[1.35rem] max-sm:flex-col max-sm:items-end max-sm:gap-2">
          <Button href={ctaLinks.sponsorInfoUrl} variant="lightOutline" className={heroButton}>
            Become a Sponsor
          </Button>
        </div>
      </div>
    </section>
  );
}
