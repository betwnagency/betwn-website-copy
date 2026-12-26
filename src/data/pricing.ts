// Pricing page data. Edit prices here.
// Website plans and their inclusions come from the current Framer site's pricing section.
export type Plan = {
  name: string;
  price: string;          // shown after "From"
  desc: string;
  popular?: boolean;
  included: string[];
  notIncluded: string[];
};

export const websitePlans: Plan[] = [
  {
    name: "Landing Page",
    price: "$1,999",
    desc: "For brands and startups looking to launch a stellar landing page.",
    included: ["1 page website design", "Framer or Webflow development", "Up to 5 custom illustrations", "Proactive CRO implementations"],
    notIncluded: ["Website integrations", "Unlimited revisions"],
  },
  {
    name: "Microsite",
    price: "$4,499",
    desc: "For early-stage projects looking to punch above their weight.",
    popular: true,
    included: ["5–10 pages website design", "Framer or Webflow development", "10–15 custom illustrations", "Proactive CRO implementations"],
    notIncluded: ["Website integrations", "Unlimited revisions"],
  },
  {
    name: "Unicorn",
    price: "$7,999",
    desc: "For teams with traction that are ready to scale fast.",
    included: ["10+ pages website design", "Framer or Webflow development", "10–15 custom illustrations", "Proactive CRO implementations"],
    notIncluded: ["Website integrations", "Unlimited revisions"],
  },
];

// DRAFT tiers for the other tabs: suggested scope and prices based on each service's
// starting price. Confirm before launch.
export const productPlans: Plan[] = [
  { name: "Feature sprint", price: "$3,000", desc: "For one new feature or flow, designed and ready to build.",
    included: ["One core user flow", "Up to 10 screens", "Clickable prototype", "Dev-ready Figma handoff"], notIncluded: ["Component library", "Usability testing"] },
  { name: "MVP", price: "$6,500", desc: "For teams taking a first version of their product to market.", popular: true,
    included: ["Onboarding and core flows", "Up to 30 screens", "Component library", "Clickable prototype", "Dev-ready Figma handoff"], notIncluded: ["Usability testing"] },
  { name: "Scale", price: "$12,000", desc: "For products with traction that need a full redesign.",
    included: ["Full product redesign", "Design system with tokens", "Usability testing", "Dev handoff and QA", "Unlimited revisions"], notIncluded: [] },
];

export const motionPlans: Plan[] = [
  { name: "Product animation", price: "$1,500", desc: "For a short loop or UI animation for your site or socials.",
    included: ["Up to 30 seconds", "Storyboard", "Exports for web and social"], notIncluded: ["Script and voiceover", "Interactive (Rive) animation"] },
  { name: "Launch video", price: "$3,000", desc: "For a product launch or explainer that tells the full story.", popular: true,
    included: ["60–90 second video", "Script and storyboard", "Music and sound design", "Exports for every channel"], notIncluded: ["Interactive (Rive) animation"] },
  { name: "Motion system", price: "$5,500", desc: "For brands that want motion across their site and product.",
    included: ["Interactive Rive animations", "Library of reusable loops", "Motion guidelines", "Launch video included", "Unlimited revisions"], notIncluded: [] },
];

export const devPlans: Plan[] = [
  { name: "Custom site", price: "$3,500", desc: "For a fast marketing site in Next.js or Astro.",
    included: ["Up to 5 pages", "Next.js or Astro build", "Headless CMS", "SEO and analytics setup"], notIncluded: ["Custom features", "Third-party integrations"] },
  { name: "Platform", price: "$7,500", desc: "For sites that need custom features and integrations.", popular: true,
    included: ["Up to 15 pages", "Headless CMS", "Custom features", "CRM and tool integrations", "SEO and analytics setup"], notIncluded: ["Logged-in areas"] },
  { name: "Web app", price: "$14,000", desc: "For logged-in products and complex builds.",
    included: ["Logged-in areas and auth", "Complex integrations", "Custom features", "Performance and QA", "Handover docs for your team"], notIncluded: [] },
];

// DRAFT tiers for Illustrations & Pitch decks (tab starts "From $3,000" per the Figma design). Confirm before launch.
export const illustrationPlans: Plan[] = [
  { name: "Illustration set", price: "$3,000", desc: "For a set of custom illustrations for your site or product.",
    included: ["Up to 10 custom illustrations", "One consistent style", "Source files"], notIncluded: ["Pitch deck design", "Animated illustrations"] },
  { name: "Pitch deck", price: "$4,500", desc: "For a fundraising or sales deck that tells your story.", popular: true,
    included: ["Up to 20 slides", "Custom illustrations and charts", "Story and structure review", "Editable Figma, Keynote or Google Slides"], notIncluded: ["Animated illustrations"] },
  { name: "Illustration library", price: "$8,000", desc: "For teams that need illustrations across site, product and decks.",
    included: ["30+ custom illustrations", "Pitch deck included", "Illustration guidelines", "Animated illustrations", "Unlimited revisions"], notIncluded: [] },
];

export const planTabs = [
  { id: "website", label: "Website", plans: websitePlans },
  { id: "product", label: "Product design", plans: productPlans },
  { id: "motion", label: "Motion design", plans: motionPlans },
  { id: "illustrations", label: "Illustrations & Pitch decks", plans: illustrationPlans },
];

export const enterprise = {
  name: "Enterprise",
  desc: "For established brands needing to take it to the next level, across any service.",
  included: ["Website, product and motion in one team", "10+ pages or a full product", "50+ custom illustrations", "Unlimited revisions", "In-depth training and support"],
};

// Starting prices for services that don't have one on the current site yet.
// DRAFT: suggested figures, confirm before launch. Also shown on each service page.
export const draftStartingPrices: Record<string, string> = {
  "brand-identity": "$3,000",
  "framer-development": "$1,000",
  "webflow-development": "$1,500",
  "astro-development": "$2,000",
  "nextjs-development": "$3,500",
  "website-migrations": "$1,500",
  "cms-integrations": "$800",
};

export const pricingFaqs = [
  { q: "Why are prices shown as “from”?", a: ["Each price is where a typical project starts. After a short call we send a fixed quote for your exact scope, so you know the full cost before any work begins."] },
  { q: "What changes the final price?", a: ["Mainly the number of pages or screens, how much custom illustration or motion you need, integrations, and how fast you need it. Content-heavy or multi-team projects usually need more time for structure and handover."] },
  { q: "Can we combine services?", a: ["Yes. Most clients combine design and development, and many add illustrations or motion. We scope everything together in one quote with one team."] },
  { q: "Do you work on a monthly basis?", a: ["Yes. If you have a steady stream of work, a monthly retainer gives you a dedicated team for design and development. We scope the monthly capacity with you on a call."] },
  { q: "Do you offer pricing for agencies?", a: ["Yes. Agencies can bring us in under their own brand. See the Partners page for how white-label projects work."] },
];
