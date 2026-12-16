// Services tabs. Names, tools and prices come from the Framer file; edit freely.
export type Service = {
  tab: string;
  heading: string;
  tools: { name: string; icon?: string }[];
  page: string; // service page at /services/<page>
  body: string;
  price: string;
  image: string;
};

export const services: Service[] = [
  {
    tab: "Web design", page: "website-design", heading: "Website Design in",
    tools: [{ name: "Figma", icon: "/images/tools/figma.png" }, { name: "Miro", icon: "/images/tools/miro.png" }, { name: "Next JS", icon: "/images/tools/nextjs.png" }],
    body: "Marketing websites that explain what you do in seconds and turn visitors into booked calls — from wireframes to pixel-perfect, responsive designs.",
    price: "$2,000", image: "/images/case-enroute.webp",
  },
  {
    tab: "Product Design", page: "product-design", heading: "Product Design in",
    tools: [{ name: "Figma", icon: "/images/tools/figma.png" }],
    body: "Flows, dashboards and design systems for SaaS and AI products — designed around real user journeys so your team can ship features faster.",
    price: "$3,000", image: "/images/hero-dashboard.webp",
  },
  {
    tab: "Web Development", page: "web-development", heading: "Web Development in",
    tools: [{ name: "Webflow", icon: "/images/tools/webflow.png" }, { name: "Framer", icon: "/images/tools/framer-app.png" }],
    body: "Fast, SEO-ready builds with a CMS your team can update without a developer — animations, integrations and launch support included.",
    price: "$1,000", image: "/images/process-build.png",
  },
  {
    tab: "Illustrations & Pitch decks", page: "illustrations", heading: "Illustrations in",
    tools: [{ name: "Figma", icon: "/images/tools/figma.png" }],
    body: "Custom illustrations, product visuals, pitch decks and social assets that keep your brand consistent everywhere it shows up.",
    price: "$2,500", image: "/images/process-meeting.png",
  },
  {
    tab: "Motion Design", page: "motion-design", heading: "Motion Design in",
    tools: [{ name: "Rive", icon: "/images/tools/rive.png" }, { name: "Jitter", icon: "/images/tools/jitter.png" }, { name: "AE", icon: "/images/tools/aftereffects.png" }],
    body: "Product walkthroughs, interactive Rive animations and launch videos that show how your product works in a few seconds.",
    price: "$1,500", image: "/images/process-handoff.png",
  },
];
