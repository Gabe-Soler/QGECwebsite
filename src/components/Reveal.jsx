import { createContext, useContext, useEffect, useRef, useState } from "react";

const RevealContext = createContext(true);

/**
 * A section (or any block) that becomes "visible" once it scrolls near the
 * viewport. Child <Reveal> elements fade/slide in when that happens.
 */
export function RevealSection({ as: Tag = "section", children, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 32% 0px", threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <RevealContext.Provider value={visible}>
      <Tag ref={ref} {...props}>
        {children}
      </Tag>
    </RevealContext.Provider>
  );
}

/**
 * Fades up when its parent RevealSection becomes visible. `delay` (ms) staggers
 * items in a list; it is dropped after the entrance so hover effects stay snappy.
 */
export function Reveal({ as: Tag = "div", delay = 0, className = "", style, ...props }) {
  const visible = useContext(RevealContext);
  const [settled, setSettled] = useState(false);

  return (
    <Tag
      className={`transition duration-420 ease-smooth motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"
      } ${className}`}
      style={settled ? style : { transitionDelay: `${delay}ms`, ...style }}
      onTransitionEnd={(event) => {
        if (visible && event.target === event.currentTarget) setSettled(true);
      }}
      {...props}
    />
  );
}
