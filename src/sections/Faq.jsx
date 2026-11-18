import { useRef, useState } from "react";
import { Reveal, RevealSection } from "../components/Reveal";
import SectionHeading, { sectionPadding } from "../components/SectionHeading";
import { faq } from "../data/site";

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
      <div className="site-container relative">
        <SectionHeading dark title="Frequently Asked Questions" />

        <div className="grid border-t border-white/18">
          {faq.map((entry, index) => {
            const open = openItems.has(index);
            const questionId = `faq-question-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <Reveal as="article" key={entry.question} className="border-b border-white/18">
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
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-[1.15rem] text-left text-[1.08rem] font-medium text-white max-sm:py-4"
                >
                  <span className="leading-[1.3]">{entry.question}</span>
                  <span
                    aria-hidden="true"
                    className={`relative size-[1.2rem] flex-none border border-white/34 before:absolute before:top-1/2 before:left-1/2 before:h-px before:w-[0.55rem] before:-translate-1/2 before:bg-current after:absolute after:top-1/2 after:left-1/2 after:h-px after:w-[0.55rem] after:-translate-1/2 after:bg-current after:transition after:duration-280 after:ease-snappy ${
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
                    <p className="max-w-[68ch] pb-[1.15rem] text-white/78">{entry.answer}</p>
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
