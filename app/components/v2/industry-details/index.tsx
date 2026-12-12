import Hero from "@/app/components/v2/industry/sections/Hero";
import Faq from "@/app/components/v2/industry/sections/Faq";
import ProjectCallout from "@/app/components/v2/industry/sections/ProjectCallout";
import Introduction from "./sections/Introduction";
import Projects from "./sections/Projects";
import { industryDetails } from "./data";
import ProjectsSec from "../home/sections/ProjectsSec";
import { projectData } from "../../home/Index";

export default async function IndustryDetailsPage() {
  const { hero, introduction, projects, faq, callToAction } = industryDetails;

      const projectResponse = await fetch(
        `${process.env.BASE_URL}/api/admin/project`,
        { next: { revalidate: 60 } },
      );
      const projectData = await projectResponse.json();

       const ProjectsData = {
         title: projects.title,
        //  description:
        //    "With completed projects across the Middle East, Europe and Asia our portfolio reflects a trusted regional presence spanning retail, hospitality, F&B, and commercial sectors.",
         // The API responds with { message, data: [...] }
         projects: (projectData.data ?? [])
           .filter((item: projectData) => item.industry?.trim().toLowerCase() === "retail")
           .map((item: projectData) => ({
           title: item.client?.split(",")[0].trim(),
           industry: item.industry as string,
           scope: item.scope as string,
           image: item.thumbnail || item.images?.[0] || "",
           alt: item.thumbnailAlt || item.name,
           href: `/projects/${item.slug}`,
           })),
         cta: projects.link, // "view all projects" -> /projects, as in the design
       };
  return (
    <main>
      <Hero
        title={hero.title}
        description={hero.description}
        image={hero.image}
        imageAlt={hero.title}
        breadcrumb={hero.breadcrumb}
        titleClassName="max-w-[17em]"
        descriptionClassName="mt-[clamp(14px,calc(20*100vw/1920),20px)] leading-[1.4283333333333]"
        // Figma: gradient layer (#000 0% -> #000, layer opacity 70%) over the banner's #000000 40% fill
        overlayClassName="bg-[linear-gradient(180deg,rgba(0,0,0,0)_32.19%,rgba(0,0,0,0.7)_86.13%),linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4))]"
      />
      <Introduction
        title={introduction.title}
        paragraphs={introduction.paragraphs}
        image={introduction.image}
        imageAlt={introduction.title}
      />
      {/* <ProjectsSec
        data={ProjectsData}
        titleClassName="heroTitle !tracking-normal text-black"
        headingClassName="667px"
        showDivider={false}
        bottomDivider
      /> */}
      <Projects title={projects.title} items={projects.items} link={projects.link} />
      <div className="container">
        <hr className="border-black/10" />
      </div>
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
