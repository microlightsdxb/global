import Hero from "@/app/components/v2/industry/sections/Hero";
import Faq from "@/app/components/v2/industry/sections/Faq";
import ProjectCallout from "@/app/components/v2/industry/sections/ProjectCallout";
import Introduction from "./sections/Introduction";
import Projects from "./sections/Projects";
import { industryDetails } from "./data";

export default function IndustryDetailsPage() {
  const { hero, introduction, projects, faq, callToAction } = industryDetails;
  return (
    <main>
      <Hero
        title={hero.title}
        description={hero.description}
        image={hero.image}
        imageAlt={hero.title}
        breadcrumb={hero.breadcrumb}
        titleClassName="max-w-[17em]"
        descriptionClassName="mt-[clamp(14px,calc(20*100vw/1920),20px)]"
        // Figma: gradient layer (#000 0% -> #000, layer opacity 70%) over the banner's #000000 40% fill
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0)_32.19%,rgba(0,0,0,0.7)_86.13%),linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4))]"
      />
      <Introduction
        title={introduction.title}
        paragraphs={introduction.paragraphs}
        image={introduction.image}
        imageAlt={introduction.title}
      />
      <Projects title={projects.title} items={projects.items} link={projects.link} />
      <Faq
        title={faq.title}
        description={faq.description}
        link={faq.link}
        items={faq.items}
        titleClassName="max-w-[10.5em]"
      />
      <ProjectCallout
        title={callToAction.title}
        description={callToAction.description}
        link={callToAction.link}
        image={callToAction.image}
        imageAlt={callToAction.title}
        descriptionClassName="max-w-[620px]"
      />
    </main>
  );
}
