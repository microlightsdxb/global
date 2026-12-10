import Image from "next/image";

export type IntroductionProps = {
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

// Figma @1920: #F2F2F2 band, 120px padding; 703x533 image, 77px gap, text column (vertically centred):
// title 55/70 -> 30px -> paragraphs 18/25.7 #555 (605px wide) separated by one empty line (25.7px).
export default function Introduction({ title, paragraphs, image, imageAlt }: IntroductionProps) {
  return (
    <section className="bg-[#f2f2f2] py-[var(--section-space)]">
      <div className="container flex flex-col gap-[clamp(28px,calc(77*100vw/1920),77px)] lg:flex-row lg:items-center">
        <div className="relative aspect-[703/533] w-full overflow-hidden bg-[#e6e6e6] lg:w-[46.25%] lg:shrink-0">
          <Image src={image} alt={imageAlt} fill sizes="(max-width: 1023px) 100vw, 46vw" className="object-cover" />
        </div>
        <div className="min-w-0">
          <h2 className="heroTitle !tracking-normal text-black">{title}</h2>
          <div className="mt-[clamp(18px,calc(30*100vw/1920),30px)] flex max-w-[605px] flex-col gap-[1.4283em] text-description text-[#555]">
            {paragraphs.map(paragraph => (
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
