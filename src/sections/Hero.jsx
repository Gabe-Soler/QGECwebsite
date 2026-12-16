import Button from "../components/Button";
import { conference, ctaLinks } from "../data/site";

/*
 * Layout: the team photo fades into navy at the bottom, and the title is pulled
 * up to start 60% down the full photo, just below the front row's chins, so it
 * never covers a face at any screen width. The date, tagline, description and
 * button follow on solid navy.
 *
 * Photo is 2400x1265, so its height is 52.71% of its width. The title's negative
 * top margin (a % of the photo's width) = 52.71% x (1 - 0.60) = 21.08%. It is
 * measured up from the photo's bottom edge, so cropping the top does not change it.
 * If you swap the photo, recalculate this from the new size and face position.
 * A soft navy text-shadow keeps the title readable where it crosses light clothing.
 *
 * Below the title, the copy is split by role (desktop):
 *  - left: tagline (the value statement) with the description under it;
 *  - right, behind a hairline: the date and venue on top and "Get tickets" at the bottom,
 *    so the facts and the action sit together and line up with the copy's edges.
 * Below 1025px the right column drops under the copy.
 *
 * On load: photo settles in, then title, copy, and date/button rise in sequence.
 *
 * Three sizes:
 *  - phones: the photo starts under the header strip, so the logo sits on navy
 *    instead of on people's faces;
 *  - tablets: full photo behind the header;
 *  - 1025px and up: the top 6% (bare wall) is cropped. The photo always spans the
 *    full width, with no faded side edges.
 */
const enter = "animate-rise motion-reduce:animate-none";

export default function Hero() {
  const [first, second, ...rest] = conference.titleLines;

  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy-950 text-white max-sm:pt-(--header-height)">
      <div className="relative w-full">
        <img
          src={conference.heroImage}
          alt=""
          width="2400"
          height="1265"
          fetchPriority="high"
          className="hero-photo-mask block aspect-[2400/1189] h-auto w-full animate-photo-in object-cover object-bottom motion-reduce:animate-none max-lg:aspect-[2400/1265]"
        />
        <div aria-hidden="true" className="hero-overlay absolute inset-0 max-sm:hidden" />
      </div>

      <div className="site-container relative -mt-[21.08%]">
        {/* Two lines on desktop ("Queen's Global Energy" / "Conference 2027"), three below that. */}
        <h1
          className={`${enter} [animation-delay:250ms] mb-0 max-w-[60rem] text-shadow-[0_2px_30px_rgb(17_29_74/0.7),0_1px_4px_rgb(17_29_74/0.45)] text-[4.55rem] leading-[0.98] font-bold tracking-[-0.02em] max-xl:text-[4.05rem] max-lg:text-[3.45rem] max-md:text-[3.12rem] max-sm:text-[2.72rem] max-xs:text-[2.46rem]`}
        >
          <span className="whitespace-nowrap max-lg:block">{first}</span>{" "}
          <span className="whitespace-nowrap max-lg:block">{second}</span>
          {rest.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </h1>
      </div>

      <div className="site-container relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-16 gap-y-9 pt-10 pb-20 max-xl:gap-x-12 max-lg:grid-cols-1 max-md:pt-8 max-md:pb-16">
        <div className={`${enter} [animation-delay:400ms] max-w-[40rem]`}>
          <p className="text-[1.6rem] leading-[1.25] font-medium tracking-[-0.01em] text-white max-lg:text-[1.38rem] max-sm:text-[1.2rem] max-xs:text-[1.12rem]">
            {conference.tagline}
          </p>
          <p className="mt-4 max-w-[36rem] text-[1.06rem] leading-[1.65] text-white/72 max-sm:mt-3 max-sm:text-base max-sm:leading-[1.55]">
            {conference.description}
          </p>
        </div>

        <div
          className={`${enter} [animation-delay:550ms] flex min-w-[15rem] flex-col justify-between gap-6 border-l border-white/16 pl-10 max-lg:min-w-0 max-lg:flex-row max-lg:flex-wrap max-lg:items-center max-lg:border-t max-lg:border-l-0 max-lg:pt-8 max-lg:pl-0 max-sm:flex-col max-sm:items-stretch`}
        >
          <div>
            <p className="text-[1.35rem] leading-[1.2] font-medium text-white max-sm:text-[1.2rem]">
              <time dateTime="2027-01-30">{conference.date}</time>
            </p>
            <p className="mt-1.5 text-[1.02rem] leading-[1.4] text-white/72 max-sm:text-[0.96rem]">
              {conference.venue}, {conference.venueDetail}
            </p>
          </div>
          <Button href={ctaLinks.ticketsUrl} variant="light" size="lg" className="self-start max-lg:self-auto max-sm:w-full">
            Get tickets
          </Button>
        </div>
      </div>
    </section>
  );
}
