// Line icons for tools that lucide doesn't have (drawn to match lucide: 24px grid,
// 1.5 stroke, round joins). `icon(name)` returns one of these or falls back to lucide.
import * as lucide from "lucide-static";

const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const custom: Record<string, string> = {
  // Framer: the folded "F" mark
  FramerLine: svg(`<path d="M6.5 3h11v5.5H12z"/><path d="M6.5 8.5H12l5.5 5.5H12v6.5l-5.5-5.5z"/>`),
  // Webflow: official mark, as a line icon
  WebflowLine: svg(`<g transform="translate(1.5 5.45) scale(.4094)"><path vector-effect="non-scaling-stroke" stroke-width="1.25" d="M51.2991 0L34.9302 32H19.555L26.4057 18.738H26.098C20.4467 26.0739 12.0143 30.9034 0 32V18.9214C0 18.9214 7.68584 18.4673 12.2044 13.7169H0V0.000701355H13.7162V11.2819L14.0239 11.2806L19.6289 0.000701355H30.0024V11.2107L30.3101 11.21L36.1255 0H51.2991Z"/></g>`),
  // Astro: official mark, as a line icon
  AstroLine: svg(`<g transform="translate(4.4 2.4) scale(.6)"><path vector-effect="non-scaling-stroke" stroke-width="1.25" d="M0 20.8109C0 20.8109 4.28079 18.7256 8.57355 18.7256L11.8101 8.7089C11.9313 8.22451 12.2851 7.8953 12.6845 7.8953C13.084 7.8953 13.4378 8.22451 13.5589 8.7089L16.7955 18.7256C21.8797 18.7256 25.3691 20.8109 25.3691 20.8109C25.3691 20.8109 18.0978 1.00257 18.0836 0.962823C17.8749 0.377181 17.5226 0 17.0476 0H8.32221C7.84724 0 7.50914 0.377181 7.28625 0.962823C7.27052 1.00182 0 20.8109 0 20.8109Z"/><path vector-effect="non-scaling-stroke" stroke-width="1.25" d="M8.25169 27.2562C6.80607 25.9347 6.38402 23.1581 6.98634 21.1465C8.03068 22.4148 9.47771 22.8165 10.9765 23.0433C13.2904 23.3933 15.5628 23.2624 17.7123 22.2048C17.9582 22.0837 18.1854 21.9227 18.4541 21.7596C18.6558 22.3448 18.7083 22.9355 18.6378 23.5367C18.4665 25.001 17.7378 26.1321 16.5788 26.9895C16.1154 27.3325 15.625 27.639 15.1463 27.9624C13.6758 28.9563 13.278 30.1217 13.8305 31.8168C13.8436 31.8583 13.8554 31.8996 13.8851 32.0004C13.1343 31.6643 12.5859 31.175 12.168 30.5317C11.7266 29.8529 11.5166 29.1019 11.5056 28.2893C11.5001 27.8938 11.5001 27.4948 11.4469 27.105C11.317 26.1545 10.8708 25.7289 10.0303 25.7044C9.16758 25.6792 8.48517 26.2126 8.3042 27.0525C8.29039 27.1169 8.27035 27.1806 8.25031 27.2555L8.25169 27.2562Z"/></g>`),
  // Next.js: the "N" in a circle
  NextLine: svg(`<circle cx="12" cy="12" r="9"/><path d="M9 16V8l7.2 9.6"/><path d="M15 8v4.5"/>`),
};

export const icon = (name: string) => custom[name] ?? (lucide as Record<string, string>)[name] ?? "";
