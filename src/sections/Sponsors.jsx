import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { sponsors } from "../data/site";

const logoSize =
  "max-h-[72px] max-w-[190px] max-lg:max-h-[62px] max-lg:max-w-[164px] max-sm:max-h-[52px] max-sm:max-w-[136px]";

export default function Sponsors() {
  return (
    <RevealSection id="sponsors" className={`${sectionPadding} bg-white`}>
      <div className="site-container text-center">
        <SectionHeading
          centered
          title="Partner Organizations"
          lead="A professional platform for organizations shaping the energy sector and the students preparing to lead it."
        />

        <Reveal as="h3" className="type-label mb-[1.4rem] text-navy-950/60">
          Current &amp; Past Sponsors
        </Reveal>
        <div
          className="mx-auto flex w-[min(1080px,100%)] flex-wrap items-center justify-center gap-x-10 gap-y-6 max-sm:gap-x-[0.9rem] max-sm:gap-y-3"
          aria-label="Current and past sponsor logos"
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
                <img src={sponsor.logo} alt={`${sponsor.name} logo`} loading="lazy" className={`h-auto w-auto object-contain ${logoSize}`} />
              ) : (
                <span className="text-[1.35rem] font-bold tracking-[-0.01em] text-navy-950">{sponsor.name}</span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
