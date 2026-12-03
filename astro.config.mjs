import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // old URL keeps working
  redirects: { "/explorations": "/gallery" },
  site: "https://betwnstudios.com",
  // Generates /sitemap-index.xml so search engines and AI assistants can find every page.
  integrations: [sitemap()],
});
