// /llms.txt — a plain-text summary of the studio for AI assistants (ChatGPT, Claude, Gemini, Grok…).
// Built from the same data files as the site, so it stays up to date automatically.
import type { APIRoute } from "astro";
import { caseStudies } from "../data/caseStudies";
import { services } from "../data/services";
import { faqs } from "../data/faqs";

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).toString();
  const lines = [
    "# Betwn Studios",
    "",
    "> Betwn Studios is a founder-led design and build partner for growth-stage and enterprise teams. We design and ship websites, product UI and design systems on fixed scopes and timelines. Official Framer Expert, rated 4.9/5 on Clutch across 13 verified reviews.",
    "",
    "- Founders: Piyush (https://x.com/piyushsphere) and Swaraj (https://x.com/Swaraj524)",
    "- Book a call: https://cal.com/betwn-studios/15min",
    "- Email: betwnstudios@gmail.com",
    "",
    "## Services",
    ...services.map((s) => `- ${s.tab} (from ${s.price}): ${s.body}`),
    "",
    "## Case studies",
    ...caseStudies.map((c) => `- [${c.client} — ${c.title}](${url(`/work/${c.slug}`)}): ${c.summary}`),
    "",
    "## FAQs",
    ...faqs.flatMap((f) => [`### ${f.q}`, ...f.a, ""]),
    "## Pages",
    `- [Home](${url("/")})`,
    `- [Work](${url("/work")})`,
    `- [Contact](${url("/contact")})`,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
