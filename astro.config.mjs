import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import { COUNTER_ID } from "./src/data/analytics.ts";
import { LAST_MODIFIED } from "./src/data/seo.ts";

// Without a counter ID, no analytics file may reach the output. A `<script>` in a
// component is bundled even if the component is not rendered, so add it here.
const consent = {
  name: "consent-script",
  hooks: {
    "astro:config:setup": ({ injectScript }) => {
      if (COUNTER_ID !== null)
        injectScript("page", "import '/src/scripts/consent.ts';");
    },
  },
};

export default defineConfig({
  output: "static",
  // HTML whitespace rules: a line break between text and a link stays a space.
  compressHTML: true,
  site: "https://petrachuk.dev",
  // The sitemap leaves out 404.html by itself.
  integrations: [
    icon(),
    sitemap({ lastmod: new Date(LAST_MODIFIED) }),
    consent,
  ],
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
