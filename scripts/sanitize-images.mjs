// Trata imagens e PDFs de private/ (ignorado pelo git) e grava versões sem
// metadados (EXIF, GPS, autor, software, ICC) no projeto.
//
//   private/profile.(jpg|png|webp|heic...)  -> src/assets/photo/profile.jpg
//   private/cutout.png (fundo transparente)   -> src/assets/photo/cutout.png
//   private/logos/<nome>.(png|jpg|svg|...)  -> src/assets/logos/<nome>.png
//   private/badges/<nome>.(png|jpg|svg|...) -> src/assets/badges/<nome>.png
//   private/tech/<nome>.(png|jpg|svg|...)   -> src/assets/tech/<nome>.png
//   private/projects/<nome>.(png|jpg|...)   -> src/assets/projects/<nome>.png
//   private/cv.pdf                          -> public/lucas-ortiz-cv.pdf (precisa de pdf-lib)
//
// Uso: npm run images
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, parse } from 'node:path';
import sharp from 'sharp';

const PRIVATE = 'private';
const IMAGE_EXT = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.tif',
  '.tiff',
  '.heic',
  '.svg',
]);

async function listImages(dir) {
  if (!existsSync(dir)) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && IMAGE_EXT.has(extname(e.name).toLowerCase()))
    .map((e) => join(dir, e.name));
}

/** Reencoda sem metadados. sharp descarta EXIF/XMP/IPTC/ICC por padrão. */
function clean(input, { density } = {}) {
  return sharp(input, density ? { density } : {}).rotate(); // aplica a orientação do EXIF antes de descartá-lo
}

async function assertNoMetadata(file) {
  const meta = await sharp(file).metadata();
  const leaked = ['exif', 'xmp', 'iptc', 'icc'].filter((key) => meta[key]);
  if (leaked.length) throw new Error(`${file} ainda tem metadados: ${leaked.join(', ')}`);
}

const done = [];

// Foto do hero
const photo = (await listImages(PRIVATE)).find((f) => parse(f).name.toLowerCase() === 'profile');
if (photo) {
  await mkdir('src/assets/photo', { recursive: true });
  const out = 'src/assets/photo/profile.jpg';
  await clean(photo)
    .resize({ width: 1600, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(out);
  await assertNoMetadata(out);
  done.push(`${photo} -> ${out}`);
}

// Retrato recortado (fundo transparente), usado no hero.
const cutout = (await listImages(PRIVATE)).find((f) => parse(f).name.toLowerCase() === 'cutout');
if (cutout) {
  await mkdir('src/assets/photo', { recursive: true });
  const out = 'src/assets/photo/cutout.png';
  await clean(cutout)
    .resize({ width: 1600, height: 2000, fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(out);
  await assertNoMetadata(out);
  done.push(`${cutout} -> ${out}`);
}

// Logos e badges (SVG é rasterizado: evita SVG com script ou metadados embutidos)
for (const [from, to] of [
  [join(PRIVATE, 'logos'), 'src/assets/logos'],
  [join(PRIVATE, 'badges'), 'src/assets/badges'],
  [join(PRIVATE, 'tech'), 'src/assets/tech'],
  [join(PRIVATE, 'projects'), 'src/assets/projects'],
]) {
  for (const file of await listImages(from)) {
    await mkdir(to, { recursive: true });
    const isSvg = extname(file).toLowerCase() === '.svg';
    const out = join(to, `${parse(file).name.toLowerCase()}.png`);
    let image = clean(file, { density: isSvg ? 384 : undefined });
    // Logos de tecnologia aparecem pequenas: corta a margem vazia para aproveitar o espaço.
    if (to.endsWith('tech')) image = image.trim();
    await image
      .resize({ width: 512, height: 512, fit: 'inside', withoutEnlargement: !isSvg })
      .png({ compressionLevel: 9 })
      .toFile(out);
    await assertNoMetadata(out);
    done.push(`${file} -> ${out}`);
  }
}

// Currículo em PDF (opcional)
const cv = join(PRIVATE, 'cv.pdf');
if (existsSync(cv)) {
  let PDFDocument, PDFName;
  try {
    ({ PDFDocument, PDFName } = await import('pdf-lib'));
  } catch {
    console.error('Para tratar o PDF, instale antes: npm install -D -E pdf-lib');
    process.exit(1);
  }
  const pdf = await PDFDocument.load(await readFile(cv), { updateMetadata: false });
  pdf.setTitle('Currículo · Lucas Ortiz');
  pdf.setAuthor('');
  pdf.setSubject('');
  pdf.setKeywords([]);
  pdf.setCreator('');
  pdf.setProducer('');
  pdf.setCreationDate(new Date(0));
  pdf.setModificationDate(new Date(0));
  // Remove o fluxo XMP, onde editores costumam gravar autor, caminho e software.
  pdf.catalog.delete(PDFName.of('Metadata'));
  const out = 'public/lucas-ortiz-cv.pdf';
  await writeFile(out, await pdf.save({ useObjectStreams: true }));
  done.push(`${cv} -> ${out}`);
}

if (done.length === 0) {
  console.log('Nada para tratar em private/. Veja o README (seção "Imagens").');
} else {
  console.log('Tratados sem metadados:\n- ' + done.join('\n- '));
}
