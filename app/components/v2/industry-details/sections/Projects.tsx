"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import ArrowButton from "@/app/components/v2/common/ArrowButton";
import SliderNav from "@/app/components/v2/common/SliderNav";

export type ProjectItem = {
  title: string;
  industry: string;
  scope: string;
  image: string;
  /** Optional: when set, the card links to the project page */
  href?: string;
};

export type ProjectsProps = {
  title: string;
  items: ProjectItem[];
  link: { label: string; href: string };
};

const CardContent = ({ project }: { project: ProjectItem }) => (
  <>
    <div className="flex items-start justify-between gap-[20px]">
      <h3 className="text-subtitle line-clamp-2 text-black !mb-0">{project.title}</h3>
      <ArrowButton as="span" tone="dark" className="shrink-0" />
    </div>
    <p className="text-description-2 mt-[10px] text-[#4a5565] !mb-0">
      Industry: {project.industry}
      <span className="mx-[10px]">|</span>
      Scope: {project.scope}
    </p>
    <figure className="relative mt-[clamp(16px,calc(25*100vw/1920),25px)] aspect-[480/350] overflow-hidden bg-[#f2f2f2]">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 767px) 90vw, (max-width: 1023px) 50vw, 33vw"
        className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </figure>
  </>
);

// Figma @1920: 120px padding, then a #E6E6E6 rule inside the container.
// Title 55/70 (two lines) with the slider nav at the right -> 55px -> 3 cards of 480px, 40px gap:
// title 25/35 + arrow -> 10px -> meta 14/20 #4A5565 -> 25px -> 480x350 image; 50px -> "view all projects".
export default function Projects({ title, items, link }: ProjectsProps) {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  if (!items.length) return null;

  const syncEdges = (swiper: SwiperClass) => {
    setAtStart(swiper.isBeginning);
    setAtEnd(swiper.isEnd);
  };

  return (
    <section className="bg-white">
      <div className="container py-[var(--section-space)]">
        <div className="flex flex-col gap-[24px] md:flex-row md:items-end md:justify-between">
          <h2 className="heroTitle !tracking-normal max-w-[12.5em] text-black">{title}</h2>
          <SliderNav
            className="shrink-0 md:mb-[clamp(10px,calc(30*100vw/1920),30px)]"
            onPrev={() => swiperRef.current?.slidePrev()}
            onNext={() => swiperRef.current?.slideNext()}
            prevDisabled={atStart}
            nextDisabled={atEnd}
          />
        </div>

        <Swiper
          className="!mt-[clamp(32px,calc(55*100vw/1920),55px)]"
          slidesPerView={1.1}
          spaceBetween={20}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
          onSwiper={swiper => {
            swiperRef.current = swiper;
            syncEdges(swiper);
          }}
          onSlideChange={syncEdges}
          onResize={syncEdges}
        >
          {items.map(project => (
            <SwiperSlide key={project.title}>
              {project.href ? (
                <Link href={project.href} className="group block">
                  <CardContent project={project} />
                </Link>
              ) : (
                <div className="group">
                  <CardContent project={project} />
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <ArrowButton
          href={link.href}
          label={link.label}
          tone="dark"
          gap="13px"
          className="mt-[clamp(28px,calc(50*100vw/1920),50px)]"
        />
      </div>
      <div className="container">
        <hr className="border-0 border-t border-[#e6e6e6]" />
      </div>
    </section>
  );
}
