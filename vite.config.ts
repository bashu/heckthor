import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
].join("; ");

// The policy goes only into the production build: the Vite dev server injects
// inline <style> tags for hot reload, which this policy would block.
function injectContentSecurityPolicy(): Plugin {
  return {
    name: "inject-content-security-policy",
    apply: "build",
    transformIndexHtml: () => [
      {
        tag: "meta",
        attrs: { "http-equiv": "Content-Security-Policy", content: CONTENT_SECURITY_POLICY },
        injectTo: "head-prepend",
      },
    ],
  };
}

// GitHub Pages serves the site from /<repo>/, so the build reads the base path
// from BASE_PATH; local development keeps the root.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  plugins: [svelte(), tailwindcss(), injectContentSecurityPolicy()],
});
