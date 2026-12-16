import { useEffect, useRef, useState } from "react";

/*
 * Scroll reveal: each <Reveal> fades and rises into place when it scrolls into
 * view (once). Every element is watched on its own, so on a long section such as
 * the team grid, cards further down appear as you reach them, not all at once
 * when the section's top shows. One shared IntersectionObserver serves them all.
 */
const callbacks = new WeakMap();
let observer = null;

function watch(node, onEnter) {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    onEnter();
    return () => {};
  }
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          callbacks.get(entry.target)?.();
          callbacks.delete(entry.target);
          observer.unobserve(entry.target);
        }
      },
      // Trigger once ~15% of the element is on screen, so the movement happens
      // where the reader is looking. No negative margin: anything at the very
      // bottom of the page must still be able to trigger.
      { threshold: 0.15 }
    );
  }
  callbacks.set(node, onEnter);
  observer.observe(node);
  return () => {
    callbacks.delete(node);
    observer.unobserve(node);
  };
}

/** Plain section wrapper, kept so sections can stay as they are. */
export function RevealSection({ as: Tag = "section", children, ...props }) {
  return <Tag {...props}>{children}</Tag>;
}

/**
 * Fades up when it scrolls into view. `delay` (ms) staggers items that enter
 * together, such as a row of cards; it is dropped after the entrance so hover
 * effects stay snappy. A string delay is used as CSS (e.g. a calc() on the
 * stagger-cols variable). Phones use a shorter distance and duration.
 */
export function Reveal({ as: Tag = "div", delay = 0, className = "", style, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    return watch(node, () => setVisible(true));
  }, []);

  return (
    <Tag
      ref={ref}
      data-revealed={visible ? "" : undefined}
      className={`transition-[opacity,translate] duration-800 ease-smooth max-md:duration-600 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 max-md:translate-y-4"
      } ${className}`}
      style={settled ? style : { transitionDelay: typeof delay === "string" ? delay : `${delay}ms`, ...style }}
      onTransitionEnd={(event) => {
        if (visible && event.target === event.currentTarget) setSettled(true);
      }}
      {...props}
    />
  );
}
