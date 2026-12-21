import { z } from 'astro/zod';

/**
 * Schema do conteúdo do site. Cada idioma tem um arquivo (ex.: `pt-BR.ts`) que
 * precisa passar por este schema: se faltar um campo, o build quebra.
 * Dados que não mudam por idioma ficam em `shared.ts`.
 */

/** Mês no formato AAAA-MM (ex.: "2026-11"). `null` = ainda não informado (TODO). */
export const yearMonth = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use o formato AAAA-MM, ex.: 2026-11');

const httpsUrl = z.url({ protocol: /^https$/ });

/** Link opcional: `null` esconde o botão/link correspondente. */
const optionalUrl = httpsUrl.nullable();

export const linksSchema = z.object({
  linkedin: optionalUrl,
  github: optionalUrl,
  /** Alias de e-mail dedicado ao site. Nunca o e-mail pessoal. */
  email: z.email().nullable(),
  /** PDF do currículo já tratado (sem metadados), servido de /public. */
  resume: z.string().startsWith('/').nullable(),
});

export const experienceSharedSchema = z.object({
  id: z.string(),
  company: z.string(),
  /** Nome do arquivo em src/assets/logos/ (sem extensão), ou null para monograma. */
  logo: z.string().nullable(),
  start: yearMonth.nullable(),
  /** null = emprego atual. */
  end: yearMonth.nullable(),
  current: z.boolean(),
  tags: z.array(z.string()),
});

export const techSchema = z.object({
  name: z.string(),
  /** Nome do arquivo em src/assets/tech/ (sem extensão). null = só texto. */
  logo: z.string().nullable(),
});

export const techCategoryId = z.enum([
  'cloud',
  'iac',
  'containers',
  'cicd',
  'observability',
  'os',
  'scripting',
]);

export const certificationSchema = z.object({
  id: z.string(),
  name: z.string(),
  issuer: z.string(),
  year: z.number().int().min(2000).max(2100).nullable(),
  credlyUrl: optionalUrl,
  /** Nome do arquivo em src/assets/badges/ (sem extensão), ou null. */
  badge: z.string().nullable(),
});

export const projectStatus = z.enum(['in-progress', 'coming-soon', 'done']);

/** Ícones de src/lib/icons.ts usados na seção de serviços. */
export const serviceIcon = z.enum(['architecture', 'finops', 'iac', 'pipeline']);

/** Ícones de src/lib/icons.ts usados nos pilares da seção Sobre. */
export const pillarIcon = z.enum(['eye', 'pulse', 'pipeline', 'finops']);

export const sharedSchema = z.object({
  name: z.string(),
  /** Apenas a região. Nunca endereço. */
  location: z.string(),
  links: linksSchema,
  experiences: z.array(experienceSharedSchema),
  tech: z.record(techCategoryId, z.array(techSchema)),
  certifications: z.array(certificationSchema),
  projects: z.array(
    z.object({
      id: z.string(),
      url: optionalUrl,
      status: projectStatus,
      /** Nome do arquivo em src/assets/projects/ (sem extensão), ou null. */
      image: z.string().nullable(),
      /** Etapas ou siglas mostradas no cartão. */
      tags: z.array(z.string()),
    }),
  ),
  services: z.array(z.object({ id: z.string(), icon: serviceIcon })),
});

/** Textos traduzíveis. As chaves de experiência/projeto batem com os `id` de shared.ts. */
export const localeContentSchema = z.object({
  meta: z.object({
    title: z.string(),
    description: z.string().max(170),
  }),
  hero: z.object({
    role: z.string(),
    tagline: z.string(),
    photoAlt: z.string(),
  }),
  about: z.object({
    paragraphs: z.array(z.string()).min(1).max(4),
    /** Explicação da profissão para quem não é da área. */
    plain: z.object({ title: z.string(), text: z.string() }),
    pillars: z.array(z.object({ icon: pillarIcon, name: z.string(), text: z.string() })).max(4),
  }),
  results: z.object({
    intro: z.string(),
    /** Comparação antes/depois, desenhada em barras. */
    deploy: z.object({
      title: z.string(),
      text: z.string(),
      before: z.object({ label: z.string(), minutes: z.number().positive() }),
      after: z.object({ label: z.string(), minutes: z.number().positive() }),
      unit: z.string(),
    }),
    items: z.array(z.object({ value: z.string(), title: z.string(), text: z.string() })).max(4),
  }),
  experiences: z.record(
    z.string(),
    z.object({
      role: z.string(),
      team: z.string().nullable(),
      description: z.string().nullable(),
      highlights: z.array(z.string()).max(4),
    }),
  ),
  education: z.array(
    z.object({
      course: z.string(),
      institution: z.string(),
      period: z.string(),
    }),
  ),
  projects: z.record(
    z.string(),
    z.object({
      name: z.string(),
      description: z.string(),
    }),
  ),
  services: z.object({
    intro: z.string(),
    items: z.record(z.string(), z.object({ name: z.string(), description: z.string() })),
  }),
  contact: z.object({
    title: z.string(),
    text: z.string(),
  }),
});

export type Shared = z.infer<typeof sharedSchema>;
export type LocaleContent = z.infer<typeof localeContentSchema>;
export type Experience = Shared['experiences'][number];
export type Tech = z.infer<typeof techSchema>;
export type TechCategoryId = z.infer<typeof techCategoryId>;
export type Certification = z.infer<typeof certificationSchema>;
export type ProjectStatus = z.infer<typeof projectStatus>;
