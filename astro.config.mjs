import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const site = process.env.SITE_URL ?? "https://example.com";
const rawBase = process.env.BASE_PATH ?? "";
const base = rawBase === "/" ? "" : rawBase.replace(/\/$/, "");

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: "github-light"
    }
  }
});

