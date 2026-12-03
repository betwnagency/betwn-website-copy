// Explorations: self-initiated concepts and design studies shown on /explorations.
// PLACEHOLDERS — swap `image` for your real shots (put files in /public/images/explorations/)
// and update titles, descriptions and tags. `bg` is the backdrop colour behind the image.
export type Exploration = { title: string; desc: string; tags: string[]; image: string; bg: string; year: string };

export const explorations: Exploration[] = [
  { title: "Agent console", desc: "A control room for teams running AI agents in production.", tags: ["Product", "AI", "Dashboard"], image: "/images/hero-dashboard.webp", bg: "#0c1115", year: "2026" },
  { title: "Onboarding, reimagined", desc: "A calmer first-run experience for a B2B workspace tool.", tags: ["Product", "Onboarding"], image: "/images/case-enroute.webp", bg: "#f1f1f1", year: "2026" },
  { title: "Fintech landing page", desc: "A data-forward homepage concept for a payments startup.", tags: ["Website", "Fintech"], image: "/images/hero-dashboard.webp", bg: "#1b3df5", year: "2026" },
  { title: "Analytics system", desc: "Charts and tables that stay readable at any density.", tags: ["Design system", "Data"], image: "/images/case-enroute.webp", bg: "#ff5011", year: "2025" },
  { title: "Developer docs", desc: "Documentation that gets developers to their first API call fast.", tags: ["Website", "Developer tools"], image: "/images/hero-dashboard.webp", bg: "#e9e4dc", year: "2025" },
  { title: "Mobile banking", desc: "Everyday money, simplified to three screens.", tags: ["Product", "Mobile"], image: "/images/case-enroute.webp", bg: "#171717", year: "2025" },
];
