const assetRoot = "/assets/img/industry";

export const industryPage = {
  hero: {
    title: "Lighting solutions for every environment",
    description:
      "Microlights delivers lighting solutions that enhance experiences, improve functionality, and bring architectural visions to life.",
    image: `${assetRoot}/industry-hero.jpg`,
    breadcrumb: [{ label: "Home", href: "/" }, { label: "Industries" }],
  },
  introduction: {
    title: "Smart Lighting for Every Industry",
    description:
      "At Microlights, we understand that lighting requirements differ across industries. Whether creating inviting retail environments.",
  },
  industries: [
    {
      title: "Retail & Fashion",
      slug: "retail-fashion-lighting-solutions",
      description:
        "Create compelling retail experiences with lighting that enhances merchandise, highlights architectural details, and strengthens brand identity.",
      linkLabel: "Explore Retail & Fashion",
      image: `${assetRoot}/retail-fashion.jpg`,
    },
    {
      title: "Commercial",
      description:
        "Enhance offices and commercial environments with lighting that supports productivity, visual comfort, and architectural character.",
      linkLabel: "Explore Commercial",
      image: `${assetRoot}/commercial1.jpg`,
    },
    {
      title: "Industrial & Warehouse",
      description:
        "Support safer, more efficient operations with dependable lighting engineered for demanding industrial environments.",
      linkLabel: "Explore Industrial",
      image: `${assetRoot}/industrial-warehouse.jpg`,
    },
    {
      title: "F&B and Hospitality",
      description:
        "Create welcoming, distinctive destinations with lighting that elevates guest comfort and reinforces the character of each property.",
      linkLabel: "Explore F&B and Hospitality",
      image: `${assetRoot}/hospitality.avif`,
    },
    {
      title: "Residential",
      description:
        "Bring homes to life with layered lighting that balances comfort, functionality, and personal style.",
      linkLabel: "Explore Residential",
      image: `${assetRoot}/residential1.jpg`,
    },
    {
      title: "Healthcare",
      description:
        "We deliver reliable, energy-efficient lighting solutions for healthcare environments, creating comfortable, safe, and well-lit spaces.",
      linkLabel: "Explore Healthcare",
      image: `${assetRoot}/healthcare.jpg`,
    },
  ],
  process: {
    title: "From lighting vision to lasting impact",
    steps: [
      {
        title: "Understand",
        description:
          "We assess the project's needs, environment, and design objectives.",
      },
      {
        title: "Design",
        description:
          "We develop lighting concepts that balance visual appeal and technical performance.",
      },
      {
        title: "Deliver",
        description:
          "We provide quality lighting products and value-added solutions to support project execution.",
      },
      {
        title: "Sustain",
        description:
          "We prioritize energy efficiency, durability, and responsible lighting practices.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Anything not covered here, our team will answer the same day.",
    contactLinkLabel: "Still have a question? Talk to us",
    items: [
      {
        question: "How long does a lighting design take?",
        answer:
          "The timeline depends on the project size and complexity, but most lighting designs can be developed within 1–3 weeks, from initial brief to final design.",
      },
      {
        question: "Do you work from architects’ drawings?",
        answer:
          "Yes. We can review architectural drawings and use them to develop a lighting layout that fits the space, design intent, and project requirements.",
      },
      {
        question: "Can you match an existing specification?",
        answer:
          "Yes. Share the existing fixture schedule or specification and we can help identify suitable matching products or alternatives.",
      },
      {
        question: "Do you handle installation as well?",
        answer:
          "We can coordinate with your project team and advise on product selection and installation requirements. The exact support depends on the project scope.",
      },
      {
        question: "What does a design package include?",
        answer:
          "A typical package can include lighting layouts, product recommendations, lighting calculations, and guidance on controls, tailored to the project brief.",
      },
    ],
  },
  projectCallout: {
    title: "Have a Project in Mind?",
    description:
      "Send us the drawings, the brief, or just the idea. Our team comes back within one working day with a specification and an indicative cost.",
    linkLabel: "Talk To Us",
    // Same venue as the Figma callout photo; swap in the exported project-callout.jpg when available
    image: `${assetRoot}/call-out.jpg`,
  },
};

export default industryPage;
