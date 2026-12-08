import { useEffect, useRef, useState } from "react";
import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { sponsors } from "../data/site";

// Muted single-colour look at rest so mismatched brand colours read as one set;
// the real colours return on hover.
const mono =
  "opacity-80 grayscale transition-[filter,opacity] duration-360 ease-snappy group-hover:opacity-100 group-hover:grayscale-0";

/*
 * Logos come in every shape, so giving them all the same height (or width) makes
 * wide wordmarks look huge and square marks look tiny. Instead each logo gets the
 * same *area*: width = base x sqrt(aspect ratio). `--logo-base` is the side of a
 * square logo; an optional `scale` on a sponsor nudges one that still looks off.
 */
function SponsorLogo({ sponsor }) {
  const ref = useRef(null);
  const [ratio, setRatio] = useState(null);

  const measure = () => {
    const img = ref.current;
    if (img?.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
  };
  // Covers images that finished loading before React attached onLoad.
  useEffect(measure, []);

  const factor = Math.sqrt(ratio ?? 3) * (sponsor.scale ?? 1);

  return (
    <img
      ref={ref}
      src={sponsor.logo}
      alt={`${sponsor.name} logo`}
      loading="lazy"
      onLoad={measure}
      style={{ width: `calc(var(--logo-base) * ${factor.toFixed(3)})` }}
      className={`h-auto max-h-full max-w-full object-contain ${mono} ${ratio ? "" : "invisible"}`}
    />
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

        <Reveal as="h3" className="type-label mb-7 text-navy-950/60">
          Current &amp; Past Sponsors
        </Reveal>
        {/* Fixed cells keep every row aligned: six across on desktop, three on tablets, two on phones. */}
        <div
          className="grid grid-cols-6 gap-x-6 gap-y-3 [--logo-base:4.1rem] max-lg:grid-cols-3 max-lg:gap-x-8 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-2 max-sm:[--logo-base:3.7rem]"
          aria-label="Current and past sponsor logos"
        >
          {sponsors.map((sponsor, index) => (
            <Reveal
              as="article"
              key={sponsor.name}
              delay={(index % 6) * 30}
              aria-label={sponsor.name}
              className="group flex h-24 items-center justify-center px-1 py-3 max-sm:h-19 max-sm:py-2"
            >
              {sponsor.logo ? (
                <SponsorLogo sponsor={sponsor} />
              ) : (
                <span className="text-[1.2rem] leading-[1.15] font-bold tracking-[-0.01em] text-neutral-700 opacity-80 transition-[color,opacity] duration-360 ease-snappy group-hover:text-navy-950 group-hover:opacity-100">
                  {sponsor.name}
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
