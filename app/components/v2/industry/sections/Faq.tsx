"use client";

import { useId, useState } from "react";
import ArrowButton from "@/app/components/v2/common/ArrowButton";
import Reveal, { REVEAL_STAGGER } from "@/app/components/v2/common/Reveal";

export type FaqItem = { question: string; answer: string };

export type FaqProps = {
  title: string;
  description: string;
  link: { label: string; href: string };
  items: FaqItem[];
  /** Max width of the title, in em so the line break scales with the font size */
  titleClassName?: string;
};

const ToggleIcon = ({ open }: { open: boolean }) => (
  // Same height as one question line, so the icon stays centred on the first line at every size
  <span aria-hidden className="text-subtitle-2 flex h-[1.4em] shrink-0 items-center">
    <span className="relative block h-[clamp(18px,calc(22*100vw/1920),22px)] w-[clamp(18px,calc(22*100vw/1920),22px)]">
      <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-black" />
      <span
        className={`absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-black transition-transform duration-300 ease-out ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  </span>
);

// Figma @1920: 120px padding; left column 740px (title 55/70 -> 30px -> copy 18/25.7 #555 -> 50px -> link),
// right column 780px: questions 30/42, answers 18/25.7 #555 25px below, 40px row padding, #CCC dividers.
// Shared by the Industry landing page and the Industry details page.
export default function Faq({ title, description, link, items, titleClassName = "max-w-[8.4em]" }: FaqProps) {
  const [active, setActive] = useState(0);
  const idPrefix = useId();
  return (
    <section className="bg-white py-[var(--section-space)]">
      <div className="container grid gap-[40px] lg:grid-cols-[740fr_780fr] lg:gap-0">
        <div className="lg:pr-[40px]">
          <Reveal>
            <h2 className={`heroTitle !tracking-normal text-black ${titleClassName}`}>{title}</h2>
          </Reveal>
          <Reveal delay={REVEAL_STAGGER} className="mt-[clamp(18px,calc(30*100vw/1920),30px)] max-w-[480px]">
            <p className="text-description text-[#555] !mb-0">{description}</p>
          </Reveal>
          <ArrowButton
            href={link.href}
            label={link.label}
            tone="dark"
            className="mt-[clamp(28px,calc(50*100vw/1920),50px)]"
          />
        </div>
        <div>
          {items.map((item, index) => {
            const isOpen = active === index;
            const panelId = `${idPrefix}-faq-${index}`;
            return (
              <div
                key={item.question}
                className="relative py-[clamp(24px,calc(40*100vw/1920),40px)] first:pt-0 last:pb-0"
              >
                {index < items.length - 1 && (
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[#ccc]" />
                )}
                <Reveal delay={(index + 1) * REVEAL_STAGGER}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActive(isOpen ? -1 : index)}
                    className="flex w-full cursor-pointer items-start justify-between gap-[24px] text-left"
                  >
                    <span className="text-subtitle-2 text-black">{item.question}</span>
                    <ToggleIcon open={isOpen} />
                  </button>
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                      isOpen && item.answer ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-description max-w-[730px] pt-[clamp(14px,calc(25*100vw/1920),25px)] text-[#555] !mb-0">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
