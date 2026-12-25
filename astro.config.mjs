import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // old URL keeps working
  redirects: { "/explorations": "/gallery", "/services/design-systems": "/services/product-design" },
  site: "https://betwnstudios.com",
  // Generates /sitemap-index.xml so search engines and AI assistants can find every page.
  integrations: [sitemap()],
});
