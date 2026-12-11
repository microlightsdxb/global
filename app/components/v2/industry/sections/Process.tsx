"use client";

import { useState } from "react";
import Reveal, { REVEAL_STAGGER } from "@/app/components/v2/common/Reveal";
import { industryPage } from "../data";

// Line icons traced from the Figma frame; viewBoxes keep each icon's exact footprint (46px tall slot).
const icons: Record<string, { width: number; viewBox: string; paths: React.ReactNode }> = {
  Understand: {
    width: 34,
    viewBox: "1.5 0 34 46",
    paths: (
      <>
        <path d="M10.2 31.2A15.2 15.2 0 1 1 24 31.2" />
        <path d="M10.2 31.2H24V43.2H10.2Z" />
        <path d="M11.8 16 17 21.2 22.2 16M17 21.2V31.2" />
      </>
    ),
  },
  Design: {
    width: 42,
    viewBox: "1.5 0 42 46",
    paths: (
      <>
        <path d="M2.5 13.5A9 9 0 0 1 11.5 4.5L38 30V40H28.5Z" />
        <path d="M28.5 39.5A9.5 9.5 0 0 1 38 30.5" />
        <path d="M2.5 32 11.5 23M20.75 13.75 30 4.5 39.5 13.8 30.15 23.15M20.9 32.4 11.8 41.2 2.5 32" />
        <path d="M30 13.5 34.5 18M11.5 32 16 36.5" />
      </>
    ),
  },
  Deliver: {
    width: 52,
    viewBox: "1.2 0 52 46",
    paths: (
      <>
        <path d="M18 24.2V2.8H46V27.8M27.5 2.8V10.5H37V2.8" />
        <path d="M1.7 27.2H12V40H1.7Z" />
        <path d="M12 27.2C14 25 16 24 18 24.2 20.5 24.3 22 26 24 27.2H31C34.3 27.2 37 29.9 37 33.5V34H24" />
        <path d="M37 34 45 28C46.6 26.9 48.7 27.4 51.5 30L40 40.5C39 41.5 37.8 42.2 36 42.2H22C17.6 42.2 14.3 41.3 12 40" />
      </>
    ),
  },
  Sustain: {
    width: 42,
    viewBox: "2 0 42 46",
    paths: (
      <>
        <path d="M3 22.5A19 19 0 0 1 38 12.5M33.5 12.8H38.5V7.8" />
        <path d="M41 23A19 19 0 0 1 5.5 34.5M10.5 32.5H5V37.8" />
        <path d="M11 21.2H16C19.5 21.2 22 23.8 22 29.5 16 29.5 11 26.5 11 21.2Z" />
        <path d="M22 29.5C22 23 25.5 18.5 30 18.5H33.5C33.5 25 28.5 29.5 22 29.5Z" />
      </>
    ),
  },
};

const ProcessIcon = ({ name }: { name: string }) => {
  const icon = icons[name];
  if (!icon) return <span className="block h-[46px]" aria-hidden />;
  return (
    <svg
      width={icon.width}
      height={46}
      viewBox={icon.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinejoin="round"
      className="block h-[clamp(38px,calc(46*100vw/1920),46px)] w-auto text-white"
      aria-hidden
    >
      {icon.paths}
    </svg>
  );
};

// Figma @1920: black band, 120px padding; title 55/70 -> 60px -> #333 rule (white over the active step)
// -> 4 columns of 350px with 40px gaps; 47px -> icon (46px slot) -> 36px -> title 25/35 -> 20px -> copy 14/20 #B8B8B8.
export default function Process() {
  const { process } = industryPage;
  const [active, setActive] = useState(0);
  return (
    <section className="bg-black py-[var(--section-space)] text-white">
      <div className="container">
        <Reveal>
          <h2 className="heroTitle !tracking-normal max-w-[12.5em] text-white">{process.title}</h2>
        </Reveal>
        <div className="mt-[clamp(36px,calc(60*100vw/1920),60px)] grid gap-x-[clamp(24px,calc(40*100vw/1920),40px)] sm:grid-cols-2 lg:grid-cols-4 lg:border-t lg:border-[#333]">
          {process.steps.map((step, index) => (
            <article
              key={step.title}
              onMouseEnter={() => setActive(index)}
              className="relative border-t border-[#333] pb-[32px] pt-[clamp(28px,calc(47*100vw/1920),47px)] lg:border-t-0 lg:pb-0"
            >
              <span
                aria-hidden
                className={`absolute left-0 top-[-1px] h-px w-full origin-left bg-white transition-transform duration-500 ease-out ${
                  active === index ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <Reveal delay={(index + 1) * REVEAL_STAGGER}>
                <ProcessIcon name={step.title} />
                <h3 className="text-subtitle mt-[clamp(20px,calc(36*100vw/1920),36px)] text-white">{step.title}</h3>
                <p className="text-description-2 mt-[clamp(10px,calc(20*100vw/1920),20px)] max-w-[350px] text-[#b8b8b8] !mb-0">
                  {step.description}
                </p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
