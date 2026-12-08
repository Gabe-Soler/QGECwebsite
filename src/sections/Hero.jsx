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
 * Three sizes:
 *  - phones: the photo starts under the header strip, so the logo sits on navy
 *    instead of on people's faces;
 *  - tablets: full photo behind the header;
 *  - 1025px and up: the top 6% (bare wall) is cropped and the photo stops growing
 *    at 1440px wide, which keeps the text and button from sinking down the page.
 */
export default function Hero() {
  const [first, second, ...rest] = conference.titleLines;

  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy-950 text-white max-sm:pt-(--header-height)">
      <div className="relative mx-auto w-[min(100%,1440px)]">
        <img
          src={conference.heroImage}
          alt=""
          width="2400"
          height="1265"
          fetchPriority="high"
          className="hero-photo-mask block aspect-[2400/1189] h-auto w-full object-cover object-bottom max-lg:aspect-[2400/1265]"
        />
        <div aria-hidden="true" className="hero-overlay absolute inset-0 max-sm:hidden" />
      </div>

      <div className="site-container relative -mt-[calc(min(100%,1440px)*0.2108)]">
        {/* Two lines on desktop ("Queen's Global Energy" / "Conference 2027"), three below that. */}
        <h1 className="mb-0 max-w-[60rem] text-shadow-[0_2px_30px_rgb(17_29_74/0.7),0_1px_4px_rgb(17_29_74/0.45)] text-[4.55rem] leading-[0.98] font-bold tracking-[-0.02em] max-xl:text-[4.05rem] max-lg:text-[3.45rem] max-md:text-[3.12rem] max-sm:text-[2.72rem] max-xs:text-[2.46rem]">
          <span className="whitespace-nowrap max-lg:block">{first}</span>{" "}
          <span className="whitespace-nowrap max-lg:block">{second}</span>
          {rest.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </h1>
      </div>

      <div className="site-container relative pt-[1.4rem] pb-16 max-md:pb-14 max-sm:pt-[1.2rem]">
        <p className="type-label mb-3 text-white/70">{conference.date}</p>
        <p className="max-w-[38rem] text-[1.55rem] leading-[1.3] font-normal text-white max-lg:text-[1.35rem] max-sm:text-[1.18rem] max-xs:text-[1.1rem]">
          {conference.tagline}
        </p>
        <p className="mt-[0.6rem] max-w-[40rem] text-[1.05rem] leading-[1.6] text-white/72 max-sm:mt-3 max-sm:text-base max-sm:leading-[1.55]">
          {conference.description}
        </p>
        <Button href={ctaLinks.ticketsUrl} variant="light" size="lg" className="mt-6 max-sm:w-full">
          Get Tickets
        </Button>
      </div>
    </section>
  );
}
