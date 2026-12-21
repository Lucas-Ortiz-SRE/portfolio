import type { APIRoute } from 'astro';
import { locales } from '../i18n';

/** Sitemap com as versões de idioma (hreflang). Sem dependência extra. */
export const GET: APIRoute = ({ site }) => {
  const entries = Object.entries(locales);
  const alternates = entries
    .map(
      ([code, info]) =>
        `    <xhtml:link rel="alternate" hreflang="${code}" href="${new URL(info.path, site).href}"/>`,
    )
    .join('\n');

  const urls = entries
    .map(
      ([, info]) => `  <url>
    <loc>${new URL(info.path, site).href}</loc>
${alternates}
  </url>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
