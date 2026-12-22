import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import { LAST_MODIFIED } from "./src/data/seo.ts";

export default defineConfig({
  output: "static",
  // HTML whitespace rules: a line break between text and a link stays a space.
  compressHTML: true,
  site: "https://petrachuk.dev",
  // The sitemap leaves out 404.html by itself.
  integrations: [icon(), sitemap({ lastmod: new Date(LAST_MODIFIED) })],
  // English is at `/`. A later Russian version is added at `/ru/`.
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
