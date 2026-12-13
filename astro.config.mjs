// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://arvid.sandin.dev/llm-version-chart",
  integrations: [react()],
  build: {
    assets: "assets",
  },
  base: "llm-version-chart",
  outDir: "docs",
});
