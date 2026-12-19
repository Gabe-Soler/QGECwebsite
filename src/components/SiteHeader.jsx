import { useEffect, useRef, useState } from "react";
import { conference, ctaLinks, navLinks } from "../data/site";
import { externalProps } from "../lib/links";

// White "Get tickets" button used in the header bar and the mobile menu.
// Each use adds its own display and size classes.
const ticketButton =
  "items-center justify-center gap-[0.42rem] border border-white bg-white px-4 leading-none font-medium " +
  "tracking-[-0.005em] whitespace-nowrap text-ink transition duration-280 ease-snappy hover:border-navy-500 hover:bg-navy-500 " +
  "focus-visible:border-navy-500 focus-visible:bg-navy-500 " +
  "after:size-[0.4rem] after:rotate-45 after:border-t-2 after:border-r-2 after:border-current";

export default function SiteHeader() {
  const headerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // The page is pre-rendered with "home" active; pick up a #hash after hydration.
  useEffect(() => {
    if (window.location.hash) setActive(window.location.hash.slice(1));
  }, []);

  // Shrink into a solid bar once the page has scrolled a little.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the menu on outside click, Escape, or resize to desktop.
  useEffect(() => {
    const close = () => setOpen(false);
    const onClick = (event) => {
      if (!headerRef.current?.contains(event.target)) close();
    };
    const onKey = (event) => event.key === "Escape" && close();
    const onResize = () => window.innerWidth > 1024 && close();

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: [0.01, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      id="top"
      className={[
        "fixed inset-x-0 top-0 z-1200 h-(--header-height) text-white animate-fade-in [animation-delay:150ms] motion-reduce:animate-none",
        "transition-[height,background-color,box-shadow] duration-360 ease-snappy",
        // Scrolled: shrink to the bar height (the mobile menu's offset follows the same variable).
        scrolled ? "[--header-height:var(--bar-height)]" : "",
        scrolled || open ? "bg-navy-950" : ""
      ].join(" ")}
    >
      <div className="site-container relative flex h-full items-center justify-between gap-4 max-lg:static">
        <a className="block min-w-max text-white" href="#home" aria-label={`${conference.name} home`}>
          <img
            className={`block w-auto object-contain brightness-0 invert transition-[height] duration-360 ease-snappy ${
              scrolled ? "h-14 max-md:h-12" : "h-24 max-lg:h-20 max-md:h-16 max-sm:h-15"
            }`}
            src="/qgec-blue.svg"
            alt={conference.name}
          />
        </a>

        <nav
          id="site-nav"
          aria-label="Primary"
          className={[
            // Desktop: links centred in the header bar.
            "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[1.6rem] max-xl:gap-[1.1rem]",
            // Mobile: solid full-width panel that fills the screen under the header.
            "max-lg:top-(--header-height) max-lg:right-0 max-lg:left-0 max-lg:h-[calc(100svh-var(--header-height))] max-lg:translate-x-0",
            "max-lg:flex-col max-lg:items-stretch max-lg:gap-0 max-lg:overflow-y-auto max-lg:bg-navy-950",
            "max-lg:px-[calc((100%-var(--container))/2)] max-lg:pt-2 max-lg:pb-8",
            "max-lg:transition-[opacity,translate,visibility] max-lg:duration-280 max-lg:ease-snappy",
            open ? "max-lg:visible max-lg:translate-y-0 max-lg:opacity-100" : "max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0"
          ].join(" ")}
        >
          {navLinks.map(({ id, label }) => {
            const current = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={[
                  "relative inline-flex min-h-11 items-center justify-center text-[0.9375rem] font-medium tracking-[-0.005em] text-white",
                  "transition-opacity duration-280 ease-snappy hover:opacity-100 focus-visible:opacity-100 max-xl:text-[0.875rem]",
                  // Underline marks the section in view (desktop).
                  "after:absolute after:inset-x-0 after:bottom-[0.45rem] after:h-0.5 after:origin-left after:bg-white",
                  "after:transition-transform after:duration-280 after:ease-snappy max-lg:after:hidden",
                  current ? "opacity-100 after:scale-x-100" : "opacity-78 after:scale-x-0",
                  // Mobile menu rows.
                  "max-lg:min-h-14 max-lg:justify-start max-lg:text-[1.125rem]"
                ].join(" ")}
              >
                {label}
              </a>
            );
          })}
          <a
            href={ctaLinks.ticketsUrl}
            {...externalProps(ctaLinks.ticketsUrl)}
            onClick={() => setOpen(false)}
            className={`${ticketButton} mt-7 hidden min-h-13 text-[1rem] max-lg:flex`}
          >
            Get tickets
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {/* Always shown on desktop; on smaller screens it appears once the hero's own button has scrolled away. */}
          <a
            href={ctaLinks.ticketsUrl}
            {...externalProps(ctaLinks.ticketsUrl)}
            className={`${ticketButton} inline-flex min-h-10 text-[0.88rem] max-lg:min-h-11 max-lg:transition-[opacity,visibility,background-color,border-color] ${
              scrolled && !open ? "" : "max-lg:invisible max-lg:opacity-0"
            }`}
          >
            Get tickets
          </a>

          <button
            type="button"
            className="hidden size-11 cursor-pointer flex-col items-center justify-center gap-1 border border-white/55 bg-white/8 transition duration-280 ease-snappy hover:border-white/84 hover:bg-white/16 focus-visible:border-white/84 focus-visible:bg-white/16 max-lg:inline-flex"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label="Toggle navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={`h-0.5 w-[18px] rounded-full bg-white transition duration-280 ease-snappy ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-[18px] rounded-full bg-white transition duration-280 ease-snappy ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-[18px] rounded-full bg-white transition duration-280 ease-snappy ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
