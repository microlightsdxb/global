// Contact page (v2 staging) — content extracted from the Figma frame.
// Header and footer are excluded (shared layout).
// Image file names are temporary placeholders; replace them with the final file names.
const assetRoot = "/assets/img/contact-v2";

export const contactPage = {
  hero: {
    title: "Let's Talk About Your Project",
    description:
      "Tell us about your requirements, and vision. Our team will help shape the right lighting solution from concept to completion.",
    image: `${assetRoot}/hero.png`,
    breadcrumb: [{ label: "Home", href: "/" }, { label: "Contact Us" }],
  },

  reachUs: {
    title: "Reach us Directly",
    description:
      "Have a quick question? Get in touch with our team directly for guidance and support.",
    offices: [
      {
        name: "Headquarters",
        label: "Dubai",
        mapTitle: "MICROLIGHTS LIGHTING\nL.L.C",
        mapAddress:
          "Al Kuthban Bldg - Sheikh Zayed\nRd - Al Qouz Ind.first - Al Quoz -\nDubai - United Arab Emirates",
        mapRating: "4.5",
        mapReviewCount: "13",
        address: [
          "Al Kuthban Building Offices 106 and 107 P.O. Box 213893 Sheikh Zayed Road Dubai, UAE",
          // "Offices 106 & 107, Sheikh Zayed Road,",
          // "Dubai, UAE",
        ],
        tel: "+971 4 328 5488",
        mob: "+971 56 171 3002",
        email: "info@microlightsgroup.ae",
        // Embed link from the live contact page (admin panel)
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.546328771785!2d55.2265714!3d25.151024300000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69878e1087ef%3A0xd473f7cfcc77524a!2sMICROLIGHTS%20LIGHTING%20L.L.C!5e0!3m2!1sen!2sin!4v1751518965924!5m2!1sen!2sin",
      },
      {
        name: "Logistics centre",
        label: "Dubai",
        mapTitle: "Microlights Lighting\nWarehouse",
        mapAddress:
          "Belhasa industrial warehouses -\nAl Qouz Ind.third - Al Quoz -\nDubai - United Arab Emirates",
        mapRating: "4.3",
        mapReviewCount: "3",
        address: ["Unit 6A Belhasa Trading Estate Al Quoz 3,", "Dubai, UAE."],
        tel: "+971 4 345 2031",
        mob: "+971 50 551 6449",
        email: "info@microlightsgroup.ae",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.2505312927874!2d55.221618199999995!3d25.127219499999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6993b35536f9%3A0x34a69dde10268a17!2sMicrolights%20Lighting%20Warehouse!5e0!3m2!1sen!2sin!4v1751519050816!5m2!1sen!2sin",
      },
    ],
  },

  briefForm: {
    title: "Send Us a Brief",
    fields: [
      { name: "name", label: "Name *", type: "text" },
      { name: "email", label: "Email *", type: "email" },
      { name: "phone", label: "Phone / WhatsApp *", type: "tel" },
      { name: "company", label: "Company", type: "text" },
      { name: "message", label: "Message", type: "textarea" },
    ],
    submitLabel: "Send",
  },

  callToAction: {
    title: "",
    description:
      "Have questions about your project? Our team is here to discuss your requirements and explore the right lighting approach.",
    link: { label: "Talk To Us", href: "/contact-us" },
    image: `${assetRoot}/cta-background.jpg`,
  },
};

export default contactPage;
