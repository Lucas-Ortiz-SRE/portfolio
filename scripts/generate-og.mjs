// Gera a imagem de compartilhamento (Open Graph 1200x630) e o apple-touch-icon.
// Uso: npm run og  (os PNGs gerados são commitados em public/)
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const name = 'Lucas Ortiz';
const role = 'Site Reliability Engineer';
const line = 'Confiabilidade · Cloud AWS · Automação';

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="85%" cy="10%" r="60%">
      <stop offset="0" stop-color="#f5b544" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#f5b544" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="#334056"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#0b0f17"/>
  <rect width="1200" height="630" fill="url(#dots)" opacity="0.55"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="80" y="96" width="64" height="64" rx="12" fill="#f5b544" fill-opacity="0.14"/>
  <path d="M98 114l14 14-14 14" fill="none" stroke="#f5b544" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M118 144h12" stroke="#e7ecf3" stroke-width="6" stroke-linecap="round"/>
  <text x="80" y="330" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="104" font-weight="800" fill="#e7ecf3" letter-spacing="-3">${name}</text>
  <text x="84" y="410" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="48" font-weight="600" fill="#f5b544">${role}</text>
  <text x="84" y="520" font-family="'JetBrains Mono', Consolas, monospace" font-size="28" fill="#9aa6b8">$ ${line}</text>
  <rect x="0" y="622" width="1200" height="8" fill="#f5b544"/>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og.png');

const favicon = await readFile('public/favicon.svg');
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');

console.log('Gerados: public/og.png e public/apple-touch-icon.png');
