// Hover styles only for devices with a real mouse.
// Every rule whose selector uses :hover is moved inside @media (hover: hover) and (pointer: fine),
// so phones and tablets never get "stuck" hover states after a tap.
const hoverOnlyOnMouse = () => ({
  postcssPlugin: "hover-only-on-mouse",
  Once(root, { AtRule }) {
    root.walkRules((rule) => {
      if (!rule.selector || !rule.selector.includes(":hover")) return;
      for (let p = rule.parent; p; p = p.parent) {
        if (p.type === "atrule" && /hover:\s*hover/.test(p.params)) return; // already gated
        if (p.type === "atrule" && /keyframes/.test(p.name)) return;
      }
      const sels = rule.selectors;
      const hover = sels.filter((s) => s.includes(":hover"));
      const rest = sels.filter((s) => !s.includes(":hover"));
      const media = new AtRule({ name: "media", params: "(hover: hover) and (pointer: fine)" });
      const clone = rule.clone({ selectors: hover });
      media.append(clone);
      rule.after(media);
      if (rest.length) rule.selectors = rest; else rule.remove();
    });
  },
});
hoverOnlyOnMouse.postcss = true;
export default { plugins: [hoverOnlyOnMouse()] };
