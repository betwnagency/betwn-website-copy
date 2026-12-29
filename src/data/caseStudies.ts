// Case studies: one entry per client. Each entry powers
//  - a tile + preview in the "Selected work" section on the homepage
//  - its own page at /work/<slug>
// DRAFT COPY: industries, scope and outcomes are written as placeholders.
// Replace them with the real project details (and add real metrics) before launch.
// `logo` / images are paths inside /public. Leave `logo` empty to show the name as a wordmark.

export type Tag = { label: string; bg: string; fg: string };
export const TAGS: Record<string, Tag> = {
  product: { label: "Product design", bg: "rgb(230,240,234)", fg: "rgb(19,77,47)" },
  branding: { label: "Brand identity", bg: "rgb(239,230,240)", fg: "rgb(77,19,73)" },
  web: { label: "Website design", bg: "rgb(230,236,248)", fg: "rgb(30,58,138)" },
  dev: { label: "Web development", bg: "rgb(248,240,226)", fg: "rgb(120,72,10)" },
  system: { label: "Design System", bg: "rgb(236,236,236)", fg: "rgb(40,40,40)" },
  motion: { label: "Motion design", bg: "rgb(248,230,230)", fg: "rgb(130,30,30)" },
};

export type Stack = "framer" | "figma" | "webflow" | "nextjs";
export const STACK: Record<Stack, { src: string; alt: string; w: number; h: number }> = {
  framer: { src: "/images/tools/framer.png", alt: "Framer", w: 20, h: 20 },
  figma: { src: "/images/tools/figma.png", alt: "Figma", w: 14, h: 20 },
  webflow: { src: "/images/tools/webflow.png", alt: "Webflow", w: 26, h: 16 },
  nextjs: { src: "/images/tools/nextjs.png", alt: "Next.js", w: 20, h: 20 },
};
export type CaseStudy = {
  slug: string;
  client: string;
  logo?: string;
  logoH?: number;
  /** light version for dark backgrounds (used when a plain white-out would lose detail) */
  logoWhite?: string;
  industry: string;
  year: string;
  tags: (keyof typeof TAGS)[];
  title: string;     // headline on the homepage preview and the case study page
  summary: string;   // short paragraph under the headline
  challenge: string;
  approach: string[]; // what we did, 3 short points
  outcome: string;
  image: string;     // preview image
  /** looping launch film (public/videos/<film>.mp4 + -poster.webp): shown as the case page hero and on cards that ask for it */
  film?: string;
  /** film shown on case cards only (not the case page hero); falls back to `film` */
  cardFilm?: string;
  /** finished cover image for cards (public/images/covers/…), shown as is with no logo on top */
  cover?: string;
  /** animated cover component instead of a still (see CaseCover) */
  coverAnim?: "closeai";
  /** false when the card/hero film has no audio (hides the sound button) */
  filmSound?: boolean;
  gallery: string[]; // 8 showcase images on the case study page (placeholders for now)
  stack: Stack[];
};

const A = "/images/case-enroute.webp";
const B = "/images/hero-dashboard.webp";

export const caseStudies: CaseStudy[] = [
  {
    slug: "lapy", client: "Lapy", logo: "/images/logos/lapy.svg", logoH: 19, industry: "B2B SaaS", year: "2026",
    tags: ["web", "branding"], stack: ["figma", "framer"],
    title: "A brand and website that made an early product read as category leader",
    summary: "We repositioned Lapy for larger buyers, rebuilt the narrative around outcomes, and launched a site the team can update without engineering.",
    challenge: "Lapy’s product had outgrown its first website. Enterprise prospects were arriving through referrals, but the site still spoke to early adopters and did little to support a procurement-led sale.",
    approach: ["Reworked the messaging hierarchy around the problems buyers report to leadership", "Built a modular page system in Framer so marketing can launch new pages in hours", "Added proof points, security information and clear routes to a sales conversation"],
    outcome: "A site that holds up in front of a buying committee, and a marketing team that ships pages on its own schedule.",
    image: A, gallery: [A, B, B, A, A, B, B, A],
  },
  {
    slug: "socialscale", client: "Socialscale", logo: "/images/logos/socialscale.svg", logoH: 18, industry: "Creator commerce", year: "2026",
    tags: ["branding", "product", "web", "motion"], stack: ["figma"],
    title: "A full rebrand that made Socialscale look as big as its ambition",
    summary: "Brand, product, website and launch film, redesigned end to end by one team. Socialscale went to market with one confident story everywhere a customer meets it.",
    challenge: "Socialscale had outgrown its first identity. The brand, the product and the website had been built at different times by different hands, and it showed the moment a buyer compared them.",
    approach: ["Rebuilt the brand from the logo up: type, colour, voice and a motion language to match", "Redesigned the product experience on the new system, starting with onboarding", "Designed a new website and a launch film that put the product front and centre"],
    outcome: "One brand, one product, one story, launched together and ready for the next stage of growth.",
    image: B, film: "socialscale-film", gallery: [B, A, A, B, B, A, A, B],
  },
  {
    slug: "river", client: "River", logo: "/images/logos/river.webp", logoH: 18, industry: "Marketing AI", year: "2025",
    tags: ["web", "dev"], stack: ["figma", "webflow"], film: "motion-design-film",
    title: "Designed and built River’s 5+ page site to turn visitors into demos",
    summary: "We designed and developed River’s website end to end, turning a data-heavy product into a clear, high-energy story that drives demo requests.",
    challenge: "River’s product does a lot. The site had to make the value land in seconds and give serious buyers the depth they look for.",
    approach: ["Structured 5+ pages around the questions buyers ask first", "Designed a bold visual language with product visuals that explain at a glance", "Developed the site in Webflow with a CMS the team fully owns"],
    outcome: "A fast, credible website that does the explaining, so sales conversations start further along.",
    image: A, gallery: [A, B, A, B, A, B, A, B],
  },
  {
    slug: "aceternity", client: "Aceternity", logo: "/images/logos/icon-ceternity.webp", logoH: 24, industry: "Developer tools", year: "2025",
    tags: ["web", "motion"], stack: ["figma", "nextjs"],
    title: "Showcasing a component library to a developer audience",
    summary: "We designed pages that let the product do the talking: live, interactive components framed by just enough explanation.",
    challenge: "Developers judge a UI library in seconds. The site had to load fast, feel crafted, and get people to a component they could copy straight away.",
    approach: ["Designed browsing and search around how developers actually look for components", "Created motion guidelines so every interaction felt consistent", "Delivered production-ready specs for the Next.js build"],
    outcome: "A faster route from landing to copying a component, and a site that reflects the quality of the library itself.",
    image: B, gallery: [B, A, B, A, B, A, B, A],
  },
  {
    slug: "closeai", client: "CloseAI", logo: "/images/logos/closeai.webp", industry: "AI", year: "2025", cover: "/images/covers/closeai-v3.webp", coverAnim: "closeai",
    tags: ["product", "web"], stack: ["figma", "framer"],
    title: "Product UI and launch site for an AI-native platform",
    summary: "We designed the core product experience and the website that introduced it, so both told the same story from day one.",
    challenge: "The team needed to explain a new category of product to buyers who had seen many AI demos. Clarity mattered more than spectacle.",
    approach: ["Designed the main product surfaces with a focus on trust and control", "Turned real product screens into the centrepiece of the website", "Shipped the site in Framer with room for new launches"],
    outcome: "One coherent experience from first visit to first use, launched on the team’s timeline.",
    image: A, gallery: [A, B, B, A, A, B, B, A],
  },
  {
    slug: "ordina", client: "Ordina", logo: "/images/logos/ordina.svg", logoH: 20, industry: "Workflow software", year: "2025", cardFilm: "ordina-film", filmSound: false,
    tags: ["web"], stack: ["figma"],
    title: "A sharp 5+ page website that makes Ordina easy to buy into",
    summary: "Clean layouts, real product moments and a crisp story take visitors from “what is this?” to “book a demo” in a few scrolls.",
    challenge: "Ordina connects a lot of moving parts. The site had to make that feel simple and show enough of the product to earn the demo.",
    approach: ["Shaped the story around one idea: clear, connected workflows", "Designed 5+ pages that pair bold headlines with live product UI", "Delivered responsive layouts and components the team can keep extending"],
    outcome: "A polished website that explains the product fast and gives every visitor an obvious next step.",
    image: B, gallery: [B, A, A, B, B, A, A, B],
  },
  {
    slug: "payme", client: "Payme", logo: "/images/logos/payme.webp", industry: "Payments", year: "2025", cardFilm: "payme-film-v2", filmSound: false,
    tags: ["web", "motion"], stack: ["figma"],
    title: "A website built from scratch to make instant bank payments an easy yes",
    summary: "We took Payme from a blank page to a launch-ready website and product film that explain instant bank payments in seconds and move businesses straight to sign-up.",
    challenge: "Instant bank transfers are a better deal for businesses, but the idea is still unfamiliar. Payme needed a site that made the benefit obvious before visitors lost interest.",
    approach: ["Built the story around one promise: keep 100% of every payment", "Designed the whole site from scratch, with product-led sections on real screens", "Animated the payment flow into a launch film that shows the product working"],
    outcome: "A clear, credible first impression, on the site and in motion, that turns a new way to get paid into an easy decision.",
    image: A, gallery: [A, B, A, B, A, B, A, B],
  },
  {
    slug: "hypesonic", client: "Hypesonic", logo: "/images/logos/hypesonic.webp", logoH: 15, industry: "Media & marketing", year: "2025",
    tags: ["web", "motion"], stack: ["figma", "framer"],
    title: "A high-energy website with the structure of an enterprise brand",
    summary: "We kept Hypesonic’s bold personality while giving the site the clarity and proof that larger clients expect.",
    challenge: "The brand stood out, but the site read as a portfolio rather than a partner. Bigger clients needed to see process, scale and results.",
    approach: ["Introduced a clear service structure and case-led storytelling", "Used motion to add energy without getting in the way of reading", "Built in Framer so the team can publish new work quickly"],
    outcome: "A site that still feels like Hypesonic, now built to win larger engagements.",
    image: B, gallery: [B, A, B, A, B, A, B, A],
  },
  {
    slug: "cerno", client: "Cerno", logo: "/images/logos/cerno.svg", logoH: 26, industry: "Creative studio", year: "2024", cardFilm: "cerno-film", filmSound: false,
    tags: ["web"], stack: ["figma", "webflow"],
    title: "A cinematic website that sells Cerno before the first call",
    summary: "A 5+ page site with bold type, dark atmospheric visuals and motion that rewards every scroll. Built to make a premium first impression and turn visitors into conversations.",
    challenge: "Cerno needed a website that matched the quality of its work. Anything that felt generic would undercut its premium positioning before a visitor read a word.",
    approach: ["Art-directed a dark, cinematic look with oversized type and textured 3D imagery", "Designed 5+ pages with a clear path from first impression to enquiry", "Made every page fully responsive, with motion that feels considered, not decorative"],
    outcome: "A website that feels expensive at first glance and leads visitors straight to getting in touch.",
    image: A, gallery: [A, B, B, A, A, B, B, A],
  },
  {
    slug: "promptbar", client: "Promptbar", logo: "/images/logos/promptbar.svg", logoWhite: "/images/logos/promptbar-white.svg", logoH: 31, industry: "AI", year: "2026",
    tags: ["product", "web"], stack: ["figma", "framer"],
    title: "Onboarding and on-site experience for an AI agent widget",
    summary: "We designed how teams set up Promptbar and how their visitors meet it, from first resource upload to the on-site launcher.",
    challenge: "Setting up an AI agent involves several decisions at once. The product needed to feel simple for teams without hiding the controls they need.",
    approach: ["Designed a step-by-step onboarding for adding sources and configuring the agent", "Designed the on-site launcher and chat experience visitors interact with", "Built the marketing site to demonstrate the product in context"],
    outcome: "A setup flow teams can finish in one sitting, and an on-site experience that feels native to every website it lives on.",
    image: B, gallery: [B, A, A, B, B, A, A, B],
  },
  {
    slug: "molto", client: "Molto", logo: "/images/logos/molto.svg", logoH: 25, industry: "Consumer", year: "2024",
    tags: ["branding", "web"], stack: ["figma", "framer"],
    title: "Brand identity and website for a fast-growing consumer brand",
    summary: "We built Molto’s identity and website as one system, so every page, post and pack feels like the same brand.",
    challenge: "Molto was growing quickly across channels, and its visual identity hadn’t kept up. Each new touchpoint looked slightly different.",
    approach: ["Defined a flexible identity: type, colour, layout and voice", "Designed the website as the flagship expression of the brand", "Delivered guidelines and templates for the in-house team"],
    outcome: "A consistent brand across every channel, and the tools to keep it that way as the team grows.",
    image: A, gallery: [A, B, A, B, A, B, A, B],
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);
/** The two case studies that follow this one (wrapping round at the end). */
export const nextCases = (slug: string, n = 2) => {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return Array.from({ length: n }, (_, k) => caseStudies[(i + 1 + k) % caseStudies.length]);
};
