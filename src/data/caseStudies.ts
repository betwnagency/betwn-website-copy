// Case studies: one entry per client. Each entry powers
//  - a tile + preview in the "Selected work" section on the homepage
//  - its own page at /work/<slug>
// DRAFT COPY: industries, scope and outcomes are written as placeholders.
// Replace them with the real project details (and add real metrics) before launch.
// `logo` / images are paths inside /public. Leave `logo` empty to show the name as a wordmark.

export type Tag = { label: string; bg: string; fg: string };
export const TAGS: Record<string, Tag> = {
  product: { label: "Product Design", bg: "rgb(230,240,234)", fg: "rgb(19,77,47)" },
  branding: { label: "Brand", bg: "rgb(239,230,240)", fg: "rgb(77,19,73)" },
  web: { label: "Website", bg: "rgb(230,236,248)", fg: "rgb(30,58,138)" },
  dev: { label: "Development", bg: "rgb(248,240,226)", fg: "rgb(120,72,10)" },
  system: { label: "Design System", bg: "rgb(236,236,236)", fg: "rgb(40,40,40)" },
  motion: { label: "Motion", bg: "rgb(248,230,230)", fg: "rgb(130,30,30)" },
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
    tags: ["product", "system"], stack: ["figma"],
    title: "Redesigning onboarding for a social commerce platform",
    summary: "We rebuilt the first-run experience so brands and creators reach their first campaign faster, with fewer drop-offs along the way.",
    challenge: "New accounts were stalling between sign-up and their first live campaign. The flow asked for too much up front and gave little sense of progress.",
    approach: ["Mapped every step of activation and removed what could wait until later", "Designed a guided setup that adapts to brands and creators separately", "Documented the patterns as reusable components for the product team"],
    outcome: "A shorter, clearer path to first value, built on components the team can reuse across the product.",
    image: B, film: "socialscale-film", gallery: [B, A, A, B, B, A, A, B],
  },
  {
    slug: "river", client: "River", logo: "/images/logos/river.webp", logoH: 18, industry: "Fintech", year: "2025",
    tags: ["web", "dev"], stack: ["figma", "webflow"], film: "motion-design-film",
    title: "A marketing site built to earn trust in a regulated market",
    summary: "We designed and developed River’s site to explain a complex product plainly and give compliance-minded buyers the detail they look for.",
    challenge: "River sells into teams that read the fine print. The previous site was light on detail and heavy on claims, which slowed down serious evaluations.",
    approach: ["Structured product pages around use cases, with depth available on demand", "Designed a calm, data-forward visual language that signals reliability", "Built in Webflow with a CMS the team fully owns"],
    outcome: "A site that answers the questions buyers used to raise on calls, so sales conversations start further along.",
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
    slug: "closeai", client: "CloseAI", logo: "/images/logos/closeai.webp", industry: "AI", year: "2025", cover: "/images/covers/closeai-v2.webp",
    tags: ["product", "web"], stack: ["figma", "framer"],
    title: "Product UI and launch site for an AI-native platform",
    summary: "We designed the core product experience and the website that introduced it, so both told the same story from day one.",
    challenge: "The team needed to explain a new category of product to buyers who had seen many AI demos. Clarity mattered more than spectacle.",
    approach: ["Designed the main product surfaces with a focus on trust and control", "Turned real product screens into the centrepiece of the website", "Shipped the site in Framer with room for new launches"],
    outcome: "One coherent experience from first visit to first use, launched on the team’s timeline.",
    image: A, gallery: [A, B, B, A, A, B, B, A],
  },
  {
    slug: "ordina", client: "Ordina", logo: "/images/logos/ordina.svg", logoH: 20, industry: "Operations software", year: "2025", cardFilm: "ordina-film", filmSound: false,
    tags: ["product", "system"], stack: ["figma"],
    title: "A design system that let a growing product team move in step",
    summary: "We audited Ordina’s product, consolidated its patterns and delivered a design system that designers and engineers both adopted.",
    challenge: "Several teams were shipping features in parallel, and the product had drifted into inconsistent patterns that slowed every review.",
    approach: ["Audited the live product and consolidated duplicate components", "Defined tokens, components and usage guidance in Figma", "Ran handoff sessions with engineering to align on implementation"],
    outcome: "Fewer one-off decisions, quicker reviews, and a product that looks like one team built it.",
    image: B, gallery: [B, A, A, B, B, A, A, B],
  },
  {
    slug: "payme", client: "Payme", logo: "/images/logos/payme.webp", industry: "Payments", year: "2025", cardFilm: "payme-film-v2", filmSound: false,
    tags: ["product"], stack: ["figma"],
    title: "Simplifying payments onboarding and the everyday dashboard",
    summary: "We redesigned onboarding and the core dashboard so businesses can get paid sooner and understand their money at a glance.",
    challenge: "Verification and setup steps were necessary but confusing, and the dashboard buried the numbers customers checked most often.",
    approach: ["Reordered onboarding so required steps feel guided rather than bureaucratic", "Brought balances, payouts and alerts to the top of the dashboard", "Designed clear empty, error and pending states throughout"],
    outcome: "A calmer, clearer product for the moments that matter most to a business: getting set up and getting paid.",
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
    slug: "cerno", client: "Cerno", logo: "/images/logos/cerno.svg", logoH: 26, industry: "Data & analytics", year: "2024", cardFilm: "cerno-film", filmSound: false,
    tags: ["product", "web"], stack: ["figma", "webflow"],
    title: "Making complex analytics feel simple to read",
    summary: "We designed dashboards and a supporting website that turn dense data into views people can act on.",
    challenge: "Cerno’s data was powerful but hard to interpret. Customers exported to spreadsheets instead of using the product.",
    approach: ["Designed dashboards around the questions customers ask most", "Created a chart and table system that stays legible at any density", "Rebuilt the website to show the product working with real scenarios"],
    outcome: "A product people can read in seconds, and a website that shows it.",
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
