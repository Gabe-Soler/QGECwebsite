import { Reveal, RevealSection } from "../components/Reveal";
import { conference } from "../data/site";

// Two-column grid shared with the FAQ: heading on the left, content on the right.
export const splitGrid =
  "grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-start gap-x-16 gap-y-7 max-xl:gap-x-12 max-lg:grid-cols-1";

export default function About() {
  return (
    // One step lighter than the hero navy, so the change of shade marks the new section.
    <RevealSection id="about" className="relative bg-navy-900 pt-[6.1rem] pb-[6.1rem] text-white max-md:pt-[4.4rem] max-md:pb-[4.4rem]">
      <div className={`site-container ${splitGrid}`}>
        <Reveal as="h2">Where energy, policy, and innovation converge</Reveal>

        <div>
          <Reveal as="p" delay={80} className="type-body-lg max-w-[62ch] text-on-dark-body">
            {conference.about}
          </Reveal>

          <div
            className="mt-10 grid grid-cols-3 gap-3 max-sm:grid-cols-1"
            aria-label="Conference highlights"
          >
            {conference.highlights.map((item, index) => (
              <Reveal as="article" key={item.value} delay={160 + index * 70} className="grid content-start gap-1 bg-white/6 px-5 py-4">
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
