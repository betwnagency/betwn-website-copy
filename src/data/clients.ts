// Info shown when someone hovers a client logo (homepage logo grid).
// Keyed by the logo name used in LogoCloud. Every field is optional:
//   desc      — one line about the company
//   raised    — e.g. "$2.6M"   (only add real, public figures)
//   investors — e.g. ["Y Combinator", "Accel"]
//   caseSlug  — links the logo to /work/<slug>
// Descriptions below come from our case-study drafts; funding is left empty on purpose.
export type Client = { desc?: string; industry?: string; raised?: string; investors?: string[]; caseSlug?: string };

export const clients: Record<string, Client> = {
  "Socialscale": { industry: "Creator commerce", desc: "A platform that connects brands with creators to run social commerce campaigns.", caseSlug: "socialscale" },
  "River": { industry: "Fintech", desc: "A financial product built for compliance-minded teams.", caseSlug: "river" },
  "CloseAI": { industry: "AI", desc: "An AI product we designed end to end, from the core app to the website.", caseSlug: "closeai" },
  "Payme": { industry: "Payments", desc: "Payments and a dashboard that help businesses get paid sooner.", caseSlug: "payme" },
  "Hypesonic": { industry: "Media & marketing", desc: "A bold media and marketing brand working with larger clients.", caseSlug: "hypesonic" },
  "Ceternity": { industry: "Developer tools", desc: "Interactive UI components for developers.", caseSlug: "aceternity" },
  "Lapy": { industry: "B2B SaaS", caseSlug: "lapy" },
  "Ordina": { industry: "Operations software", caseSlug: "ordina" },
  "Cerno": { industry: "Data & analytics", caseSlug: "cerno" },
  "Promptbar": { industry: "AI", caseSlug: "promptbar" },
  "Molto": { industry: "Consumer", caseSlug: "molto" },
  "Two Spoon": {}, "Prismport": {}, "Tessa": {}, "Sourcify": {}, "TitleCat": {}, "Infinify": {}, "Yunilabs": {},
  "Likedby": {}, "Steadwing": {}, "Magicfeed": {}, "Demand Experts": {}, "Economize": {}, "Iverson": {}, "Lens": {}, "Faktu": {},
};
