// Info shown when someone hovers a client logo (homepage logo grid).
// Keyed by the logo name used in LogoCloud. Every field is optional:
//   desc      — one line about the company
//   raised    — e.g. "$2.6M"   (only add real, public figures)
//   investors — e.g. ["Y Combinator", "Accel"]
//   caseSlug  — links the logo to /work/<slug>
// Descriptions come from our case-study drafts or the company's own public pages.
// Funding is only filled in where a public source confirms it (Economize: seed round from Titan Capital, per CB Insights).
// To show an investor's real logo, add it to INVESTOR_LOGOS (path inside /public); otherwise a monogram is shown.
export const INVESTOR_LOGOS: Record<string, string> = {};
export type Client = { desc?: string; industry?: string; raised?: string; investors?: string[]; caseSlug?: string };

export const clients: Record<string, Client> = {
  "Socialscale": { industry: "Creator commerce", desc: "The operating system for creator-led commerce: discover, manage, track and pay influencers and affiliates in one platform.", caseSlug: "socialscale" },
  "Lapy": { industry: "B2B SaaS", desc: "AI demo rooms that help B2B sales teams win enterprise deals.", caseSlug: "lapy" },
  "SiftHub": { industry: "Sales AI", desc: "AI that helps sales and presales teams answer RFPs, security questionnaires and buyer questions faster." },
  "Economize": { industry: "Cloud cost", desc: "An AI FinOps platform that puts cloud, data and AI spend in one view for engineering and finance teams.", raised: "a seed round", investors: ["Titan Capital"] },
  "CloseAI": { industry: "Sales AI", desc: "A real-time AI sales assistant that listens to calls, catches objections and suggests the perfect reply.", caseSlug: "closeai" },
  "River": { industry: "Marketing AI", desc: "AI agents that make ads perform better by finding winning creatives, fixing wasted spend and optimising campaigns.", caseSlug: "river" },
  "Two Spoon": { industry: "Agency", desc: "A digital agency building products and growth tools for brands, and the team behind River." },
  "Payme": { industry: "Payments", desc: "Instant bank payments that let businesses keep 100% of every payment, with no card fees.", caseSlug: "payme" },
  "Hypesonic": { industry: "Marketing AI", desc: "An AI growth platform that makes, tests and improves ads across social channels for small and mid-sized businesses.", caseSlug: "hypesonic" },
  "Steadwing": { industry: "DevOps", desc: "An autonomous on-call engineer that traces production incidents to their root cause and proposes the fix." },
  "Magicfeed": { industry: "Ecommerce AI", desc: "An AI-powered Google Shopping feed optimizer that helps ecommerce brands get more from their product listings." },
  "Promptbar": { industry: "AI", desc: "An AI agent businesses add to their website, trained on their own resources to answer and guide visitors.", caseSlug: "promptbar" },
  "Molto": { industry: "Consumer", desc: "A fast-growing consumer brand whose identity and website we built as one system.", caseSlug: "molto" },
  "The Market Lens": { industry: "Trading education", desc: "A trading education company with a members' platform, built in Framer with sign-in, onboarding and a CMS." },
  "Cerno": { industry: "Creative studio", desc: "A cinematic, premium studio website with bold type, atmospheric 3D visuals and motion.", caseSlug: "cerno" },
  "Ordina": { industry: "Workflow software", desc: "A clean, product-led website for a workflow platform that keeps teams clear and connected.", caseSlug: "ordina" },
  "Sourcify": { industry: "Creator data", desc: "An influencer data platform that helps brands find and vet the right creators." },
  "Iverson": { industry: "Agency", desc: "A creative agency we design and build alongside for its clients." },
  "Prismport": { industry: "Agency", desc: "A Webflow agency building fast, conversion-focused sites for B2B startups and tech companies. We designed their website." },
  "Demand Experts": { industry: "Healthcare marketing", desc: "A growth agency that helps healthcare providers attract more patients through SEO, ads, websites and reputation management." },
  "Tessa": { industry: "Marketing AI", desc: "An AI marketing platform that learns your brand from your website and creates on-brand campaigns across every channel." },
  "TitleCat": { industry: "Proptech", desc: "AI-powered title search that automates property search and exams, delivering title reports in hours instead of days." },
  "Yunilabs": { industry: "Growth", desc: "High-converting landing pages for their ad campaigns, designed and built by us." },
  "Likedby": { industry: "Consumer", desc: "A consumer brand growing through creator-led campaigns." },
  "Infinify": {},   // TODO: add a line once we know what they do
  "Ceternity": { industry: "Developer tools", desc: "Interactive UI components for developers.", caseSlug: "aceternity" },
};
