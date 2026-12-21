// Garante que o HTML gerado não tem script/estilo inline, para a CSP
// (script-src 'self'; style-src 'self') funcionar sem 'unsafe-inline'.
// Roda automaticamente depois do `astro build`.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';
const ALLOWED_SCRIPT_TYPES = new Set(['application/ld+json']);

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

const problems = [];
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');

  for (const match of html.matchAll(/<script\b([^>]*)>/gi)) {
    const attrs = match[1] ?? '';
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1]?.toLowerCase();
    const hasSrc = /\bsrc\s*=/i.test(attrs);
    if (!hasSrc && !(type && ALLOWED_SCRIPT_TYPES.has(type))) {
      problems.push(`${file}: <script> inline`);
    }
  }
  if (/<style\b/i.test(html)) problems.push(`${file}: <style> inline`);
  if (/\sstyle\s*=/i.test(html)) problems.push(`${file}: atributo style= inline`);
  if (/\son[a-z]+\s*=/i.test(html)) problems.push(`${file}: handler on*= inline`);
  if (/href\s*=\s*["']?\s*javascript:/i.test(html)) problems.push(`${file}: link javascript:`);
}

if (problems.length > 0) {
  console.error('Conteúdo inline encontrado (quebraria a CSP):\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('check-no-inline: nenhum script/estilo inline no dist/.');
