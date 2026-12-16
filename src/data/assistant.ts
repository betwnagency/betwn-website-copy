// Knowledge base for "Bolt", the on-site assistant (bottom of every page).
// Bolt doesn't use an AI service: it matches the visitor's question against the
// `keys` below and replies with the matching answer. Answers are built from the
// same data files as the site, so they stay in sync. Add or edit entries here.
import { services } from "./services";
import { caseStudies } from "./caseStudies";

export type Answer = { keys: string; lead: string; bullets?: string[]; link?: { label: string; href: string }; next?: string[] };

// Words that mean the same thing are folded into one before matching, so
// "site", "landing page" and "webpage" all count as "website".
export const synonyms: Record<string, string> = {
  site: "website", sites: "website", webpage: "website", web: "website", landing: "website", homepage: "website", websites: "website", page: "website", pages: "website",
  branding: "brand", identity: "brand", logo: "brand", logos: "brand", rebrand: "brand", rebranding: "brand", visual: "brand",
  app: "product", apps: "product", dashboard: "product", saas: "product", platform: "product", software: "product", ui: "product", ux: "product", mvp: "product", mobile: "product",
  price: "cost", pricing: "cost", prices: "cost", budget: "cost", quote: "cost", rate: "cost", rates: "cost", charge: "cost", fee: "cost", fees: "cost", afford: "cost", expensive: "cost", cheap: "cost", much: "cost",
  quick: "fast", quickly: "fast", soon: "fast", asap: "fast", urgent: "fast", deadline: "fast", long: "timeline", weeks: "timeline", time: "timeline", duration: "timeline",
  portfolio: "work", examples: "work", projects: "work", clients: "work", "case": "work", studies: "work",
  whitelabel: "partner", "white-label": "partner", agency: "partner", agencies: "partner", resell: "partner", subcontract: "partner", outsource: "partner",
  animation: "motion", animations: "motion", video: "motion", videos: "motion", rive: "motion", lottie: "motion",
  illustration: "illustrations", illustrations: "illustrations", deck: "illustrations", decks: "illustrations", graphics: "illustrations", collateral: "illustrations", social: "illustrations",
  hire: "hire", hiring: "hire", freelancer: "hire", freelancers: "hire",
};

const CAL = "https://cal.com/betwn-studios/15min";

export const assistant = {
  name: "Bolt",
  hello: "Hey, I’m Bolt, Betwn’s assistant. Ask me about our work, services, pricing or how we partner with agencies.",
  suggestions: ["What does it cost?", "How fast can you start?", "Show me your work", "Do you white-label for agencies?"],
  fallback: {
    lead: "I’m not sure about that one, but the founders can help.",
    bullets: ["Book a 15-minute call and ask them directly", "Or send a WhatsApp message and they’ll reply"],
    link: { label: "Book a call", href: CAL },
    next: ["What does it cost?", "Show me your work", "What services do you offer?"],
  } as Omit<Answer, "keys">,
  kb: [
    {
      keys: "cost price pricing budget how much rates quote fee expensive cheap charge",
      lead: "Every project is fixed-scope and fixed-price. Websites start from $1,299 (Landing Page), $1,899 (Microsite) and $3,199 (Unicorn). Other starting points:",
      bullets: services.filter((s) => s.tab !== "Web design").map((s) => `${s.tab} from ${s.price}`),
      link: { label: "See all pricing", href: "/pricing" },
      next: ["How fast can you start?", "Show me your work", "Book a call"],
    },
    {
      keys: "how fast start soon timeline when long take weeks duration deadline urgent launch quickly",
      lead: "Most landing pages ship within 2 weeks; larger websites take 4–6 weeks.",
      bullets: ["Product and design system work is scoped in phases", "You get a roadmap with milestones before work starts"],
      link: { label: "Book a call", href: CAL },
      next: ["What does it cost?", "What’s your process?", "Book a call"],
    },
    {
      keys: "work portfolio case studies clients examples projects show results",
      lead: `Recent work includes ${caseStudies.slice(0, 5).map((c) => c.client).join(", ")} and more.`,
      bullets: ["Websites, product UI, design systems and brand", "Growth-stage and enterprise teams"],
      link: { label: "See our work", href: "/work" },
      next: ["Do you build websites?", "Do you design products?", "What does it cost?"],
    },
    {
      keys: "white label whitelabel partner partnership agency agencies resell subcontract outsource overflow",
      lead: "Yes. We design and build for agencies under their brand.",
      bullets: ["NDA first; we never contact your client unless you ask", "Fixed partner price per project, or monthly capacity", "Files, code and IP transferred to you"],
      link: { label: "Partner program", href: "/partners" },
      next: ["How is partner pricing set?", "Can you join client calls?", "Who owns the work?"],
    },
    {
      keys: "services offer do help what capabilities design build",
      lead: "We’re one team for brand, web and product:",
      bullets: services.map((s) => s.tab),
      link: { label: "See services", href: "/services" },
      next: ["Do you build websites?", "Do you design products?", "What does it cost?"],
    },
    {
      keys: "framer webflow nextjs next react astro platform cms build stack tools figma migrate migration move integrations",
      lead: "We design in Figma and build marketing sites in Framer or Webflow, and custom builds in Next.js.",
      bullets: ["We pick the platform around who will maintain the site", "Your team gets a CMS it can update without a developer"],
      link: { label: "Web development", href: "/services/web-development" },
      next: ["Can my team edit the site?", "How fast can you start?", "What does it cost?"],
    },
    {
      keys: "process how work steps approach method communication slack loom meetings updates",
      lead: "Discovery & scoping, then design & build in short increments, then a proper handoff.",
      bullets: ["Daily updates on Slack and Loom", "Regular review calls on Google Meet", "Documented components at handoff"],
      link: { label: "Our process", href: "/#process" },
      next: ["How fast can you start?", "Can you work with my team?", "Book a call"],
    },
    {
      keys: "team who founders people senior piyush swaraj about small",
      lead: "Betwn is founder-led: Piyush and Swaraj design and build your work themselves.",
      bullets: ["No account managers in between", "Say hi on X: @piyushsphere and @swaraj524"],
      link: { label: "About us", href: "/#about-us" },
      next: ["What’s your process?", "Show me your work", "Book a call"],
    },
    {
      keys: "existing team in-house collaborate engineers developers alongside work with",
      lead: "Yes, most clients work with us alongside their own team.",
      bullets: ["We join your Slack and work in your Figma", "Handoff in the formats your engineers already use"],
      next: ["What’s your process?", "Which tools do you use?", "Book a call"],
    },
    {
      keys: "hire in-house instead freelancer why choose different traditional agency better",
      lead: "You get senior design and build from week one, without a hiring cycle.",
      bullets: ["The founders you meet do the work", "Brand, web, product and development in one team", "Scale up or down as your roadmap changes"],
      next: ["What does it cost?", "How fast can you start?", "Show me your work"],
    },
    {
      keys: "support after launch maintenance retainer ongoing updates",
      lead: "Yes. Many clients keep us on for new pages, features and design updates.",
      bullets: ["Everything is documented, so your team can also run it alone"],
      next: ["What does it cost?", "Can my team edit the site?", "Book a call"],
    },
    {
      keys: "design system components tokens library",
      lead: "We audit your product, consolidate patterns and deliver a design system both designers and engineers use.",
      link: { label: "Design systems", href: "/services/design-systems" },
      next: ["Do you design products?", "Can you work with my team?", "Book a call"],
    },
    {
      keys: "contact email reach talk call book meeting human someone whatsapp phone",
      lead: "The fastest way is a 15-minute call with a founder.",
      bullets: ["Email: betwnstudios@gmail.com", "WhatsApp: +91 93958 77947"],
      link: { label: "Book a call", href: CAL },
      next: ["What does it cost?", "Where are you based?", "Show me your work"],
    },
    {
      keys: "where location based office india mumbai time zone timezone remote",
      lead: "We’re based in Bandra, Mumbai, and work remotely with teams in any time zone.",
      link: { label: "Contact", href: "/contact" },
      next: ["Book a call", "How fast can you start?"],
    },
    {
      keys: "available availability capacity taking new projects open",
      lead: "We’re taking on new projects for Q3.",
      link: { label: "Book a call", href: CAL },
      next: ["What does it cost?", "How fast can you start?", "Book a call"],
    },
    {
      keys: "website redesign launch marketing",
      lead: "Yes, websites are our core work. We design and build marketing sites that explain what you do and turn visitors into calls.",
      bullets: [`Website design from ${services[0].price}; Framer or Webflow build from ${services[2].price}`, "Most sites launch in 2 to 6 weeks", "Your team can update it without a developer"],
      link: { label: "Website design", href: "/services/website-design" },
      next: ["What does it cost?", "Can you do the branding too?", "Book a call"],
    },
    {
      keys: "brand identity logo branding name guidelines",
      lead: "Yes. We can shape your brand identity and carry it through the website, so everything launches as one system.",
      bullets: ["Type, colour, layout and voice", "Guidelines and templates your team can reuse"],
      link: { label: "Brand identity", href: "/services/brand-identity" },
      next: ["Do you build websites?", "What does it cost?", "Book a call"],
    },
    {
      keys: "product app design dashboard saas ui ux onboarding flows mvp",
      lead: "Yes. We design product UI for SaaS and AI teams: onboarding, dashboards and core flows.",
      bullets: [`Product design from ${services[1].price}`, "Designed around real user journeys", "Handed off as components your engineers can build from"],
      link: { label: "Product design", href: "/services/product-design" },
      next: ["Can you work with my team?", "Do you make design systems?", "What does it cost?"],
    },
    {
      keys: "motion animation video rive lottie walkthrough explainer",
      lead: "Yes. We make product walkthroughs, interactive Rive animations and launch videos.",
      bullets: [`Motion design from ${services[4].price}`, "Built in Rive, Jitter and After Effects"],
      link: { label: "Motion design", href: "/services/motion-design" },
      next: ["What does it cost?", "Show me your work", "Book a call"],
    },
    {
      keys: "illustrations illustration deck pitch graphics social collateral assets",
      lead: "Yes. Custom illustrations, product visuals, pitch decks and social assets that match your brand.",
      bullets: [`Illustrations & pitch decks from ${services[3].price}`],
      link: { label: "Illustrations & Pitch decks", href: "/services/illustrations" },
      next: ["Can you do the branding too?", "What does it cost?", "Book a call"],
    },
    {
      keys: "edit update cms myself without developer change content site website team",
      lead: "Yes. We build on Framer or Webflow with a CMS, so your team can update pages and content without a developer.",
      bullets: ["We hand over a short walkthrough at launch"],
      next: ["Which tools do you use?", "Do you offer support after launch?", "Book a call"],
    },
    {
      keys: "partner pricing set rates agency margin markup",
      lead: "Every partner project gets a fixed partner price before work starts, so you can set your own margin.",
      link: { label: "Partner program", href: "/partners" },
      next: ["Can you join client calls?", "Who owns the work?", "Book a call"],
    },
    {
      keys: "join client calls meetings brand behind scenes",
      lead: "Yes. We can join reviews as part of your team, under your agency’s name, or stay completely behind the scenes.",
      link: { label: "Partner program", href: "/partners" },
      next: ["How is partner pricing set?", "Who owns the work?"],
    },
    {
      keys: "owns own ownership ip files code transfer rights work",
      lead: "You do. All files, code, accounts and IP are transferred to you when the project is paid.",
      next: ["What does it cost?", "Do you offer support after launch?"],
    },
    {
      keys: "hi hello hey yo hola",
      lead: "Hi! What can I help you with?",
      bullets: ["Pricing and timelines", "Our work and services", "Partnering with your agency"],
      next: ["What does it cost?", "Show me your work", "Do you white-label for agencies?"],
    },
    ...caseStudies.map((c) => ({
      keys: `${c.client.toLowerCase()} ${c.slug} ${c.industry.toLowerCase()}`,
      lead: `${c.client}: ${c.title}.`,
      bullets: [c.summary],
      link: { label: `Read the ${c.client} case study`, href: `/work/${c.slug}` },
      next: ["Show me your work", "What does it cost?", "Book a call"],
    })),
  ] as Answer[],
};
