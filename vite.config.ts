import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// GitHub Pages serves the site from /<repo>/, so the build reads the base path
// from BASE_PATH; local development keeps the root.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  plugins: [svelte(), tailwindcss()],
});
