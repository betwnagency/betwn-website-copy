// Content for the service pages at /services/<slug> (and the /services overview).
// DRAFT COPY — check scope, timings and checks against how you actually run each service.
// `price` is only shown where the site already lists a starting price.
import { services } from "./services";

export type Phase = { name: string; who: "you" | "us"; from: number; to: number; note: string };
export type ServicePage = {
  slug: string;
  parent?: string;         // set on sub-pages (e.g. Framer under Web development)
  name: string;            // menu / card name
  icon: string;            // lucide-static icon name
  title: string;           // hero headline
  lede: string;
  price?: string;
  tools: { name: string; icon: string }[];
  deliverables: { t: string; d: string; icon: string }[];
  timeline: { label: string; units: string[]; phases: Phase[]; note: string };
  checks: { title: string; items: { t: string; d: string }[] };
  models: { t: string; d: string; bullets: string[] }[];
  workTags: string[];      // case-study tags to show as examples
  workSlugs?: string[];    // pick exact case studies instead (in this order)
  faqs: { q: string; a: string[] }[];
};

const T = {
  figma: { name: "Figma", icon: "/images/tools/figma.png" },
  framer: { name: "Framer", icon: "/images/tools/framer-app.png" },
  webflow: { name: "Webflow", icon: "/images/tools/webflow.png" },
  next: { name: "Next.js", icon: "/images/tools/nextjs.png" },
  astro: { name: "Astro", icon: "/images/tools/astro.svg" },
  miro: { name: "Miro", icon: "/images/tools/miro.png" },
  rive: { name: "Rive", icon: "/images/tools/rive.png" },
  jitter: { name: "Jitter", icon: "/images/tools/jitter.png" },
  ae: { name: "After Effects", icon: "/images/tools/aftereffects.png" },
};
const price = (tab: string) => services.find((s) => s.tab === tab)?.price;
const W = (n: number) => Array.from({ length: n }, (_, i) => `Week ${i + 1}`);

const webChecks = {
  title: "What every page is checked for before launch",
  items: [
    { t: "Page speed", d: "Images, fonts and scripts tuned so pages load fast on any connection." },
    { t: "Accessibility", d: "Contrast, focus states, alt text and keyboard navigation checked." },
    { t: "SEO structure", d: "Clean headings, meta data, sitemap and structured data on every page." },
    { t: "Redirects", d: "Every old URL kept or redirected on a redesign, so rankings carry over." },
    { t: "Phone and tablet", d: "Every page designed and tested on each screen size, not just shrunk." },
    { t: "Tracking", d: "Analytics and conversion events set up and tested before launch." },
  ],
};

export const servicePages: ServicePage[] = [
  {
    slug: "website-design",
    name: "Website design",
    icon: "Monitor",
    title: "Website design for products that are hard to explain",
    lede: "We design marketing websites that make complex products easy to understand, trust and buy, for growth-stage and enterprise teams.",
    price: price("Web design"),
    tools: [T.figma, T.miro, T.framer, T.webflow],
    deliverables: [
      { icon: "Map", t: "Sitemap & messaging", d: "The pages you need, the order of each one and the hero message." },
      { icon: "LayoutTemplate", t: "Wireframes with real copy", d: "Structure settled in grey before any visual design." },
      { icon: "Palette", t: "Visual design", d: "Every page in high fidelity, with phone and tablet layouts." },
      { icon: "Shapes", t: "Product visuals", d: "Illustrations and product shots that explain what you do." },
      { icon: "Component", t: "Component library", d: "Reusable sections so new pages take hours, not weeks." },
      { icon: "Rocket", t: "Build-ready handoff", d: "We build it in Framer or Webflow, or hand over to your developers." },
    ],
    timeline: {
      label: "A full website in about 6 weeks, a landing page in about 2.",
      units: W(6),
      note: "Dark bars are our work, light bars are yours. Point at a step to see what happens.",
      phases: [
        { name: "Kickoff & access", who: "you", from: 1, to: 1, note: "One call on the product, audience and goals; access to analytics and the current site." },
        { name: "Discovery & sitemap", who: "us", from: 1, to: 2, note: "Product, audience, competitors and the current site, turned into a sitemap and hero message." },
        { name: "Wireframes", who: "us", from: 2, to: 3, note: "Grey pages with real copy, so structure is settled before visuals." },
        { name: "Sign-off on structure", who: "you", from: 3, to: 3, note: "You approve pages, order and copy in grey." },
        { name: "Visual design", who: "us", from: 3, to: 5, note: "Every page in high fidelity, plus phone and tablet layouts." },
        { name: "Your notes", who: "you", from: 5, to: 5, note: "Notes on every page, collected in one shared file." },
        { name: "Build, SEO & QA", who: "us", from: 5, to: 6, note: "Built in Framer or Webflow; redirects, speed, tracking and every screen size checked." },
        { name: "Launch", who: "you", from: 6, to: 6, note: "The site goes live on your domain. The Figma file and the build are yours." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Website project", d: "A new site or redesign, scoped and priced up front.", bullets: ["Fixed scope, timeline and price", "Strategy, design and build in one team", "Handoff with a walkthrough for your team"] },
      { t: "Ongoing website design", d: "A senior design team for your site every month.", bullets: ["New pages, campaigns and experiments", "Priority turnaround", "Pause or adjust month to month"] },
    ],
    workTags: ["web"],
    faqs: [
      { q: "How long does a website project take?", a: ["Most landing pages are delivered within 2 weeks; larger websites typically take 4–6 weeks. You get a roadmap with milestones before we start."] },
      { q: "Can you redesign our existing website?", a: ["Yes. We start with what works on the current site, keep or redirect every URL, and carry over your content and SEO."] },
      { q: "Can you help with website copy?", a: ["Yes. We shape the messaging and write page structure and UX copy with you, so the design is built around real words."] },
      { q: "Will our team be able to update the website?", a: ["Yes. We build on Framer or Webflow with a CMS, so your marketing team can publish pages and content without a developer."] },
    ],
  },
  {
    slug: "product-design",
    name: "Product design",
    icon: "LayoutDashboard",
    title: "Product design for SaaS and AI teams",
    lede: "Onboarding, dashboards and core flows designed around real user journeys, handed off as components your engineers can build from.",
    price: price("Product Design"),
    tools: [T.figma, T.miro],
    deliverables: [
      { icon: "Route", t: "Journey mapping", d: "Where users drop off today, and the path we want them to take." },
      { icon: "LayoutDashboard", t: "Core flows & screens", d: "Onboarding, dashboards and the flows your product lives on." },
      { icon: "MousePointerClick", t: "Clickable prototypes", d: "Prototypes to test with users and align your team before build." },
      { icon: "Component", t: "Components & states", d: "Empty, loading, error and edge cases designed, not left to guesswork." },
      { icon: "Ruler", t: "Developer handoff", d: "Specs, tokens and annotations in the formats your engineers use." },
      { icon: "LineChart", t: "Iteration", d: "We review usage after release and refine what isn’t working." },
    ],
    timeline: {
      label: "Product work is scoped in phases; a typical first release looks like this.",
      units: ["Phase 1", "Phase 2", "Phase 3", "Phase 4"],
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Kickoff & product access", who: "you", from: 1, to: 1, note: "Walkthrough of the product, its users and the metrics that matter." },
        { name: "Audit & journey mapping", who: "us", from: 1, to: 1, note: "We map the current journeys and find where users struggle." },
        { name: "Flows & wireframes", who: "us", from: 2, to: 2, note: "New flows in low fidelity, tested against real scenarios." },
        { name: "Review", who: "you", from: 2, to: 2, note: "Your team reviews flows before visual design starts." },
        { name: "UI design & prototype", who: "us", from: 3, to: 3, note: "High-fidelity screens and a clickable prototype." },
        { name: "Handoff & build support", who: "us", from: 4, to: 4, note: "Specs and components for engineering, with us on call during build." },
      ],
    },
    checks: {
      title: "What every product screen is checked for",
      items: [
        { t: "Every state", d: "Empty, loading, error and success states designed for each screen." },
        { t: "Accessibility", d: "Contrast, focus order and readable type across the product." },
        { t: "Consistency", d: "Built from shared components, so the product feels like one team made it." },
        { t: "Responsiveness", d: "Layouts that hold up from laptop to large monitor and, where needed, mobile." },
        { t: "Build-ready specs", d: "Spacing, tokens and behaviour documented for engineering." },
        { t: "Real content", d: "Designed with real data and copy, not lorem ipsum." },
      ],
    },
    models: [
      { t: "Product project", d: "A defined piece of the product: onboarding, a dashboard, a new feature.", bullets: ["Fixed scope per phase", "Prototype and handoff included", "Ideal for a first engagement"] },
      { t: "Embedded design partner", d: "Senior product designers working inside your team each month.", bullets: ["Joins your rituals and tools", "Steady capacity for the roadmap", "Scale up or down month to month"] },
    ],
    workTags: ["product"],
    faqs: [
      { q: "Can you work with our existing product team?", a: ["Yes. We join your Slack, work in your Figma and follow your review process, alongside your PMs and engineers."] },
      { q: "Do you design for AI products?", a: ["Yes. Much of our recent work is for AI and SaaS teams, where trust, control and clear feedback matter most."] },
      { q: "Do you build the product too?", a: ["We focus on design and handoff for products, and stay on call while your engineers build."] },
    ],
  },
  {
    slug: "design-systems",
    name: "Design systems",
    icon: "Component",
    title: "Design systems your designers and engineers both use",
    lede: "We audit your product, consolidate its patterns and deliver tokens, components and guidance that keep every team shipping in step.",
    tools: [T.figma],
    deliverables: [
      { icon: "ScanSearch", t: "Product audit", d: "Every pattern in the live product, with duplicates and drift flagged." },
      { icon: "SwatchBook", t: "Design tokens", d: "Colour, type, spacing and radius as named, reusable tokens." },
      { icon: "Component", t: "Component library", d: "Variants and states in Figma, matched to how your code works." },
      { icon: "BookOpen", t: "Usage guidelines", d: "When to use what, with do’s and don’ts your team can follow." },
      { icon: "GitMerge", t: "Engineering alignment", d: "Sessions with your engineers so design and code stay in sync." },
      { icon: "Users", t: "Team rollout", d: "Walkthroughs so designers adopt the system from day one." },
    ],
    timeline: {
      label: "Design systems are scoped in phases around your product’s size.",
      units: ["Phase 1", "Phase 2", "Phase 3", "Phase 4"],
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Access & priorities", who: "you", from: 1, to: 1, note: "Access to the product, Figma and codebase; the areas that hurt most." },
        { name: "Audit", who: "us", from: 1, to: 1, note: "We inventory every pattern and find duplicates and drift." },
        { name: "Tokens & foundations", who: "us", from: 2, to: 2, note: "Colour, type, spacing and layout defined as tokens." },
        { name: "Components", who: "us", from: 2, to: 3, note: "Components with variants and states, matched to your code." },
        { name: "Review with engineering", who: "you", from: 3, to: 3, note: "Your engineers review naming and behaviour before rollout." },
        { name: "Guidelines & rollout", who: "us", from: 4, to: 4, note: "Documentation and walkthroughs for your team." },
      ],
    },
    checks: {
      title: "What the system is checked for before rollout",
      items: [
        { t: "Token coverage", d: "Every colour, size and space in the UI comes from a token." },
        { t: "Accessible defaults", d: "Contrast and focus states built into the components themselves." },
        { t: "Code parity", d: "Component names and props match what engineering ships." },
        { t: "Real screens", d: "Tested by rebuilding key product screens from the system." },
        { t: "Documentation", d: "Usage notes for every component, written for your team." },
        { t: "Ownership", d: "A clear plan for who maintains the system after handoff." },
      ],
    },
    models: [
      { t: "System build", d: "A new or rebuilt design system, delivered as a project.", bullets: ["Audit, tokens, components and docs", "Fixed scope per phase", "Rollout sessions included"] },
      { t: "System upkeep", d: "Ongoing support as your product and team grow.", bullets: ["New components as features ship", "Reviews to keep teams consistent", "Adjust month to month"] },
    ],
    workTags: ["system"],
    faqs: [
      { q: "Do we need a design system yet?", a: ["If several people design or build your product and reviews keep catching inconsistencies, a lightweight system usually pays for itself quickly."] },
      { q: "Can you work from our existing components?", a: ["Yes. We start from what you have, keep what works and consolidate the rest."] },
    ],
  },
  {
    slug: "brand-identity",
    name: "Brand identity",
    icon: "PenTool",
    title: "Brand identity that carries through every touchpoint",
    lede: "We shape your identity and carry it through the website and product, so everything launches as one consistent brand.",
    tools: [T.figma],
    deliverables: [
      { icon: "Compass", t: "Positioning", d: "What you stand for and how you sound, in words your team can use." },
      { icon: "PenTool", t: "Logo & wordmark", d: "A mark that works from favicon to billboard." },
      { icon: "Palette", t: "Colour & type", d: "A palette and type system built for screens first." },
      { icon: "Shapes", t: "Visual language", d: "Layout, imagery and illustration style that make you recognisable." },
      { icon: "BookOpen", t: "Brand guidelines", d: "Clear rules and templates so the brand stays consistent." },
      { icon: "Monitor", t: "Brand in use", d: "Website, social and deck templates showing the brand at work." },
    ],
    timeline: {
      label: "Brand projects are scoped in phases, often alongside a new website.",
      units: ["Phase 1", "Phase 2", "Phase 3", "Phase 4"],
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Kickoff & workshop", who: "you", from: 1, to: 1, note: "A workshop on your audience, ambitions and competitors." },
        { name: "Positioning & moodboards", who: "us", from: 1, to: 2, note: "Positioning, voice and two visual directions to choose from." },
        { name: "Choose a direction", who: "you", from: 2, to: 2, note: "You pick the direction we develop." },
        { name: "Identity design", who: "us", from: 3, to: 3, note: "Logo, colour, type and visual language, refined together." },
        { name: "Guidelines & templates", who: "us", from: 4, to: 4, note: "Guidelines and templates your team can use straight away." },
      ],
    },
    checks: {
      title: "What the identity is checked for",
      items: [
        { t: "Small sizes", d: "The mark holds up as a favicon and app icon." },
        { t: "Contrast", d: "Colour combinations pass accessibility on screen." },
        { t: "Dark & light", d: "Works on dark and light backgrounds alike." },
        { t: "Real layouts", d: "Tested on the website, decks and social, not just a moodboard." },
        { t: "File formats", d: "Every asset exported in the formats you’ll need." },
        { t: "Clear rules", d: "Guidelines your team can follow without us." },
      ],
    },
    models: [
      { t: "Identity project", d: "A new identity or rebrand, scoped and priced up front.", bullets: ["Workshop, identity and guidelines", "Two directions to choose from", "All source files handed over"] },
      { t: "Brand + website", d: "Identity and website designed as one system.", bullets: ["One team, one launch", "Brand tested on real pages", "Most efficient when both are needed"] },
    ],
    workTags: ["branding"],
    faqs: [
      { q: "Can you rebrand without starting from scratch?", a: ["Yes. Many projects are a refresh: we keep the equity in your current brand and fix what holds it back."] },
      { q: "Do you design the website too?", a: ["Yes, and it’s often the best way to launch a brand: designed together, so the identity is tested on real pages."] },
    ],
  },
  {
    slug: "web-development",
    name: "Web development",
    icon: "CodeXml",
    title: "Framer, Webflow and Next.js builds your team can run",
    lede: "Fast, SEO-ready websites with a CMS your team can update without a developer, plus the animations and integrations to match the design.",
    price: price("Web Development"),
    tools: [T.framer, T.webflow, T.next],
    deliverables: [
      { icon: "FramerLine", t: "Framer builds", d: "Pixel-accurate sites with native animation and an easy CMS." },
      { icon: "WebflowLine", t: "Webflow builds", d: "Structured CMS collections for content-heavy and multi-team sites." },
      { icon: "NextLine", t: "Custom Next.js", d: "When you need full control, custom logic or your own stack." },
      { icon: "Puzzle", t: "Integrations", d: "Forms, CRM, analytics, booking and the tools your team already uses." },
      { icon: "Gauge", t: "Performance & SEO", d: "Speed, meta data, sitemaps and redirects handled before launch." },
      { icon: "GraduationCap", t: "Team handover", d: "A walkthrough so your team can publish on its own." },
    ],
    timeline: {
      label: "A typical build from approved designs takes about 4 weeks.",
      units: W(4),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Designs & access", who: "you", from: 1, to: 1, note: "Approved designs, domain and tool access." },
        { name: "Build pages & CMS", who: "us", from: 1, to: 3, note: "Pages, components and CMS collections built to the design." },
        { name: "Integrations & animation", who: "us", from: 2, to: 3, note: "Forms, CRM, analytics and the interactions in the design." },
        { name: "Review on staging", who: "you", from: 3, to: 3, note: "You review the live staging site on every device." },
        { name: "SEO, QA & launch", who: "us", from: 4, to: 4, note: "Redirects, speed, tracking and final checks, then launch." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Build project", d: "We build from our designs or yours.", bullets: ["Fixed scope and price", "Framer, Webflow or Next.js", "CMS walkthrough included"] },
      { t: "Ongoing development", d: "A developer on call for new pages and features.", bullets: ["New pages and experiments", "Performance and SEO upkeep", "Adjust month to month"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "Framer, Webflow or Next.js?", a: ["Framer for design-led marketing sites that change often; Webflow for content-heavy sites with many editors; Next.js when you need custom logic or your own stack. We’ll recommend one on the first call."] },
      { q: "Can you build from our designs?", a: ["Yes. We build from your Figma files and flag anything that needs a design decision along the way."] },
      { q: "Can you migrate our existing site?", a: ["Yes. We move content and keep or redirect every URL, so you don’t lose rankings."] },
    ],
  },
  // ---- Development: one page per platform / job (they sit under "Web development")
  {
    slug: "framer-development",
    parent: "web-development",
    name: "Framer",
    icon: "FramerLine",
    title: "Framer websites that your marketing team can run",
    lede: "We build design-led marketing sites in Framer: smooth animation, a CMS your team can edit, and pages you can publish without waiting on a developer.",
    tools: [T.figma, T.framer],
    deliverables: [
      { icon: "LayoutTemplate", t: "Pixel-accurate build", d: "Every page built to the design, on every screen size." },
      { icon: "Database", t: "Framer CMS", d: "Collections for blog posts, case studies, careers and changelogs." },
      { icon: "Component", t: "Reusable sections", d: "Components with variants so new pages are quick to put together." },
      { icon: "Sparkles", t: "Animation", d: "Scroll, hover and page transitions built natively in Framer." },
      { icon: "Gauge", t: "Speed & SEO", d: "Meta data, sitemap, redirects and image sizes handled before launch." },
      { icon: "GraduationCap", t: "Team handover", d: "A walkthrough so your team can edit and publish on its own." },
    ],
    timeline: {
      label: "A typical Framer build from approved designs takes 2–4 weeks.",
      units: W(4),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Designs & access", who: "you", from: 1, to: 1, note: "Approved designs, domain and workspace access." },
        { name: "Build pages & components", who: "us", from: 1, to: 2, note: "Pages and reusable components built to the design." },
        { name: "CMS & animation", who: "us", from: 2, to: 3, note: "CMS collections, interactions and page transitions." },
        { name: "Review on staging", who: "you", from: 3, to: 3, note: "You review the staging link on every device." },
        { name: "SEO, QA & launch", who: "us", from: 4, to: 4, note: "Redirects, speed, tracking and final checks, then launch." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Framer build", d: "A new Framer site or a redesign, from our designs or yours.", bullets: ["Fixed scope, timeline and price", "CMS and animation included", "Walkthrough for your team"] },
      { t: "Ongoing Framer support", d: "A Framer developer on call for new pages and experiments.", bullets: ["New pages and landing pages", "A/B tests and updates", "Adjust month to month"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "Is Framer right for our site?", a: ["Framer suits design-led marketing sites that change often and need rich animation. If you have many editors and lots of structured content, Webflow may fit better; we’ll recommend one on the first call."] },
      { q: "Can you build from our Figma files?", a: ["Yes. We build from your designs and flag anything that needs a design decision along the way."] },
      { q: "Will we be able to edit the site ourselves?", a: ["Yes. Content lives in the Framer CMS and sections are built as components, and we walk your team through it before handover."] },
    ],
  },
  {
    slug: "webflow-development",
    parent: "web-development",
    name: "Webflow",
    icon: "WebflowLine",
    title: "Webflow builds for content-heavy, multi-team websites",
    lede: "We build Webflow sites with a well-structured CMS, clean class naming and editor roles, so several teams can publish without breaking the design.",
    tools: [T.figma, T.webflow],
    deliverables: [
      { icon: "LayoutTemplate", t: "Pixel-accurate build", d: "Every page built to the design, on every screen size." },
      { icon: "Database", t: "Structured CMS", d: "Collections and references planned around how your content grows." },
      { icon: "Layers", t: "Clean class system", d: "A consistent naming system so the site stays easy to maintain." },
      { icon: "Users", t: "Editor setup", d: "Roles and editing set up for marketing, product and content teams." },
      { icon: "Gauge", t: "Speed & SEO", d: "Meta data, schema, sitemap and redirects handled before launch." },
      { icon: "GraduationCap", t: "Team handover", d: "A walkthrough and short guide for your editors." },
    ],
    timeline: {
      label: "A typical Webflow build from approved designs takes 3–5 weeks.",
      units: W(5),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Designs & access", who: "you", from: 1, to: 1, note: "Approved designs, domain and Webflow workspace access." },
        { name: "CMS structure", who: "us", from: 1, to: 2, note: "Collections, fields and references planned and set up." },
        { name: "Build pages", who: "us", from: 2, to: 4, note: "Pages, templates and interactions built to the design." },
        { name: "Content & review", who: "you", from: 4, to: 4, note: "You load or check content and review the staging site." },
        { name: "SEO, QA & launch", who: "us", from: 5, to: 5, note: "Redirects, speed, tracking and final checks, then launch." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Webflow build", d: "A new Webflow site or a rebuild, from our designs or yours.", bullets: ["Fixed scope, timeline and price", "CMS and editor setup included", "Guide for your editors"] },
      { t: "Ongoing Webflow support", d: "A Webflow developer on call as the site grows.", bullets: ["New templates and pages", "CMS changes and clean-ups", "Adjust month to month"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "Is Webflow right for our site?", a: ["Webflow suits sites with lots of structured content and several teams editing at once. For design-led sites with heavy animation, Framer is often quicker; we’ll recommend one on the first call."] },
      { q: "Can you take over an existing Webflow site?", a: ["Yes. We audit the build first, then clean up classes and the CMS where needed before adding new work."] },
      { q: "Do you set up localization and memberships?", a: ["Yes, where your Webflow plan supports it. We’ll confirm what your plan includes during scoping."] },
    ],
  },
  {
    slug: "astro-development",
    parent: "web-development",
    name: "Astro",
    icon: "AstroLine",
    title: "Fast Astro websites with your content in code or a CMS",
    lede: "We build Astro sites that load almost instantly and score well on search, with content in Markdown or a headless CMS and hosting on Vercel or Netlify.",
    tools: [T.figma, T.astro],
    deliverables: [
      { icon: "Zap", t: "Fast by default", d: "Pages ship little or no JavaScript, so they load quickly everywhere." },
      { icon: "FileText", t: "Content your way", d: "Markdown in the repo, or a headless CMS your team edits in." },
      { icon: "Component", t: "Component library", d: "Reusable components that match your design system." },
      { icon: "Sparkles", t: "Animation", d: "Scroll and hover animation that stays light on performance." },
      { icon: "Gauge", t: "SEO built in", d: "Meta data, sitemap, structured data and redirects from day one." },
      { icon: "Rocket", t: "Deploys & hosting", d: "Set up on Vercel or Netlify with previews for every change." },
    ],
    timeline: {
      label: "A typical Astro build from approved designs takes 3–5 weeks.",
      units: W(5),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Designs & access", who: "you", from: 1, to: 1, note: "Approved designs, repo and hosting access." },
        { name: "Setup & components", who: "us", from: 1, to: 2, note: "Project setup, components and content structure." },
        { name: "Build pages & CMS", who: "us", from: 2, to: 4, note: "Pages built to the design and connected to content." },
        { name: "Review on preview", who: "you", from: 4, to: 4, note: "You review the preview link on every device." },
        { name: "SEO, QA & launch", who: "us", from: 5, to: 5, note: "Redirects, speed, tracking and final checks, then launch." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Astro build", d: "A new site, or a move to Astro from a slower stack.", bullets: ["Fixed scope, timeline and price", "Your repo, your hosting account", "Handover docs for your developers"] },
      { t: "Ongoing development", d: "A developer on call for new pages and features.", bullets: ["New pages and components", "Performance and SEO upkeep", "Adjust month to month"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "Why Astro instead of Framer or Webflow?", a: ["Astro gives you full control of the code and very fast pages, and it lives in your own repository. It’s a good fit when you have developers in-house or want content in Git."] },
      { q: "Can our marketing team still edit content?", a: ["Yes. We can connect a headless CMS such as Sanity, Contentful or Storyblok so your team edits content without touching code."] },
      { q: "Who owns the code?", a: ["You do. The site lives in your repository and deploys from your hosting account."] },
    ],
  },
  {
    slug: "nextjs-development",
    parent: "web-development",
    name: "Custom (Next.js)",
    icon: "NextLine",
    title: "Custom Next.js websites when you need full control",
    lede: "For sites with custom logic, logged-in areas or your own stack, we build in Next.js with a headless CMS, so marketing can still publish without a developer.",
    tools: [T.figma, T.next],
    deliverables: [
      { icon: "CodeXml", t: "Custom build", d: "Pages and features built in Next.js and React, typed and tested." },
      { icon: "Database", t: "Headless CMS", d: "Content in Sanity, Contentful or your CMS of choice." },
      { icon: "Component", t: "Component library", d: "Reusable components that match your design system." },
      { icon: "Workflow", t: "Custom features", d: "Calculators, gated content, search and logic your site needs." },
      { icon: "Gauge", t: "Speed & SEO", d: "Rendering, images, meta data and redirects set up for search." },
      { icon: "Rocket", t: "Deploys & hosting", d: "Set up on Vercel with previews for every change." },
    ],
    timeline: {
      label: "A typical Next.js build from approved designs takes 4–6 weeks.",
      units: W(6),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Designs & access", who: "you", from: 1, to: 1, note: "Approved designs, repo, hosting and CMS access." },
        { name: "Architecture & setup", who: "us", from: 1, to: 2, note: "Project setup, content model and component plan." },
        { name: "Build pages & features", who: "us", from: 2, to: 5, note: "Pages, components and custom features built to the design." },
        { name: "Review on preview", who: "you", from: 5, to: 5, note: "You review preview deployments on every device." },
        { name: "SEO, QA & launch", who: "us", from: 6, to: 6, note: "Redirects, speed, tracking and final checks, then launch." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Next.js build", d: "A new site or app front end, scoped up front.", bullets: ["Fixed scope, timeline and price", "Your repo, your hosting account", "Handover docs for your developers"] },
      { t: "Ongoing development", d: "Developers on call alongside your team.", bullets: ["New features and pages", "Performance and SEO upkeep", "Adjust month to month"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "When is Next.js the right choice?", a: ["When your site needs custom logic, logged-in areas, deep integrations or has to live in your own stack. For marketing-only sites, Framer or Webflow is usually faster to run."] },
      { q: "Can you work with our engineering team?", a: ["Yes. We follow your conventions, work in your repository and go through your code review."] },
      { q: "Who owns the code?", a: ["You do. Everything lives in your repository and deploys from your hosting account."] },
    ],
  },
  {
    slug: "website-migrations",
    parent: "web-development",
    name: "Website migrations",
    icon: "Map",
    title: "Move your website without losing traffic",
    lede: "We move sites from WordPress, Webflow, Framer or custom code to the platform that fits you now, with every page, piece of content and URL accounted for.",
    tools: [T.framer, T.webflow, T.next],
    deliverables: [
      { icon: "ClipboardList", t: "Site audit", d: "Every page, template, form and integration listed before we start." },
      { icon: "Database", t: "Content moved", d: "Posts, pages and assets moved into the new CMS, not retyped." },
      { icon: "Route", t: "Redirect map", d: "Every old URL kept or redirected, so rankings carry over." },
      { icon: "LayoutTemplate", t: "Rebuilt templates", d: "Pages rebuilt on the new platform, or redesigned on the way." },
      { icon: "Plug", t: "Integrations reconnected", d: "Forms, CRM, analytics and tracking working on day one." },
      { icon: "Activity", t: "Launch monitoring", d: "Search and traffic watched after launch to catch any gaps." },
    ],
    timeline: {
      label: "A typical migration takes 3–6 weeks, depending on the size of the site.",
      units: W(6),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Access & priorities", who: "you", from: 1, to: 1, note: "Access to the old site, analytics and search console." },
        { name: "Audit & redirect map", who: "us", from: 1, to: 2, note: "Every URL, template and integration listed and mapped." },
        { name: "Rebuild & move content", who: "us", from: 2, to: 5, note: "Templates rebuilt and content moved into the new CMS." },
        { name: "Review on staging", who: "you", from: 5, to: 5, note: "You check content and pages on the staging site." },
        { name: "Launch & monitor", who: "us", from: 6, to: 6, note: "Redirects live, DNS switched, search and traffic watched." },
      ],
    },
    checks: webChecks,
    models: [
      { t: "Like-for-like migration", d: "The same site on a better platform.", bullets: ["Fixed scope and price", "Content, URLs and integrations moved", "No downtime switch-over"] },
      { t: "Migrate and redesign", d: "Move platforms and refresh the design in one project.", bullets: ["Design and build in one team", "Content restructured where it helps", "Redirects planned from day one"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "Will we lose our search rankings?", a: ["We map every old URL to its new home and keep page titles and meta data, so search engines carry rankings across. We also watch search console after launch."] },
      { q: "Which platforms can you migrate from?", a: ["WordPress, Webflow, Framer, Wix, Squarespace and custom builds, to Framer, Webflow, Astro or Next.js."] },
      { q: "Will the site go down during the move?", a: ["No. We build on staging and switch the domain over only when everything has been checked."] },
    ],
  },
  {
    slug: "cms-integrations",
    parent: "web-development",
    name: "CMS & integrations",
    icon: "Puzzle",
    title: "Connect your website to the tools your team already uses",
    lede: "We set up the CMS, forms, CRM, analytics and booking behind your site, so leads land in the right place and your team can see what’s working.",
    tools: [T.framer, T.webflow, T.next],
    deliverables: [
      { icon: "Database", t: "CMS setup", d: "Collections and fields built around how your team publishes." },
      { icon: "Inbox", t: "Forms to CRM", d: "Forms that send leads into HubSpot, Salesforce or your CRM." },
      { icon: "ChartLine", t: "Analytics & events", d: "Analytics and conversion events set up and tested." },
      { icon: "Calendar", t: "Booking & chat", d: "Calendars, chat and support tools added without slowing the site." },
      { icon: "Workflow", t: "Automations", d: "Zapier, Make or custom webhooks to connect the rest." },
      { icon: "ShieldCheck", t: "Consent & privacy", d: "Cookie consent and tracking set up the right way." },
    ],
    timeline: {
      label: "Integration work is scoped individually; a typical setup takes 1–3 weeks.",
      units: W(3),
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Tool access", who: "you", from: 1, to: 1, note: "Access to your CMS, CRM, analytics and other tools." },
        { name: "Plan the data flow", who: "us", from: 1, to: 1, note: "Where each form, event and lead should end up." },
        { name: "Set up & connect", who: "us", from: 1, to: 2, note: "CMS, forms, tracking and automations built and connected." },
        { name: "Test together", who: "you", from: 2, to: 3, note: "Test submissions and events checked end to end." },
        { name: "Launch & document", who: "us", from: 3, to: 3, note: "Go live and hand over a short guide to how it all connects." },
      ],
    },
    checks: {
      title: "What every integration is checked for",
      items: [
        { t: "End-to-end tests", d: "Every form and event tested from the site to the tool." },
        { t: "Page speed", d: "Third-party scripts loaded so they don’t slow pages down." },
        { t: "Consent", d: "Tracking only runs once visitors have agreed to it." },
        { t: "Error handling", d: "Failed submissions caught, so no lead goes missing." },
        { t: "Ownership", d: "Every tool connected to your accounts, not ours." },
        { t: "Documentation", d: "A short guide to what’s connected and where." },
      ],
    },
    models: [
      { t: "Integration project", d: "A one-off setup, scoped up front.", bullets: ["Fixed scope and price", "Tested end to end", "Guide for your team"] },
      { t: "Ongoing support", d: "A developer on call as your tools change.", bullets: ["New forms and tracking", "Tool changes and fixes", "Adjust month to month"] },
    ],
    workTags: ["dev", "web"],
    faqs: [
      { q: "Which tools do you work with?", a: ["Common ones include HubSpot, Salesforce, Google Analytics, Segment, Cal.com, Calendly, Intercom and Zapier. If yours isn’t listed, ask; most tools can be connected."] },
      { q: "Can you add integrations to a site you didn’t build?", a: ["Yes. We review the current setup first and work within it."] },
      { q: "Whose accounts are the tools connected to?", a: ["Yours. We connect everything to your accounts so you keep full ownership."] },
    ],
  },
  {
    slug: "motion-design",
    name: "Motion design",
    icon: "Clapperboard",
    title: "Motion that shows how your product works",
    lede: "Product walkthroughs, interactive Rive animations and launch videos that explain your product in a few seconds.",
    price: price("Motion Design"),
    tools: [T.rive, T.jitter, T.ae],
    deliverables: [
      { icon: "Clapperboard", t: "Launch videos", d: "Short product films for launches, sales and social." },
      { icon: "MousePointerClick", t: "Product walkthroughs", d: "Animated flows that show the product in action." },
      { icon: "Sparkles", t: "Interactive Rive", d: "Lightweight animations that react to hover and scroll." },
      { icon: "Layers", t: "Website motion", d: "Section and hero animations designed with the site." },
      { icon: "Shapes", t: "Animated illustrations", d: "Illustrations brought to life for product and marketing." },
      { icon: "FileVideo", t: "Every format", d: "Exports for web, social and presentations." },
    ],
    timeline: {
      label: "Motion pieces are scoped individually; a typical launch video runs like this.",
      units: ["Phase 1", "Phase 2", "Phase 3", "Phase 4"],
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Brief & assets", who: "you", from: 1, to: 1, note: "The story, audience and product access." },
        { name: "Script & storyboard", who: "us", from: 1, to: 2, note: "A script and storyboard to agree the story frame by frame." },
        { name: "Approve storyboard", who: "you", from: 2, to: 2, note: "You sign off before animation starts." },
        { name: "Animation", who: "us", from: 3, to: 3, note: "Design and animation in Rive, Jitter or After Effects." },
        { name: "Polish & exports", who: "us", from: 4, to: 4, note: "Sound, final notes and exports for every channel." },
      ],
    },
    checks: {
      title: "What every animation is checked for",
      items: [
        { t: "File size", d: "Lightweight exports that don’t slow your site down." },
        { t: "Reduced motion", d: "Respects visitors who prefer less motion." },
        { t: "Clarity", d: "Each scene explains one thing, at a readable pace." },
        { t: "On-brand", d: "Colour, type and timing that match your brand." },
        { t: "Every format", d: "Sized for web, social and presentations." },
        { t: "Source files", d: "Editable files handed over with the exports." },
      ],
    },
    models: [
      { t: "Single piece", d: "One video or animation, scoped up front.", bullets: ["Script, storyboard and animation", "Fixed scope and price", "Exports for every channel"] },
      { t: "Motion retainer", d: "Ongoing motion for launches and campaigns.", bullets: ["Priority turnaround", "Consistent motion language", "Adjust month to month"] },
    ],
    workTags: ["motion"],
    workSlugs: ["aceternity", "socialscale"],
    faqs: [
      { q: "What is Rive and why use it?", a: ["Rive makes interactive animations that are tiny in file size and can react to hover, clicks and scroll, so they work beautifully on websites and in products."] },
      { q: "Can you animate our existing illustrations?", a: ["Yes, as long as we have the source files, or we can rebuild them for animation."] },
    ],
  },
  {
    slug: "illustrations",
    name: "Illustrations & Pitch decks",
    icon: "Shapes",
    title: "Illustrations, visuals and decks in your brand",
    lede: "Custom illustrations, product visuals, pitch decks and social assets that keep your brand consistent everywhere it shows up.",
    price: price("Illustrations & Pitch decks"),
    tools: [T.figma],
    deliverables: [
      { icon: "Shapes", t: "Custom illustrations", d: "A style that’s yours, for the site, product and campaigns." },
      { icon: "Monitor", t: "Product visuals", d: "Clean product shots and UI compositions for marketing." },
      { icon: "Presentation", t: "Pitch & sales decks", d: "Decks that tell a clear story, for investors or buyers." },
      { icon: "Share2", t: "Social assets", d: "Templates and launch graphics for every channel." },
      { icon: "FileText", t: "One-pagers", d: "Case studies and product sheets your sales team can send." },
      { icon: "LayoutTemplate", t: "Templates", d: "Editable templates so your team can make more." },
    ],
    timeline: {
      label: "Each piece is scoped on its own; a typical deck runs like this.",
      units: ["Phase 1", "Phase 2", "Phase 3"],
      note: "Dark bars are our work, light bars are yours.",
      phases: [
        { name: "Brief & content", who: "you", from: 1, to: 1, note: "Goals, audience and the content you have." },
        { name: "Story & structure", who: "us", from: 1, to: 1, note: "The narrative and slide-by-slide structure." },
        { name: "Design", who: "us", from: 2, to: 2, note: "Visual design, illustrations and data visuals." },
        { name: "Your notes", who: "you", from: 2, to: 2, note: "One round of notes in a shared file." },
        { name: "Final files", who: "us", from: 3, to: 3, note: "Final files and editable templates." },
      ],
    },
    checks: {
      title: "What every asset is checked for",
      items: [
        { t: "On-brand", d: "Colour, type and style consistent with your brand." },
        { t: "Readable", d: "Clear hierarchy that reads at a glance." },
        { t: "Every size", d: "Exported for each platform and screen." },
        { t: "Editable", d: "Source files and templates your team can update." },
        { t: "Accessible", d: "Contrast and alt text considered for digital use." },
        { t: "Consistent", d: "A style that scales across many pieces." },
      ],
    },
    models: [
      { t: "Single piece", d: "One deck, set of illustrations or campaign.", bullets: ["Fixed scope and price", "Source files included"] },
      { t: "Creative retainer", d: "A steady flow of assets every month.", bullets: ["Priority turnaround", "One consistent style", "Adjust month to month"] },
    ],
    workTags: ["branding"],
    faqs: [
      { q: "Can you work in our existing style?", a: ["Yes. We can extend your current illustration style, or develop a new one with you."] },
      { q: "Do we get editable files?", a: ["Yes. You get the source files and templates for everything we make."] },
    ],
  },
];

import { draftStartingPrices } from "./pricing";
for (const sp of servicePages) if (!sp.price && draftStartingPrices[sp.slug]) sp.price = draftStartingPrices[sp.slug];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
