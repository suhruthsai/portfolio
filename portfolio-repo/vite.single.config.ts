// Builds the whole site into one self-contained HTML file.
// `npm run build:docs` writes it to docs/ for GitHub Pages.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: "./",
  build: { outDir: "dist-single" },
});
