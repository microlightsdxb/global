import Image from "next/image";
import BoxButton from "@/app/components/common/BoxButton";
import Reveal, { REVEAL_STAGGER } from "@/app/components/v2/common/Reveal";

export type ProjectCalloutProps = {
  title: string;
  description: string;
  link: { label: string; href: string };
  image: string;
  imageAlt: string;
  /** Max width of the description; sets where its two lines break */
  descriptionClassName?: string;
};

// Figma @1920: 120px padding; title 50/70 -> 30px -> copy 18/25.7 #B8B8B8 (two lines) -> 50px -> white box button.
// The photo fades in from solid black on the left.
// Shared by the Industry landing page and the Industry details page.
export default function ProjectCallout({
  title,
  description,
  link,
  image,
  imageAlt,
  descriptionClassName = "max-w-[740px]",
}: ProjectCalloutProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black py-[var(--section-space)]">
      <Image src={image} alt={imageAlt} fill sizes="100vw" className="-z-20 object-cover object-[center_60%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(81.21deg,#000000_13.51%,rgba(0,0,0,0.7)_46.92%,rgba(0,0,0,0)_81.69%),linear-gradient(0deg,rgba(0,0,0,0.2),rgba(0,0,0,0.2))]" />
      <div className="container">
        <Reveal>
          <h2 className="section-title text-white">{title}</h2>
        </Reveal>
        <Reveal delay={REVEAL_STAGGER} className={`mt-[clamp(18px,calc(30*100vw/1920),30px)] ${descriptionClassName}`}>
          <p className="text-description text-[#b8b8b8] !mb-0">{description}</p>
        </Reveal>
        <Reveal delay={REVEAL_STAGGER * 2} className="mt-[clamp(28px,calc(50*100vw/1920),50px)]">
          <BoxButton href={link.href} label={link.label} tone="light" />
        </Reveal>
      </div>
    </section>
  );
}
