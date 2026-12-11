import IndustryRow from "./IndustryRow";
import { industryPage } from "../data";

// Figma @1920: rows of a 796x480 image + 650px text column (74px gap), alternating sides.
// The first row sits on a full-bleed #F2F2F2 band; the rest are white, split by #E6E6E6 rules.
// Rows: 70px vertical padding; the list ends 120px above the next section.
export default function IndustryList() {
  const { industries } = industryPage;
  return (
    <section className="bg-white pb-[clamp(40px,calc(50*100vw/1920),50px)]">
      {industries.map((industry, index) => {
        const highlighted = index === 0;
        const isLast = index === industries.length - 1;
        return (
          <div key={industry.title} className={highlighted ? "bg-[#f2f2f2]" : "bg-white"}>
            <div className="container">
              <IndustryRow
                title={industry.title}
                href="/v2/industry/retail-fashion-lighting-solutions"
                description={industry.description}
                linkLabel={industry.linkLabel}
                image={industry.image}
                reversed={index % 2 === 1}
                divider={!highlighted && !isLast}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
