import Hero from "@/app/components/v2/industry/sections/Hero";
import ProjectCallout from "@/app/components/v2/industry/sections/ProjectCallout";
import ReachUs from "./sections/ReachUs";
import { contactPage } from "./data";

export default function ContactPage() {
  const { hero, reachUs, briefForm, callToAction } = contactPage;
  return (
    <main>
      <Hero
        title={hero.title}
        description={hero.description}
        image={hero.image}
        imageAlt={hero.title}
        breadcrumb={hero.breadcrumb}
        titleClassName="max-w-[8em] !tracking-normal"
        descriptionWidthClassName="max-w-[650px]"
        heightClassName="h-[clamp(420px,calc(471*100vw/1920),471px)] min-h-[420px]"
        imageWidth={1531}
        imageHeight={467}
        overlayClassName=""
      />
      <ReachUs
        title={reachUs.title}
        description={reachUs.description}
        offices={reachUs.offices}
        form={briefForm}
      />
      <div className="container" aria-hidden="true">
        <hr className="translate-y-[clamp(32px,calc(64*100vw/1920),64px)] border-0 border-t border-black/35" />
      </div>
      {/* <ProjectCallout
        title={callToAction.title}
        description={callToAction.description}
        link={callToAction.link}
        image={callToAction.image}
        imageAlt={callToAction.title}
        descriptionClassName="max-w-[800px]"
      /> */}
    </main>
  );
}
