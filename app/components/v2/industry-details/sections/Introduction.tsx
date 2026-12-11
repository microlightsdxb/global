"use client";

import Image from "next/image";
import { useRef } from "react";
import useCardReveal, { MEDIA_CLIP } from "@/app/components/v2/common/useCardReveal";

export type IntroductionProps = {
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

// Figma @1920: #F2F2F2 band, 120px padding; 703x533 image, 77px gap, text column (vertically centred):
// title 55/70 -> 30px -> paragraphs 18/25.7 #555 (605px wide) separated by one empty line (25.7px).
// Entrance: same card animation as the home cards (image wipes up and zooms out, then the text follows).
export default function Introduction({ title, paragraphs, image, imageAlt }: IntroductionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useCardReveal(sectionRef);

  return (
    <section ref={sectionRef} className="bg-[#f2f2f2] py-[var(--section-space)]">
      <div
        data-reveal="card"
        className="container flex flex-col gap-[clamp(28px,calc(77*100vw/1920),77px)] lg:flex-row lg:items-center"
      >
        <div
          data-reveal="media"
          className={`relative aspect-[702/531] w-full overflow-hidden bg-[#e6e6e6] lg:w-[46.25%] lg:shrink-0 ${MEDIA_CLIP}`}
        >
          <div data-reveal="zoom" className="absolute inset-0">
            <Image src={image} alt={imageAlt} fill sizes="(max-width: 1023px) 100vw, 46vw" className="object-cover" />
          </div>
        </div>
        <div className="min-w-0">
          <h2 data-reveal="content" className="heroTitle !tracking-normal text-black">
            {title}
          </h2>
          <div
            data-reveal="content"
            className="mt-[clamp(18px,calc(30*100vw/1920),30px)] flex max-w-[604px] flex-col gap-[1.4283em] text-description text-[#555]"
          >
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="!mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
