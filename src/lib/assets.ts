import type { ImageMetadata } from 'astro';

type ImageModule = { default: ImageMetadata };

// Imagens já tratadas (sem metadados) pelo `npm run images`.
const photos = import.meta.glob<ImageModule>('../assets/photo/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});
const logos = import.meta.glob<ImageModule>('../assets/logos/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
});
const badges = import.meta.glob<ImageModule>('../assets/badges/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
});

const tech = import.meta.glob<ImageModule>('../assets/tech/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

const projects = import.meta.glob<ImageModule>('../assets/projects/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

function byName(modules: Record<string, ImageModule>, name: string | null) {
  if (!name) return null;
  const entry = Object.entries(modules).find(([path]) => {
    const file = path.split('/').pop() ?? '';
    return file.replace(/\.[^.]+$/, '') === name;
  });
  return entry ? entry[1].default : null;
}

/** Nome informado nos dados mas sem arquivo é erro de digitação: quebra o build. */
function required(modules: Record<string, ImageModule>, name: string | null) {
  const image = byName(modules, name);
  if (name && !image) throw new Error(`Imagem "${name}" não encontrada em src/assets/.`);
  return image;
}

/** Foto do hero: src/assets/photo/profile.(jpg|png|webp|avif). */
export const getProfilePhoto = () => byName(photos, 'profile');
export const getLogo = (name: string | null) => required(logos, name);
export const getBadge = (name: string | null) => required(badges, name);
export const getTechLogo = (name: string | null) => required(tech, name);
export const getProjectImage = (name: string | null) => required(projects, name);
