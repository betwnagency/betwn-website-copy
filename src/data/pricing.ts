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
    price: "$1,299",
    desc: "For brands and startups looking to launch a stellar landing page.",
    included: ["1 page website design", "Framer or Webflow development", "Up to 5 custom illustrations", "Proactive CRO implementations"],
    notIncluded: ["Website integrations", "Unlimited revisions"],
  },
  {
    name: "Microsite",
    price: "$1,899",
    desc: "For early-stage projects looking to punch above their weight.",
    popular: true,
    included: ["5 pages website design", "Framer or Webflow development", "10–15 custom illustrations", "Proactive CRO implementations"],
    notIncluded: ["Website integrations", "Unlimited revisions"],
  },
  {
    name: "Unicorn",
    price: "$3,199",
    desc: "For teams with traction that are ready to scale fast.",
    included: ["5–10 pages website design", "Framer or Webflow development", "25–30 custom illustrations", "Proactive CRO implementations", "Website integrations", "Unlimited revisions"],
    notIncluded: [],
  },
];

export const enterprise = {
  name: "Enterprise",
  desc: "For established brands needing to take it to the next level.",
  included: ["10+ pages website design", "Framer or Webflow development", "50+ custom illustrations", "Unlimited revisions", "In-depth training and support"],
};

// Starting prices for services that don't have one on the current site yet.
// DRAFT: suggested figures, confirm before launch. Also shown on each service page.
export const draftStartingPrices: Record<string, string> = {
  "design-systems": "$4,000",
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
