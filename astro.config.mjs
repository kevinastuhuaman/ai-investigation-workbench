import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://kevinastuhuaman.github.io",
  base: "/ai-investigation-workbench",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "never",
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  compressHTML: true,
});
