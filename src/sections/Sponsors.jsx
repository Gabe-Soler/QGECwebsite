import Button from "../components/Button";
import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { ctaLinks, currentSponsors, pastSponsors } from "../data/site";

const calloutButton = "max-md:w-[min(100%,340px)]";

/** A titled, centred row of sponsor logos. `featured` makes the logos a bit larger. */
function LogoWall({ title, sponsors, featured = false }) {
  const size = featured
    ? "max-h-[72px] max-w-[190px] max-lg:max-h-[62px] max-lg:max-w-[164px] max-sm:max-h-[52px] max-sm:max-w-[136px]"
    : "max-h-[58px] max-w-[154px] max-lg:max-h-[52px] max-lg:max-w-[140px] max-sm:max-h-[46px] max-sm:max-w-[126px]";

  return (
    <div className={featured ? "mb-14 max-md:mb-10" : ""}>
      <Reveal as="h3" className="type-label mb-[1.4rem] text-navy-950/60">
        {title}
      </Reveal>
      <div
        className={`mx-auto flex w-[min(1080px,100%)] flex-wrap items-center justify-center max-sm:gap-x-[0.9rem] max-sm:gap-y-3 ${
          featured ? "gap-x-10 gap-y-6" : "gap-x-5 gap-y-4"
        }`}
        aria-label={`${title} logos`}
      >
        {sponsors.map((sponsor, index) => (
          <Reveal
            as="article"
            key={sponsor.name}
            delay={index * 18}
            aria-label={sponsor.name}
            className="flex min-h-[58px] min-w-28 shrink items-center justify-center px-[0.2rem] py-[0.18rem] max-sm:min-h-12 max-sm:min-w-24"
          >
            {sponsor.logo ? (
              <img src={sponsor.logo} alt={`${sponsor.name} logo`} loading="lazy" className={`h-auto w-auto object-contain ${size}`} />
            ) : (
              <span className="text-[1.35rem] font-bold tracking-[-0.01em] text-navy-950">{sponsor.name}</span>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function Sponsors() {
  return (
    <RevealSection id="sponsors" className={`${sectionPadding} bg-white`}>
      <div className="site-container text-center">
        <SectionHeading
          centered
          title="Partner Organizations"
          lead="A professional platform for organizations shaping the energy sector and the students preparing to lead it."
        />

        <LogoWall title="Current Sponsors" sponsors={currentSponsors} featured />
        <LogoWall title="Past Sponsors" sponsors={pastSponsors} />

        <Reveal
          as="aside"
          aria-label="Sponsorship call to action"
          className="mt-16 grid justify-items-start gap-[0.7rem] border-t border-line pt-12 text-left max-md:mt-12 max-md:pt-9"
        >
          <h3 className="max-w-[16ch] text-[2.2rem] max-md:max-w-[18ch] max-md:text-[1.72rem]">
            Sponsor the Next Generation of Energy Leaders
          </h3>
          <p className="max-w-[60ch] text-navy-950/72">
            Learn about partnership opportunities and visibility packages for Queen's Global Energy Conference.
          </p>
          <div className="mt-[0.35rem] flex flex-wrap gap-[0.8rem] max-md:items-stretch">
            <Button href={ctaLinks.prospectusUrl} variant="solid" className={calloutButton}>
              Request Sponsorship Package
            </Button>
            <Button href={ctaLinks.sponsorUrl} variant="outline" className={calloutButton}>
              Contact Sponsorship Team
            </Button>
          </div>
        </Reveal>
      </div>
    </RevealSection>
  );
}
