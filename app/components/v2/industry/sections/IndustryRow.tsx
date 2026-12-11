"use client";

import Image from "next/image";
import { useRef } from "react";
import ArrowButton from "@/app/components/v2/common/ArrowButton";
import useCardReveal, { MEDIA_CLIP } from "@/app/components/v2/common/useCardReveal";

export type IndustryRowProps = {
  title: string;
  href: string;
  description: string;
  linkLabel: string;
  image: string;
  reversed: boolean;
  /** Adds the #E6E6E6 rule under the row */
  divider: boolean;
};

// One industry row: 796x480 image + 650px text column (74px gap); text: title 50/70 -> 20px -> copy -> 50px -> link.
// Each row has its own useCardReveal so it animates when it reaches the viewport (not when the list does).
export default function IndustryRow({ title, description, linkLabel, href, image, reversed, divider }: IndustryRowProps) {
  const rowRef = useRef<HTMLElement>(null);
  useCardReveal(rowRef);

  return (
    <article
      ref={rowRef}
      className={`py-[clamp(40px,calc(70*100vw/1920),70px)] ${divider ? "border-b border-[#e6e6e6]" : ""}`}
    >
      <div
        data-reveal="card"
        className={`flex flex-col gap-[clamp(28px,calc(74*100vw/1920),74px)] lg:items-center ${
          reversed ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        <div
          data-reveal="media"
          data-reveal-direction={reversed ? "right-to-left" : "left-to-right"}
          className={`relative aspect-[796/481] w-full overflow-hidden bg-[#e9e9e9] lg:w-[52.368%] lg:shrink-0 ${MEDIA_CLIP}`}
        >
          <div data-reveal="zoom" className="absolute inset-0">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 1023px) 100vw, 52vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>
        <div className="w-full max-w-[650px]">
          <h2 data-reveal="content" className="section-title text-black">
            {title}
          </h2>
          <p data-reveal="content" className="text-description mt-[clamp(12px,calc(20*100vw/1920),20px)] text-[#555] !mb-0">
            {description}
          </p>
          <div data-reveal="content" className="mt-[clamp(28px,calc(50*100vw/1920),50px)]">
            <ArrowButton
              href={href}
              label={linkLabel}
              tone="dark"
              className="[&>span:last-child]:gap-[15px] hover:[&>span:last-child]:gap-[10px]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
