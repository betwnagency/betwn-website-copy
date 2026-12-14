// Client logos exported from the Figma "Logos" frame (772:2641), at their exact Figma size (px).
// Each SVG is solid #171717; the opacity is set in CSS (Figma uses 60%).
export type FigLogo = { slug: string; name: string; w: number; h: number; y: number };
const L = (slug: string, name: string, w: number, h = 24, y = 0): FigLogo => ({ slug, name, w, h, y });
export const figLogos: FigLogo[] = [
  L("socialscale", "Socialscale", 135.24, 20),
  L("lapy", "Lapy", 78.36),
  L("sifthub", "SiftHub", 93.71),
  L("economize", "Economize", 99.91, 24.94),
  L("closeai", "CloseAI", 88.12, 24.62, -0.62),
  L("river", "River", 80.63),
  L("payme", "Payme", 85.53),
  L("hypesonic", "Hypesonic", 144.81),
  L("molto", "Molto", 78.75),
  L("steadwing", "Steadwing", 121),
  L("likedby", "Likedby", 103.46),
  L("iverson", "Iverson", 80),
  L("ordina", "Ordina", 86.35),
  L("magicfeed", "Magicfeed", 121.63, 24.4),
  L("demandexperts", "Demand Experts", 141.19),
  L("cerno", "Cerno", 89.4),
  L("tessa", "Tessa", 80.85),
  L("titlecat", "TitleCat", 104.85),
  L("twospoon", "Two Spoon", 83.17, 29.27, -2.83),
  L("yunilabs", "Yunilabs", 90.7),
  L("promptbar", "Promptbar", 117.53, 25),
  L("infinify", "Infinify", 93.5),
  L("prismport", "Prismport", 115),
  L("sourcify", "Sourcify", 101, 24.32),
  L("marketlens", "The Market Lens", 49.42),
];
export const figLogo = (slug: string) => figLogos.find((l) => l.slug === slug);
