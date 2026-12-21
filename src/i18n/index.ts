import ptBR from '../data/pt-BR';
import type { LocaleContent, ProjectStatus, TechCategoryId } from '../data/schema';

/**
 * Idiomas do site. PT-BR é o padrão (servido na raiz; em "/np/" e "/dev/" nos ambientes de teste).
 * en-US, en-GB e es entram depois que o PT-BR estiver finalizado.
 */
const base = import.meta.env.BASE_URL;

export const locales = {
  'pt-BR': { label: 'Português (Brasil)', short: 'PT', path: base, ogLocale: 'pt_BR' },
} as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'pt-BR';

export const content: Record<Locale, LocaleContent> = {
  'pt-BR': ptBR,
};

export interface UiStrings {
  skipToContent: string;
  nav: {
    label: string;
    menu: string;
    about: string;
    results: string;
    experience: string;
    tech: string;
    certifications: string;
    projects: string;
    services: string;
    contact: string;
  };
  /** Títulos das seções. O trecho entre asteriscos sai na cor de destaque. */
  headings: Record<
    'about' | 'results' | 'experience' | 'tech' | 'certifications' | 'projects' | 'services',
    string
  >;
  theme: { toggle: string };
  language: { label: string };
  hero: { linkedin: string; github: string; results: string; resume: string };
  experience: {
    current: string;
    present: string;
    periodTodo: string;
    education: string;
  };
  facts: { now: string; certifications: string; location: string };
  tech: {
    categories: Record<TechCategoryId, string>;
  };
  certifications: { verify: string; issuedIn: string };
  projects: { status: Record<ProjectStatus, string>; open: string };
  contact: { email: string; linkedin: string };
  footer: { backToTop: string; rights: string; madeBy: string };
  notFound: { title: string; text: string; home: string };
  externalHint: string;
  months: readonly string[];
}

export const ui: Record<Locale, UiStrings> = {
  'pt-BR': {
    skipToContent: 'Pular para o conteúdo',
    nav: {
      label: 'Navegação principal',
      menu: 'Menu',
      about: 'Sobre',
      results: 'Resultados',
      experience: 'Trajetória',
      tech: 'Tecnologias',
      certifications: 'Certificações',
      projects: 'Projetos',
      services: 'Serviços',
      contact: 'Contato',
    },
    headings: {
      about: 'Confiabilidade é *o meu trabalho*',
      results: 'Resultados *que dá para medir*',
      experience: 'Trajetória *profissional*',
      tech: 'Tecnologias *que eu uso*',
      certifications: 'Conhecimento *certificado*',
      projects: 'Projetos *& Conteúdo*',
      services: 'Serviços *personalizados*',
    },
    theme: { toggle: 'Alternar tema claro/escuro' },
    language: { label: 'Idioma' },
    hero: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
      results: 'Ver resultados',
      resume: 'Baixar currículo',
    },
    experience: {
      current: 'Atual',
      present: 'Atual',
      periodTodo: 'Período a definir',
      education: 'Formação',
    },
    facts: { now: 'Hoje', certifications: 'Certificações', location: 'Base' },
    tech: {
      categories: {
        cloud: 'Cloud',
        iac: 'Infraestrutura como Código',
        containers: 'Containers & Orquestração',
        cicd: 'CI/CD',
        observability: 'Observabilidade',
        os: 'Sistemas Operacionais',
        scripting: 'Linguagens & Scripting',
      },
    },
    certifications: { verify: 'Verificar no Credly', issuedIn: 'Emitida em' },
    projects: {
      status: { 'in-progress': 'Em andamento', 'coming-soon': 'Em breve', done: 'Concluído' },
      open: 'Abrir',
    },
    contact: { email: 'E-mail', linkedin: 'Falar no LinkedIn' },
    footer: {
      backToTop: 'Voltar ao topo',
      rights: 'Todos os direitos reservados.',
      madeBy: 'Desenvolvido por',
    },
    notFound: {
      title: 'Página não encontrada',
      text: 'O endereço que você tentou acessar não existe ou mudou de lugar.',
      home: 'Voltar para o início',
    },
    externalHint: '(abre em nova aba)',
    months: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
  },
};

export function t(locale: Locale): UiStrings {
  return ui[locale];
}

export function getContent(locale: Locale): LocaleContent {
  return content[locale];
}

/** "2026-11" -> "NOV 2026" */
export function formatYearMonth(value: string, locale: Locale): string {
  const [year, month] = value.split('-');
  const label = ui[locale].months[Number(month) - 1] ?? month;
  return `${label} ${year}`;
}
