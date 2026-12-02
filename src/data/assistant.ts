// Knowledge base for "Bolt", the on-site assistant (bottom of every page).
// Bolt doesn't use an AI service: it matches the visitor's question against the
// `keys` below and replies with the matching answer. Answers are built from the
// same data files as the site, so they stay in sync. Add or edit entries here.
import { services } from "./services";
import { caseStudies } from "./caseStudies";

export type Answer = { keys: string; lead: string; bullets?: string[]; link?: { label: string; href: string } };

const CAL = "https://cal.com/betwn-studios/15min";

export const assistant = {
  name: "Bolt",
  hello: "Hey, I’m Bolt, Betwn’s assistant. Ask me about our work, services, pricing or how we partner with agencies.",
  suggestions: ["What does it cost?", "How fast can you start?", "Show me your work", "Do you white-label for agencies?"],
  fallback: {
    lead: "I’m not sure about that one, but the founders can help.",
    bullets: ["Book a 15-minute call and ask them directly", "Or send a WhatsApp message and they’ll reply"],
    link: { label: "Book a call", href: CAL },
  } as Omit<Answer, "keys">,
  kb: [
    {
      keys: "cost price pricing budget how much rates quote fee expensive cheap charge",
      lead: "Every project is fixed-scope and fixed-price. Typical starting points:",
      bullets: services.map((s) => `${s.tab} from ${s.price}`),
      link: { label: "Get a quote", href: CAL },
    },
    {
      keys: "how fast start soon timeline when long take weeks duration deadline urgent launch quickly",
      lead: "Most landing pages ship within 2 weeks; larger websites take 4–6 weeks.",
      bullets: ["Product and design system work is scoped in phases", "You get a roadmap with milestones before work starts"],
      link: { label: "Book a call", href: CAL },
    },
    {
      keys: "work portfolio case studies clients examples projects show results",
      lead: `Recent work includes ${caseStudies.slice(0, 5).map((c) => c.client).join(", ")} and more.`,
      bullets: ["Websites, product UI, design systems and brand", "Growth-stage and enterprise teams"],
      link: { label: "See our work", href: "/work" },
    },
    {
      keys: "white label whitelabel partner partnership agency agencies resell subcontract outsource overflow",
      lead: "Yes. We design and build for agencies under their brand.",
      bullets: ["NDA first; we never contact your client unless you ask", "Fixed partner price per project, or monthly capacity", "Files, code and IP transferred to you"],
      link: { label: "Partner program", href: "/partners" },
    },
    {
      keys: "services offer do help what capabilities design build",
      lead: "We’re one team for brand, web and product:",
      bullets: services.map((s) => s.tab),
      link: { label: "See services", href: "/#services" },
    },
    {
      keys: "framer webflow nextjs next react platform cms build stack tools figma",
      lead: "We design in Figma and build marketing sites in Framer or Webflow, and custom builds in Next.js.",
      bullets: ["We pick the platform around who will maintain the site", "Your team gets a CMS it can update without a developer"],
      link: { label: "Web development", href: "/#services" },
    },
    {
      keys: "process how work steps approach method communication slack loom meetings updates",
      lead: "Discovery & scoping, then design & build in short increments, then a proper handoff.",
      bullets: ["Daily updates on Slack and Loom", "Regular review calls on Google Meet", "Documented components at handoff"],
      link: { label: "Our process", href: "/#process" },
    },
    {
      keys: "team who founders people senior piyush swaraj about small",
      lead: "Betwn is founder-led: Piyush and Swaraj design and build your work themselves.",
      bullets: ["No account managers in between", "Say hi on X: @piyushsphere and @swaraj524"],
      link: { label: "About us", href: "/#about-us" },
    },
    {
      keys: "existing team in-house collaborate join engineers developers alongside",
      lead: "Yes, most clients work with us alongside their own team.",
      bullets: ["We join your Slack and work in your Figma", "Handoff in the formats your engineers already use"],
    },
    {
      keys: "hire in-house instead freelancer why choose different traditional agency better",
      lead: "You get senior design and build from week one, without a hiring cycle.",
      bullets: ["The founders you meet do the work", "Brand, web, product and development in one team", "Scale up or down as your roadmap changes"],
    },
    {
      keys: "support after launch maintenance retainer ongoing updates",
      lead: "Yes. Many clients keep us on for new pages, features and design updates.",
      bullets: ["Everything is documented, so your team can also run it alone"],
    },
    {
      keys: "design system components tokens library",
      lead: "We audit your product, consolidate patterns and deliver a design system both designers and engineers use.",
      link: { label: "See an example", href: "/work/ordina" },
    },
    {
      keys: "contact email reach talk call book meeting human someone whatsapp phone",
      lead: "The fastest way is a 15-minute call with a founder.",
      bullets: ["Email: betwnstudios@gmail.com", "WhatsApp: +91 93958 77947"],
      link: { label: "Book a call", href: CAL },
    },
    {
      keys: "where location based office india mumbai time zone timezone remote",
      lead: "We’re based in Bandra, Mumbai, and work remotely with teams in any time zone.",
      link: { label: "Contact", href: "/contact" },
    },
    {
      keys: "available availability capacity taking new projects open",
      lead: "We’re taking on new projects for Q3.",
      link: { label: "Book a call", href: CAL },
    },
    {
      keys: "hi hello hey yo hola",
      lead: "Hi! What can I help you with?",
      bullets: ["Pricing and timelines", "Our work and services", "Partnering with your agency"],
    },
    ...caseStudies.map((c) => ({
      keys: `${c.client.toLowerCase()} ${c.slug} ${c.industry.toLowerCase()}`,
      lead: `${c.client}: ${c.title}.`,
      bullets: [c.summary],
      link: { label: `Read the ${c.client} case study`, href: `/work/${c.slug}` },
    })),
  ] as Answer[],
};
