// @ts-check
import { defineConfig } from "astro/config";

// Static output — deploys to Vercel as-is (framework preset: Astro).
export default defineConfig({
  site: "https://frs-portfolio-bay.vercel.app",
  output: "static",
});
