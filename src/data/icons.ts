// Line icons for tools that lucide doesn't have (drawn to match lucide: 24px grid,
// 1.5 stroke, round joins). `icon(name)` returns one of these or falls back to lucide.
import * as lucide from "lucide-static";

const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const custom: Record<string, string> = {
  // Framer: the folded "F" mark
  FramerLine: svg(`<path d="M6.5 3h11v5.5H12z"/><path d="M6.5 8.5H12l5.5 5.5H12v6.5l-5.5-5.5z"/>`),
  // Webflow: the slanted "W"
  WebflowLine: svg(`<path d="M2.5 7.5 6 17l3.6-7.6L12.4 17 21.5 7.5"/><path d="M9.6 9.4 11 7.5"/>`),
  // Astro: the rocket "A" with its flame
  AstroLine: svg(`<path d="M8 15.5 11 4h2l3 11.5"/><path d="M8 15.5c1.2.9 2.6 1.3 4 1.3s2.8-.4 4-1.3"/><path d="M10.5 18.5c.3 1.2.8 2 1.5 2.5.7-.5 1.2-1.3 1.5-2.5"/><path d="M10.2 11.5h3.6"/>`),
  // Next.js: the "N" in a circle
  NextLine: svg(`<circle cx="12" cy="12" r="9"/><path d="M9 16V8l7.2 9.6"/><path d="M15 8v4.5"/>`),
};

export const icon = (name: string) => custom[name] ?? (lucide as Record<string, string>)[name] ?? "";
