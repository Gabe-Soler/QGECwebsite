import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { organizingCommittee } from "../data/site";

// Size presets for the two tiers of team cards.
const sizes = {
  cochair: {
    card: "w-[min(100%,240px)] px-[0.9rem] pt-4 pb-[1.05rem] max-md:w-full max-md:px-[0.4rem] max-md:pt-[0.78rem] max-md:pb-[0.82rem] max-sm:px-[0.22rem] max-sm:pt-[0.62rem] max-sm:pb-[0.68rem]",
    photo: "mb-[0.82rem] w-[158px] max-md:w-[108px] max-sm:mb-2 max-sm:w-[82px]",
    name: "text-[1.18rem] max-md:text-[0.96rem] max-sm:text-[0.82rem] max-sm:leading-[1.08]",
    role: "max-md:text-[0.78rem] max-sm:text-[0.68rem] max-sm:leading-[1.1]"
  },
  director: {
    card: "w-full grow-0 shrink basis-[calc((100%-4*var(--gap))/5)] px-[0.62rem] pt-[0.88rem] pb-[0.82rem] max-lg:px-[0.38rem] max-lg:pt-3 max-lg:pb-[0.72rem] max-md:px-[0.14rem] max-md:pt-2 max-md:pb-[0.52rem] max-sm:border-navy-950/6 max-sm:px-[0.05rem] max-sm:pt-[0.34rem] max-sm:pb-[0.36rem]",
    photo: "mb-[0.62rem] w-[104px] max-lg:w-[88px] max-md:w-[58px] max-sm:mb-[0.35rem] max-sm:w-[42px]",
    name: "text-[0.96rem] max-lg:text-[0.82rem] max-md:text-[0.58rem] max-md:leading-[1.08] max-sm:text-[0.46rem] max-sm:leading-[1.06]",
    role: "max-lg:text-[0.72rem] max-md:text-[0.5rem] max-md:leading-[1.08] max-sm:text-[0.4rem] max-sm:leading-[1.05]"
  }
};

function TeamCard({ member, size, delay }) {
  const s = sizes[size];
  return (
    <Reveal
      as="article"
      delay={delay}
      className={`group flex min-w-0 flex-col items-center border border-navy-950/8 bg-white/64 text-center hover:border-navy-950/16 focus-within:border-navy-950/16 ${s.card}`}
    >
      <img
        src={member.image}
        alt={`${member.name} photo`}
        decoding="async"
        loading="lazy"
        className={`aspect-square bg-surface-strong object-cover transition duration-280 ease-snappy group-hover:scale-[1.025] ${s.photo}`}
      />
      <h3 className={`max-w-full leading-[1.15] wrap-anywhere text-navy-950 ${s.name}`}>{member.name}</h3>
      <p className={`mt-1 text-[0.86rem] leading-[1.3] text-navy-950/68 ${s.role}`}>{member.role}</p>
    </Reveal>
  );
}

function TierTitle({ children }) {
  return (
    <Reveal
      as="h3"
      className="type-label mb-[1.3rem] text-navy-950/60"
    >
      {children}
    </Reveal>
  );
}

/** A titled grid of small cards. Cards keep their five-across width, so any count stays centred. */
function CardGrid({ title, members }) {
  return (
    <div className="relative mt-12 grid justify-items-center">
      <TierTitle>{title}</TierTitle>
      <div className="flex w-[min(1120px,100%)] flex-wrap justify-center gap-(--gap) [--gap:1rem] max-lg:[--gap:0.65rem] max-md:w-full max-md:[--gap:0.34rem] max-sm:[--gap:0.18rem]">
        {members.map((member, index) => (
          <TeamCard key={member.name} member={member} size="director" delay={(index % 5) * 30} />
        ))}
      </div>
    </div>
  );
}

export default function Team() {
  const { coChairs, directors, coordinators } = organizingCommittee;

  return (
    <RevealSection
      id="team"
      className={`${sectionPadding} bg-linear-to-b from-[#fbfcff] to-surface-strong`}
    >
      <div className="site-container text-center">
        <SectionHeading centered tight title="The Team Behind QGEC" />

        <div className="relative grid justify-items-center">
          <TierTitle>Co-Chairs</TierTitle>
          <div className="flex w-[min(720px,100%)] justify-center gap-[1.4rem] max-md:grid max-md:w-[min(520px,100%)] max-md:grid-cols-2 max-md:gap-[0.7rem] max-sm:w-full max-sm:gap-[0.46rem]">
            {coChairs.slice(0, 2).map((member, index) => (
              <TeamCard key={member.name} member={member} size="cochair" delay={index * 40} />
            ))}
          </div>
        </div>

        <CardGrid title="Directors" members={directors} />
        <CardGrid title="Coordinators" members={coordinators} />
      </div>
    </RevealSection>
  );
}
