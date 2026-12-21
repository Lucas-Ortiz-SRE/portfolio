import type { APIRoute } from 'astro';
import shared from '../../data/shared';

/**
 * security.txt (RFC 9116), gerado no build para o campo Expires nunca vencer
 * enquanto o site for publicado pelo menos uma vez por ano.
 */
export const GET: APIRoute = ({ site }) => {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);

  // TODO: trocar pelo e-mail alias dedicado ao site (shared.links.email).
  const contact = shared.links.email ? `mailto:${shared.links.email}` : shared.links.github;
  if (!contact) throw new Error('security.txt precisa de um contato (e-mail alias ou GitHub).');

  const body = [
    `Contact: ${contact}`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: pt, en',
    `Canonical: ${new URL('/.well-known/security.txt', site).href}`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
