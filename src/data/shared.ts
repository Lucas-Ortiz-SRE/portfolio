import { sharedSchema, type Shared } from './schema';

/**
 * Dados que não mudam entre idiomas: links, datas, tecnologias, certificações.
 * Os textos traduzíveis ficam em `pt-BR.ts` (e futuramente nos outros idiomas).
 *
 * Para adicionar uma experiência: inclua um item em `experiences` (mais recente no
 * topo) e um texto com o mesmo `id` em `experiences` de cada arquivo de idioma.
 */
const shared: Shared = {
  name: 'Lucas Ortiz',
  // TODO: confirmar a região exibida.
  location: 'São Paulo, Brasil',
  links: {
    // TODO: URL do perfil do LinkedIn (ex.: https://www.linkedin.com/in/seu-usuario/).
    linkedin: null,
    github: 'https://github.com/Lucas-Ortiz-SRE',
    // TODO: e-mail alias dedicado ao site (ou deixar null para esconder).
    email: null,
    // TODO: currículo em PDF tratado (ex.: '/lucas-ortiz-cv.pdf') ou null para esconder o botão.
    resume: null,
  },
  experiences: [
    {
      id: 'pagbank',
      company: 'PagBank',
      logo: null, // TODO: logo do PagBank em src/assets/logos/pagbank.(png|svg)
      start: '2026-11',
      end: null,
      current: true,
      tags: [], // TODO: tecnologias principais no PagBank
    },
    {
      id: 'clouddog',
      company: 'CloudDog',
      logo: null, // TODO: logo da CloudDog em src/assets/logos/clouddog.(png|svg)
      start: null, // TODO: início na CloudDog (AAAA-MM)
      end: null, // TODO: fim na CloudDog (AAAA-MM)
      current: false,
      tags: ['AWS'], // TODO: confirmar/completar as tecnologias principais
    },
    // TODO: experiências anteriores
  ],
  tech: {
    // TODO: confirmar a lista completa. Itens abaixo vieram dos exemplos do briefing.
    cloud: [{ name: 'AWS', icon: null, level: 'daily' }],
    iac: [
      { name: 'Terraform', icon: 'terraform', level: 'daily' },
      { name: 'Ansible', icon: 'ansible', level: 'daily' },
    ],
    containers: [{ name: 'Kubernetes', icon: 'kubernetes', level: 'learning' }],
    cicd: [],
    observability: [],
    os: [{ name: 'Linux', icon: 'linux', level: 'learning' }],
    scripting: [],
  },
  certifications: [
    {
      id: 'aws-devops-pro',
      name: 'AWS Certified DevOps Engineer – Professional',
      issuer: 'Amazon Web Services',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link de verificação no Credly
      badge: null, // TODO: imagem do badge em src/assets/badges/
    },
    {
      id: 'aws-sysops',
      name: 'AWS Certified SysOps Administrator – Associate',
      issuer: 'Amazon Web Services',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link Credly
      badge: null, // TODO: badge
    },
    {
      id: 'aws-ccp',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link Credly
      badge: null, // TODO: badge
    },
    {
      id: 'finops-practitioner',
      name: 'FinOps Certified Practitioner',
      issuer: 'FinOps Foundation',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link Credly
      badge: null, // TODO: badge
    },
  ],
  projects: [
    { id: 'kubestronaut', url: null, status: 'in-progress' },
    // TODO: projetos e conteúdos (repositórios, artigos, palestras)
  ],
};

export default sharedSchema.parse(shared);
