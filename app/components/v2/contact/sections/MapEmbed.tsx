"use client";

import { useEffect, useRef, useState } from "react";

// The design map is a 390x370 crop of Google's embed: the place card at the top left, the pin a little
// above centre, the Google logo ~79% across and no controls or attribution bottom right. Google's current
// embed no longer draws the card from the design (and its own card is taller), so the embed is drawn small
// enough for its card to sit fully under a replica of the design card. The whole 390x370 stage then
// scales with the column width.
const STAGE_W = 390;
const STAGE_H = 370;
const MAP_SCALE = 0.7; // at this scale Google's own place card fits under the design card
const MAP_WIDTH = 880; // embed px; its centre (Google logo) lands at ~79% of the stage
const MAP_TOP = 0;
const MAP_BOTTOM_CROP = 4; // leaves a small gap below the inset map, like the Figma crop

export type MapCard = {
  title: string;
  address: string;
  rating?: string;
  reviewCount?: string;
  query: string;
};

type MapEmbedProps = {
  src: string;
  title: string;
  card: MapCard;
  className?: string;
};

const iconButton =
  "flex h-[27px] w-[27px] items-center justify-center rounded-full bg-[#f1f3f4] text-[#3c4043] transition-colors hover:bg-[#e3e3e3]";

export default function MapEmbed({ src, title, card, className = "" }: MapEmbedProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / STAGE_W));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const query = encodeURIComponent(card.query);

  return (
    <div ref={boxRef} className={`relative aspect-[390/370] w-full overflow-hidden grayscale ${className}`}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
      >
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute left-0 origin-top-left border-0"
          style={{
            top: MAP_TOP,
            width: MAP_WIDTH,
            height: (STAGE_H - MAP_TOP + MAP_BOTTOM_CROP) / MAP_SCALE,
            transform: `scale(${MAP_SCALE})`,
          }}
        />

        <div className="absolute left-[7px] top-[6px] w-[251px] bg-white pt-[9px] pr-[10px] pb-[10px] pl-[11px] font-[Roboto,Arial,sans-serif] text-[#3c4043] shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
          <div className="flex items-start justify-between">
            <div className="pt-[1px]">
              <p className="!mb-0 whitespace-pre text-[11.5px] font-medium leading-[16px] text-[#202124]">{card.title}</p>
              <p className="!mb-0 mt-[1.5px] whitespace-pre text-[10px] leading-[13.25px] text-[#5f6368]">{card.address}</p>
            </div>
            <div className="flex shrink-0 gap-[14.5px] pt-[0.5px]">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Open in Google Maps"
                className={iconButton}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="currentColor">
                  <path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7ZM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7Z" />
                </svg>
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Get directions"
                className={iconButton}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor">
                  <path d="M21.71 11.29 12.71 2.29a1 1 0 0 0-1.41 0l-9 9a1 1 0 0 0 0 1.41l9 9a1 1 0 0 0 1.41 0l9-9a1 1 0 0 0 0-1.41ZM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5-3.5 3.5Z" />
                </svg>
              </a>
            </div>
          </div>
          {card.rating && (
            <p className="!mb-0 mt-[8.5px] flex items-center text-[10px] leading-[13px] text-[#3c4043]">
              <span>{card.rating}</span>
              <svg aria-label="stars" viewBox="0 0 24 24" className="ml-[4px] h-[11px] w-[11px]" fill="currentColor">
                <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              {card.reviewCount && <span className="ml-[3px] underline underline-offset-[1px]">({card.reviewCount})</span>}
              <svg aria-label="More information" viewBox="0 0 24 24" className="ml-[6px] h-[10.5px] w-[10.5px]" fill="currentColor">
                <path d="M11 7h2v2h-2V7Zm0 4h2v6h-2v-6Zm1-9a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
              </svg>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
