// Designme-style logo shuffle, shared by the homepage logo grid and the contact page.
// Every few seconds two random cells swap logos together: the old one slides up and
// blurs out, the new one rises in from below. Cells that have waited longest are picked
// first, so the whole grid keeps moving evenly and a logo never shows twice at once.
// Markup: cells carry [data-cell]; each logo is an element with [data-logo][data-name]
// and the class "is-shown" when visible. The pool of logos lives in a <template>.
export function logoShuffle(grid: HTMLElement, tpl: HTMLTemplateElement, every = 2400) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const pool = [...tpl.content.querySelectorAll<HTMLElement>("[data-logo]")];
  const cells = [...grid.querySelectorAll<HTMLElement>("[data-cell]")];
  pool.forEach((p) => { const img = p.querySelector("img"); if (img) new Image().src = img.src; });
  let timer = 0, tick = 0;
  const lastSwap = cells.map(() => 0);
  const shown = () => new Set(cells.map((c) => c.querySelector<HTMLElement>(".is-shown")?.dataset.name));
  const swapCell = (cell: HTMLElement, used: Set<string | undefined>) => {
    const options = pool.filter((p) => !used.has(p.dataset.name));
    if (!options.length) return;
    const next = options[Math.floor(Math.random() * options.length)].cloneNode(true) as HTMLElement;
    used.add(next.dataset.name);
    const old = cell.querySelector<HTMLElement>(".is-shown");
    cell.appendChild(next);
    next.getBoundingClientRect();
    next.classList.add("is-shown");
    if (old) { old.classList.remove("is-shown"); old.classList.add("is-leaving"); setTimeout(() => old.remove(), 1000); }
  };
  const swap = () => {
    tick++;
    const vis = cells.filter((c) => c.offsetParent !== null && !c.matches(":hover")); // a hovered logo stays put
    const ranked = vis.map((c) => ({ c, t: lastSwap[cells.indexOf(c)] + Math.random() * 0.5 })).sort((a, b) => a.t - b.t);
    const candidates = ranked.slice(0, Math.max(2, Math.ceil(vis.length / 2)));
    const picks: HTMLElement[] = [];
    while (picks.length < 2 && candidates.length) picks.push(candidates.splice(Math.floor(Math.random() * candidates.length), 1)[0].c);
    const used = shown();
    picks.forEach((c, k) => { lastSwap[cells.indexOf(c)] = tick; setTimeout(() => swapCell(c, used), k * 120); });
  };
  const start = () => { clearInterval(timer); timer = window.setInterval(swap, every); };
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : clearInterval(timer))).observe(grid);
}
