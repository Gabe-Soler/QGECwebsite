import { Reveal, RevealSection } from "../components/Reveal";
import { sectionPadding } from "../components/SectionHeading";
import { conference } from "../data/site";

export default function About() {
  return (
    <RevealSection id="about" className={`${sectionPadding} section-dark`}>
      <div className="site-container relative">
        <div className="max-w-[52rem]">
          <Reveal as="h2" className="mb-[1.1rem]">
            Where Energy, Policy, and Innovation Converge
          </Reveal>
          <Reveal as="p" className="max-w-[62ch] text-white/86">
            {conference.about}
          </Reveal>

          <div
            className="mt-8 grid grid-cols-3 gap-4 border-t border-white/18 pt-[1.4rem] max-md:grid-cols-1"
            aria-label="Conference highlights"
          >
            {conference.highlights.map((item) => (
              <Reveal as="article" key={item.value} className="grid gap-1">
                <strong className="text-base text-white">{item.value}</strong>
                <span className="text-[0.88rem] leading-[1.35] text-white/70">{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
