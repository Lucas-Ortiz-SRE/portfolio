// @ts-check
import { defineConfig } from 'astro/config';

// TODO: trocar pelo endereço final do site quando o deploy estiver definido.
const SITE_URL = 'https://lucasortiz.pages.dev';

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
