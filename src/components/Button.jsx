import { externalProps } from "../lib/links";

const base = [
  "relative inline-flex items-center justify-center gap-[0.48rem] cursor-pointer",
  "leading-[1.1] font-medium tracking-[-0.005em] transition duration-280 ease-snappy",
  // Chevron arrow drawn with a rotated border box.
  "after:size-[0.45rem] after:rotate-45 after:border-t-2 after:border-r-2 after:border-current",
  "after:transition-transform after:duration-280 after:ease-snappy",
  "hover:after:translate-x-0.5 focus-visible:after:translate-x-0.5"
].join(" ");

// Box sizes for every variant except `plain`. `lg` is for a page's main call to action.
const sizes = {
  md: "min-h-[2.9rem] px-[1.18rem] py-[0.78rem] text-[0.9375rem]",
  lg: "min-h-[3.4rem] px-[1.7rem] py-[0.95rem] text-[1rem]"
};

// Shared square-edged shape + hover lift for every variant except `plain`.
const lift = "border hover:-translate-y-0.5 focus-visible:-translate-y-0.5";

const variants = {
  // Default dark button on light backgrounds.
  solid: `${lift} border-navy-950 bg-navy-950 text-white shadow-[0_16px_32px_rgb(17_29_74/0.18)] hover:border-navy-800 hover:bg-navy-800 focus-visible:border-navy-800 focus-visible:bg-navy-800`,
  outline: `${lift} border-navy-950/30 bg-navy-950/4 text-navy-950 hover:border-navy-950/42 hover:bg-navy-950/10 focus-visible:border-navy-950/42 focus-visible:bg-navy-950/10`,
  // Solid white button for the main call to action on dark/navy backgrounds.
  light: `${lift} border-white bg-white text-navy-950 shadow-[0_16px_32px_rgb(0_0_0/0.22)] hover:border-navy-500 hover:bg-navy-500 focus-visible:border-navy-500 focus-visible:bg-navy-500`,
  // Translucent outline used on dark/navy backgrounds.
  lightOutline: `${lift} border-white/66 bg-white/12 text-white hover:border-white/88 hover:bg-white/20 focus-visible:border-white/88 focus-visible:bg-white/20`,
  // Text-style link used in the info-page header.
  plain: "py-[0.2rem] text-[0.9375rem] text-white"
};

export default function Button({ href, variant = "solid", size = "md", className = "", children, ...props }) {
  const box = variant === "plain" ? "" : sizes[size];
  return (
    <a href={href} className={`${base} ${box} ${variants[variant]} ${className}`} {...externalProps(href)} {...props}>
      {children}
    </a>
  );
}
