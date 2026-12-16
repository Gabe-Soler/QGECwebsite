import Button from "../components/Button";
import { Eyebrow, sectionPadding } from "../components/SectionHeading";
import SkipLink from "../components/SkipLink";
import { conference } from "../data/site";

/** Shared layout for the simple standalone pages (registration, sponsorship package). */
export default function InfoPage({ backLink, eyebrow, title, children, actions }) {
  return (
    <>
      <SkipLink />
      <header id="top" className="absolute inset-x-0 top-0 z-1200 h-(--header-height) bg-navy-950/94 text-white">
        <div className="site-container relative flex h-full items-center justify-between gap-4">
          <a className="grid min-w-max gap-[0.1rem] text-white" href="/#home" aria-label={`${conference.name} home`}>
            <span>QGEC</span>
            <span>{conference.name}</span>
          </a>
          <Button href={backLink.href} variant="plain">
            {backLink.label}
          </Button>
        </div>
      </header>

      <main id="main-content" className="pt-(--header-height)">
        <section
          className={`${sectionPadding} grid min-h-[calc(100svh-var(--header-height))] items-center bg-linear-to-b from-white to-surface`}
        >
          <div className="site-container">
            <Eyebrow className="animate-rise motion-reduce:animate-none">{eyebrow}</Eyebrow>
            <div className="mt-[0.7rem] max-w-[min(760px,100%)] animate-rise [animation-delay:120ms] motion-reduce:animate-none border border-line bg-white/90 p-[2.35rem] shadow-card max-md:p-[1.7rem]">
              <h1 className="text-[3.2rem] max-md:text-[2.3rem]">{title}</h1>
              <p className="mt-[0.9rem] max-w-[62ch] text-[1.06rem] text-navy-950/82">{children}</p>
              <div className="mt-[1.35rem] flex flex-wrap gap-3 max-md:items-stretch">
                {actions.map(({ href, label, variant }) => (
                  <Button key={label} href={href} variant={variant} className="max-sm:w-full">
                    {label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
