import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { organizingCommittee } from "../data/site";

// Text sizes for the two tiers of team cards. The photo always fills the card's width.
const sizes = {
  cochair: {
    name: "mt-4 text-[1.3rem] max-md:text-[1.12rem] max-sm:mt-3 max-sm:text-[1.02rem]",
    role: "text-[0.95rem] max-sm:text-[0.9rem]"
  },
  member: {
    name: "mt-[0.85rem] text-[1.02rem] max-lg:text-[0.96rem] max-sm:mt-[0.65rem] max-sm:text-[0.92rem]",
    role: "text-[0.9rem] max-sm:text-[0.875rem]"
  }
};

function TeamCard({ member, size, delay, className = "" }) {
  const s = sizes[size];
  return (
    <Reveal as="article" delay={delay} className={`group min-w-0 text-center ${className}`}>
      <div className="overflow-hidden bg-surface-strong">
        <img
          src={member.image}
          alt={`${member.name} photo`}
          decoding="async"
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.04]"
        />
      </div>
      <h3 className={`leading-[1.18] text-navy-950 ${s.name}`}>{member.name}</h3>
      <p className={`mt-1 leading-[1.3] text-navy-950/68 ${s.role}`}>{member.role}</p>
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
 * readable on phones. Cards keep that width, so a short last row stays centred.
 */
function CardGrid({ title, members }) {
  return (
    <div className="mt-16 max-md:mt-12">
      <TierTitle className="w-[min(1120px,100%)]">{title}</TierTitle>
      <div className="mx-auto flex w-[min(1120px,100%)] flex-wrap justify-center gap-x-(--gap) gap-y-9 [--cols:5] [--gap:1.5rem] max-lg:[--gap:1.1rem] max-md:gap-y-7 max-md:[--cols:3] max-sm:[--gap:0.75rem]">
        {members.map((member, index) => (
          <TeamCard
            key={member.name}
            member={member}
            size="member"
            delay={(index % 5) * 30}
            className="basis-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols))]"
          />
        ))}
      </div>
    </div>
  );
}

export default function Team() {
  const { coChairs, directors, coordinators } = organizingCommittee;

  return (
    <RevealSection id="team" className={`${sectionPadding} bg-linear-to-b from-[#fbfcff] to-surface-strong`}>
      <div className="site-container text-center">
        <SectionHeading centered title="The Team Behind QGEC" />

        <TierTitle className="w-[min(36rem,100%)]">Co-Chairs</TierTitle>
        <div className="mx-auto grid w-[min(36rem,100%)] grid-cols-2 gap-6 max-sm:gap-3">
          {coChairs.slice(0, 2).map((member, index) => (
            <TeamCard key={member.name} member={member} size="cochair" delay={index * 40} />
          ))}
        </div>

        <CardGrid title="Directors" members={directors} />
        <CardGrid title="Coordinators" members={coordinators} />
      </div>
    </RevealSection>
  );
}
