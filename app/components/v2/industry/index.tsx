import Hero from "./sections/Hero";
import Introduction from "./sections/Introduction";
import IndustryList from "./sections/IndustryList";
import Process from "./sections/Process";
import Faq from "./sections/Faq";
import ProjectCallout from "./sections/ProjectCallout";
import { industryPage } from "./data";

export default function IndustryPage() {
  const { hero, faq, projectCallout } = industryPage;
  return (
    <main>
      <Hero
        title={hero.title}
        description={hero.description}
        image={hero.image}
        imageAlt="Warm contemporary interior lighting"
        breadcrumb={hero.breadcrumb}
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0)_32.19%,rgba(0,0,0,0.7)_86.13%)]"
      />
      <Introduction />
      <IndustryList />
      <Process />
      <Faq
        title={faq.title}
        description={faq.description}
        link={{ label: faq.contactLinkLabel, href: "/contact-us" }}
        items={faq.items}
      />
      <ProjectCallout
        title={projectCallout.title}
        description={projectCallout.description}
        link={{ label: projectCallout.linkLabel, href: "/contact-us" }}
        image={projectCallout.image}
        imageAlt="Lighting installation in a hospitality interior"
      />
    </main>
  );
}
