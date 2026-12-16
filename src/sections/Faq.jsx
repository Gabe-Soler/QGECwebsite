import { useRef, useState } from "react";
import { Reveal, RevealSection } from "../components/Reveal";
import { sectionPadding } from "../components/SectionHeading";
import { faq } from "../data/site";
import { splitGrid } from "./About";

export default function Faq() {
  const [openItems, setOpenItems] = useState(() => new Set());
  const buttonRefs = useRef([]);

  const toggle = (index) =>
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  // Arrow/Home/End keys move focus between questions.
  const onKeyDown = (event, index) => {
    const last = faq.length - 1;
    const targets = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last
    };
    if (event.key in targets) {
      event.preventDefault();
      buttonRefs.current[targets[event.key]]?.focus();
    }
  };

  return (
    <RevealSection id="faq" className={`${sectionPadding} section-dark`}>
      {/* Heading on the left, questions in a readable column on the right. */}
      <div className={`site-container relative ${splitGrid}`}>
        <Reveal as="h2">Frequently asked questions</Reveal>

        <div className="grid gap-2">
          {faq.map((entry, index) => {
            const open = openItems.has(index);
            const questionId = `faq-question-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <Reveal as="article" key={entry.question} delay={index * 50} className="bg-white/4 px-5 transition-colors duration-280 ease-snappy hover:bg-white/6 max-sm:px-4">
                <button
                  ref={(node) => {
                    buttonRefs.current[index] = node;
                  }}
                  id={questionId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-[1.0625rem] leading-[1.4] font-medium tracking-[-0.01em] text-white max-sm:py-[1.1rem] max-sm:text-[1rem]"
                >
                  <span className="leading-[1.3]">{entry.question}</span>
                  <span
                    aria-hidden="true"
                    className={`relative size-8 flex-none border border-white/34 transition-colors duration-280 ease-snappy group-hover:border-white/70 group-hover:bg-white/8 before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-3 before:-translate-1/2 before:bg-current after:absolute after:top-1/2 after:left-1/2 after:h-[1.5px] after:w-3 after:-translate-1/2 after:bg-current after:transition after:duration-280 after:ease-snappy ${
                      open ? "after:rotate-0 after:opacity-0" : "after:rotate-90"
                    }`}
                  />
                </button>

                {/* Animating grid rows from 0fr to 1fr gives a smooth height transition. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!open}
                  inert={!open}
                  className={`grid transition-[grid-template-rows] duration-360 ease-snappy ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="type-body max-w-[60ch] pr-12 pb-5 text-on-dark-body max-sm:pr-0">{entry.answer}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
