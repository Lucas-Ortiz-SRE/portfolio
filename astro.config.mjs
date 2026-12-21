// @ts-check
import { defineConfig } from 'astro/config';

const SITE_URL = 'https://lucas-ortiz-engineer.github.io';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Nada de CSS inline: permite CSP com style-src 'self' sem 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Nenhum asset vira data: URI ou script inline.
      assetsInlineLimit: 0,
    },
  },
});
