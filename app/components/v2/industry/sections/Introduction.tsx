import Reveal, { REVEAL_STAGGER } from "@/app/components/v2/common/Reveal";
import { industryPage } from "../data";

// Figma @1920: 120px top / 50px bottom; title 55/70 at x=200, copy 18/25.7 #555 in a 480px column ending at the right edge.
export default function Introduction() {
  const { introduction } = industryPage;
  return (
    <section className="bg-white pt-[var(--section-space)] pb-[clamp(40px,calc(50*100vw/1920),50px)]">
      <div className="container flex flex-col gap-[20px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px]">
        <Reveal>
          <h2 className="heroTitle !tracking-normal max-w-[10.5em] text-black">{introduction.title}</h2>
        </Reveal>
        <Reveal delay={REVEAL_STAGGER} className="max-w-[480px] lg:mt-[9px]">
          <p className="text-description text-[#555] !mb-0">{introduction.description}</p>
        </Reveal>
      </div>
    </section>
  );
}
