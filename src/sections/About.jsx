import { Reveal, RevealSection } from "../components/Reveal";
import { conference } from "../data/site";

// Two-column grid shared with the FAQ: heading on the left, content on the right.
export const splitGrid =
  "grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-start gap-x-16 gap-y-7 max-xl:gap-x-12 max-lg:grid-cols-1";

export default function About() {
  return (
    // Same navy as the hero above, so a hairline (not a colour change) marks the new section.
    <RevealSection id="about" className="section-dark relative pb-[6.1rem] max-md:pb-[4.4rem]">
      <div className={`site-container border-t border-white/14 pt-18 max-md:pt-14 ${splitGrid}`}>
        <Reveal as="h2">Where energy, policy, and innovation converge</Reveal>

        <div>
          <Reveal as="p" delay={80} className="type-body-lg max-w-[62ch] text-on-dark-body">
            {conference.about}
          </Reveal>

          <div
            className="mt-9 grid grid-cols-3 gap-x-6 gap-y-5 border-t border-white/14 pt-6 max-sm:grid-cols-1"
            aria-label="Conference highlights"
          >
            {conference.highlights.map((item, index) => (
              <Reveal as="article" key={item.value} delay={160 + index * 70} className="grid content-start gap-1">
                <strong className="text-[1.0625rem] leading-[1.3] font-semibold tracking-[-0.01em] text-white">{item.value}</strong>
                <span className="type-small text-on-dark-muted">{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
