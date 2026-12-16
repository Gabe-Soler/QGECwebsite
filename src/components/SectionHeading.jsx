import { Reveal } from "./Reveal";

export const sectionPadding = "relative py-[6.1rem] max-md:py-[4.4rem]";

export function Eyebrow({ dark = false, className = "", children }) {
  return (
    <p
      className={`type-label mb-[0.8rem] ${
        dark ? "text-on-dark-muted" : "text-ink-muted"
      } ${className}`}
    >
      {children}
    </p>
  );
}

export default function SectionHeading({ eyebrow, title, lead, centered = false, dark = false, tight = false }) {
  return (
    <Reveal className={`mb-9 max-w-[760px] max-md:mb-[1.8rem] ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className={tight ? "" : "mb-[1.1rem]"}>{title}</h2>
      {lead && (
        <p className={`type-body-lg max-w-[58ch] ${centered ? "mx-auto" : ""} ${dark ? "text-on-dark-body" : "text-ink-body"}`}>{lead}</p>
      )}
    </Reveal>
  );
}
