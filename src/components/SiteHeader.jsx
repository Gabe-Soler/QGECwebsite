import { useEffect, useRef, useState } from "react";
import { conference, navLinks } from "../data/site";

const initialSection = () => window.location.hash.slice(1) || "home";

export default function SiteHeader() {
  const headerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(initialSection);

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
      className={`absolute inset-x-0 top-0 z-1200 h-(--header-height) text-white ${open ? "bg-navy-950/94" : ""}`}
    >
      <div className="site-container relative flex h-full items-center justify-between gap-4 max-lg:static">
        <a className="grid min-w-max gap-[0.1rem] text-white" href="#home" aria-label={`${conference.name} home`}>
          <img
            className="block h-24 w-auto max-w-[360px] object-contain brightness-0 invert max-md:h-20"
            src="/qgec-blue.svg"
            alt={conference.name}
          />
        </a>

        <button
          type="button"
          className="hidden size-[42px] cursor-pointer flex-col items-center justify-center gap-1 border border-white/55 bg-white/8 transition duration-280 ease-snappy hover:border-white/84 hover:bg-white/16 focus-visible:border-white/84 focus-visible:bg-white/16 max-lg:inline-flex"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={`h-0.5 w-[17px] rounded-full bg-white transition duration-280 ease-snappy ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`h-0.5 w-[17px] rounded-full bg-white transition duration-280 ease-snappy ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-[17px] rounded-full bg-white transition duration-280 ease-snappy ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>

        <nav
          id="site-nav"
          aria-label="Primary"
          className={[
            // Desktop: links centred in the header bar.
            "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[1.35rem]",
            // Mobile: dropdown panel under the header.
            "max-lg:top-[calc(var(--header-height)+10px)] max-lg:right-5 max-lg:left-5 max-lg:max-h-[calc(100svh-var(--header-height)-24px)]",
            "max-lg:translate-x-0 max-lg:flex-col max-lg:items-stretch max-lg:overflow-y-auto max-lg: max-lg:bg-navy-950/97 max-lg:p-[0.6rem]",
            "max-lg:shadow-[0_22px_60px_rgb(17_29_74/0.34)] max-lg:transition max-lg:duration-280 max-lg:ease-snappy",
            open ? "max-lg:translate-y-0 max-lg:opacity-100" : "max-lg:pointer-events-none max-lg:-translate-y-2 max-lg:opacity-0"
          ].join(" ")}
        >
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`relative inline-flex items-center justify-center py-[0.2rem] text-[0.95rem] font-medium text-white transition duration-280 ease-snappy hover:opacity-100 focus-visible:opacity-100 max-xl:px-[0.58rem] max-xl:text-[0.86rem] max-lg:min-h-11 max-lg:w-full max-lg:justify-start max-lg:px-[0.85rem] max-lg:py-[0.74rem] max-lg:text-base ${
                active === id ? "opacity-100" : "opacity-82"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
