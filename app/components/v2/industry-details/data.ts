// Industry details page (Retail & Fashion) — content extracted from the Figma frame.
// Header and footer are excluded (shared layout).
// Asset file names are temporary placeholders; replace them with the final file names.
const assetRoot = "/assets/img/industry-details";

export const industryDetails = {
  slug: "retail-fashion-lighting-solutions",
  hero: {
    title: "Retail & Fashion Lighting Solutions",
    description:
      "We create tailored lighting solutions for UAE boutiques, malls, showrooms, and fashion stores, balancing ambience, function, and design.",
    image: `${assetRoot}/hero.jpg`,
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Retail & Fashion Lighting" },
    ],
  },

  introduction: {
    title: "Lighting for Fashion Retail",
    paragraphs: [
      "Lighting plays an important role in shaping the atmosphere and shopping experience across retail environments. From boutiques and malls to showrooms, fitting rooms and display areas, the right lighting creates inviting, flattering and memorable environments.",
      "At Microlights, we design tailored lighting solutions that complement the brand identity of each store while supporting its commercial requirements. Our approach combines ambient, accent, task and decorative lighting to create balanced illumination that enhances interiors and highlights key product displays.",
    ],
    image: `${assetRoot}/introduction.jpg`,
  },

  projects: {
    title: "Retail & fashion projects we've delivered",
    prevIcon: `${assetRoot}/slider-prev.svg`,
    nextIcon: `${assetRoot}/slider-next.svg`,
    items: [
      {
        title: "Dr Vranjes",
        industry: "Retail",
        scope: "Interior Lighting",
        image: `${assetRoot}/project-1.jpg`,
        icon: `${assetRoot}/arrow-up-right.svg`,
      },
      {
        title: "Boots",
        industry: "Retail",
        scope: "Interior Lighting",
        image: `${assetRoot}/project-2.jpg`,
        icon: `${assetRoot}/arrow-up-right.svg`,
      },
      {
        title: "American Eagle , Dubai Mall",
        industry: "Retail",
        scope: "Interior Lighting",
        image: `${assetRoot}/project-3.jpg`,
        icon: `${assetRoot}/arrow-up-right.svg`,
      },
    ],
    link: {
      label: "view all projects",
      href: "/projects",
      icon: `${assetRoot}/arrow-up-right.svg`,
    },
  },

  faq: {
    title: "Retail Lighting Common Questions",
    description: "Anything not covered here, our team will answer the same day.",
    link: {
      label: "Still have a question? Talk to us",
      href: "/contact-us",
      icon: `${assetRoot}/arrow-up-right.svg`,
    },
    items: [
      {
        question: "What colour temperature suits a boutique?",
        answer:
          "3000K–4000K usually works well, creating an inviting atmosphere while keeping fabrics and colours looking true.",
      },
      {
        question: "Can you match lighting across stores?",
        answer: "Yes. We can create a consistent lighting approach across locations while accounting for each store’s layout, finishes, and local requirements.",
      },
      {
        question: "How do you highlight displays across zones?",
        answer: "We combine ambient and accent lighting, selecting beam angles and colour quality to draw attention to key products without making the space feel uneven.",
      },
      {
        question: "Do you supply for new fit-outs?",
        answer: "Yes. We can work with your design and project teams during a new fit-out to recommend and supply lighting suited to the approved brief.",
      },
      {
        question: "Can you work to an existing brand specification?",
        answer: "Yes. Share the brand guidelines or existing specification and we can recommend lighting that supports the intended look and performance.",
      },
    ],
  },

  callToAction: {
    title: "Planning a Retail Project?",
    description:
      "Let’s create a lighting solution that brings your space, brand, and shopper experience together.",
    link: {
      label: "Talk To Us",
      href: "/contact-us",
      icon: `${assetRoot}/arrow-up-right.svg`,
    },
    image: `${assetRoot}/cta-background.jpg`,
  },
};

export default industryDetails;
