import { Reveal, RevealSection } from "../components/Reveal";
import { conference, contact } from "../data/site";
import { externalProps } from "../lib/links";

export default function Footer() {
  return (
    <RevealSection
      as="footer"
      id="contact"
      className="border-t border-white/16 bg-navy-950 pt-[3.25rem] pb-5 text-white"
    >
      <Reveal className="site-container grid grid-cols-[minmax(0,1.4fr)_minmax(220px,0.6fr)] items-start gap-6 max-lg:grid-cols-1">
        <div>
          <h2 className="mb-3 max-w-[15ch] text-[2rem] max-md:text-[1.625rem]">{conference.name}</h2>
          <address className="type-body not-italic text-on-dark-body">
            <a
              href={`mailto:${contact.email}`}
              className="w-fit underline decoration-white/30 underline-offset-4 transition-colors duration-280 ease-snappy hover:text-white hover:decoration-white"
            >
              {contact.email}
            </a>
          </address>
        </div>
        <div className="flex flex-wrap justify-end gap-[0.6rem] max-lg:justify-start">
          {contact.social.map((item) => (
            <a
              key={item.label}
              href={item.url}
              {...externalProps(item.url)}
              className="inline-flex min-h-[2.4rem] items-center justify-center border border-white/34 px-[0.9rem] py-[0.48rem] text-[0.875rem] font-medium transition duration-280 ease-snappy hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-navy-950 focus-visible:-translate-y-0.5 focus-visible:border-white focus-visible:bg-white focus-visible:text-navy-950"
            >
              {item.label}
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal className="site-container mt-[1.4rem] border-t border-white/14 pt-[0.9rem]">
        <p className="type-small my-[0.35rem] text-on-dark-muted">
          © {new Date().getFullYear()} {conference.name}. All rights reserved.
        </p>
      </Reveal>
    </RevealSection>
  );
}
