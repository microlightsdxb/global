import Image from "next/image";
import ArrowButton from "@/app/components/v2/common/ArrowButton";
import { industryPage } from "../data";

// Figma @1920: rows of a 796x480 image + 650px text column (74px gap), alternating sides.
// The first row sits on a full-bleed #F2F2F2 band; the rest are white, split by #E6E6E6 rules.
// Rows: 70px vertical padding; the list ends 120px above the next section.
// Text: title 50/70 -> 20px -> copy 18/25.7 #555 -> 50px -> link (gap 15px to the arrow).
export default function IndustryList() {
  const { industries } = industryPage;
  return (
    <section className="bg-white pb-[clamp(40px,calc(50*100vw/1920),50px)]">
      {industries.map((industry, index) => {
        const highlighted = index === 0;
        const reversed = index % 2 === 1;
        const isLast = index === industries.length - 1;
        return (
          <div key={industry.title} className={highlighted ? "bg-[#f2f2f2]" : "bg-white"}>
            <div className="container">
              <article
                className={`flex flex-col gap-[clamp(28px,calc(74*100vw/1920),74px)] py-[clamp(40px,calc(70*100vw/1920),70px)] lg:items-center ${
                  reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } ${!highlighted && !isLast ? "border-b border-[#e6e6e6]" : ""}`}
              >
                <div className="relative aspect-[796/480] w-full overflow-hidden bg-[#e9e9e9] lg:w-[52.368%] lg:shrink-0">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 52vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <div className="w-full max-w-[650px]">
                  <h2 className="section-title text-black">{industry.title}</h2>
                  <p className="text-description mt-[clamp(12px,calc(20*100vw/1920),20px)] text-[#555] !mb-0">
                    {industry.description}
                  </p>
                  <ArrowButton
                    as="span"
                    label={industry.linkLabel}
                    tone="dark"
                    className="mt-[clamp(28px,calc(50*100vw/1920),50px)] [&>span:last-child]:gap-[15px] hover:[&>span:last-child]:gap-[10px]"
                  />
                </div>
              </article>
            </div>
          </div>
        );
      })}
    </section>
  );
}
