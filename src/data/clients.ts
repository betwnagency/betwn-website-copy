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
  "SiftHub": {}, "The Market Lens": {},
  "Two Spoon": {}, "Prismport": {}, "Tessa": {}, "Sourcify": {}, "TitleCat": {}, "Infinify": {}, "Yunilabs": {},
  "Likedby": {}, "Steadwing": { industry: "DevOps", desc: "An autonomous on-call engineer that traces production incidents to their root cause and proposes the fix." }, "Magicfeed": {}, "Demand Experts": {}, "Economize": { industry: "Cloud cost", desc: "An AI FinOps platform that puts cloud, data and AI spend in one view for engineering and finance teams.", raised: "a seed round", investors: ["Titan Capital"] }, "Iverson": {}, "Lens": {}, "Faktu": {},
};
