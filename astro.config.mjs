// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Final URL is decided at deploy time (GitHub Pages / Vercel). If deployed as a
  // GitHub Pages *project* site, also set `base: '/<repo-name>'` — all internal
  // links go through `url()` in src/lib/url.ts, so nothing else needs to change.
  site: 'https://ahmadjan223.github.io',
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
