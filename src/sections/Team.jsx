import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { organizingCommittee } from "../data/site";

// Every card is the same size; the photo fills the card's width. Text is
// left-aligned so names line up with the photo edge and the tier heading.
const nameText = "mt-[0.85rem] text-[1.02rem] max-lg:text-[0.96rem] max-sm:mt-[0.65rem] max-sm:text-[0.92rem]";
const roleText = "text-[0.9rem] max-sm:text-[0.875rem]";

function TeamCard({ member, delay, style, className = "" }) {
  return (
    <Reveal as="article" delay={delay} style={style} className={`group min-w-0 text-left ${className}`}>
      <div className="overflow-hidden bg-surface-strong">
        <img
          src={member.image}
          alt={`${member.name} photo`}
          decoding="async"
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.04]"
        />
      </div>
      <h3 className={`leading-[1.18] text-navy-950 ${nameText}`}>{member.name}</h3>
      <p className={`mt-1 leading-[1.3] text-navy-950/68 ${roleText}`}>{member.role}</p>
    </Reveal>
  );
}

// Left-aligned tier heading with a hairline under it, matched to its grid's width.
function TierTitle({ className = "", children }) {
  return (
    <Reveal
      as="h3"
      className={`mx-auto mb-7 border-b border-navy-950/14 pb-3 text-left text-[1.3rem] leading-[1.2] font-bold text-navy-950 max-md:text-[1.15rem] max-sm:mb-5 ${className}`}
    >
      {children}
    </Reveal>
  );
}

/**
 * A titled grid of cards: five across, or three across below 769px so names stay
 * readable on phones. Cards keep that width and rows start at the left edge, so
 * every tier lines up under its heading. `centered` centres a short tier (the
 * co-chairs) under its full-width heading instead.
 */
function CardGrid({ title, members, centered = false, className = "mt-16 max-md:mt-12" }) {
  return (
    <div className={className}>
      <TierTitle className="w-[min(1120px,100%)]">{title}</TierTitle>
      <div className={`mx-auto flex w-[min(1120px,100%)] flex-wrap ${centered ? "justify-center" : "justify-start"} gap-x-(--gap) gap-y-9 [--cols:5] [--gap:1.5rem] max-lg:[--gap:1.1rem] max-md:gap-y-7 max-md:[--cols:3] max-sm:[--gap:0.75rem]`}>
        {members.map((member, index) => (
          <TeamCard
            key={member.name}
            member={member}
            delay="calc(var(--col) * 70ms)"
            style={{ "--c-xl": index % 5, "--c-md": index % 3 }}
            className="stagger-cols basis-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols))]"
          />
        ))}
      </div>
    </div>
  );
}

// Each tier is listed alphabetically by last name, whatever order site.js uses.
const lastName = (member) => member.name.trim().split(/\s+/).at(-1);
const byLastName = (members) =>
  [...members].sort((a, b) => lastName(a).localeCompare(lastName(b)) || a.name.localeCompare(b.name));

export default function Team() {
  const { coChairs, directors, coordinators } = organizingCommittee;

  return (
    <RevealSection id="team" className={`${sectionPadding} bg-linear-to-b from-[#fbfcff] to-surface-strong`}>
      <div className="site-container text-center">
        <SectionHeading centered title="The Team Behind QGEC" />

        <CardGrid title="Co-Chairs" members={byLastName(coChairs.slice(0, 2))} centered className="" />

        <CardGrid title="Directors" members={byLastName(directors)} />
        <CardGrid title="Coordinators" members={byLastName(coordinators)} />
      </div>
    </RevealSection>
  );
}
