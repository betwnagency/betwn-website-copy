/** Keeps short words (and, for, of, a, to…) on the same line as the word after them,
 *  so headings never end a line on a dangling "and". Works on plain text or simple HTML. */
const SMALL = /(^|[\s>])(and|or|for|of|a|an|to|the|in|on|at|by|with|your|our|we|&amp;|&)\s+(?=[^\s<])/gi;
export const glue = (s: string) => s.replace(SMALL, (_m, pre, w) => `${pre}${w}\u00A0`);
