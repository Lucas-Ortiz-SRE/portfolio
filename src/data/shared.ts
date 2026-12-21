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
      logo: 'pagbank',
      start: '2026-11',
      end: null,
      current: true,
      tags: [], // TODO: tecnologias principais no PagBank
    },
    {
      id: 'clouddog',
      company: 'CloudDog',
      logo: 'clouddog',
      start: null, // TODO: início na CloudDog (AAAA-MM)
      end: null, // TODO: fim na CloudDog (AAAA-MM)
      current: false,
      tags: ['AWS'], // TODO: confirmar/completar as tecnologias principais
    },
    // TODO: experiências anteriores
  ],
  tech: {
    // TODO: confirmar o nível de cada item ('daily' = dia a dia, 'learning' = estudando).
    cloud: [{ name: 'AWS', logo: 'aws', level: 'daily' }],
    iac: [{ name: 'Ansible', logo: 'ansible', level: 'daily' }],
    containers: [{ name: 'Kubernetes', logo: 'kubernetes', level: 'learning' }],
    cicd: [
      { name: 'Argo CD', logo: 'argocd', level: 'daily' },
      { name: 'Jenkins', logo: 'jenkins', level: 'daily' },
      { name: 'GitHub', logo: 'github', level: 'daily' },
      { name: 'GitLab', logo: 'gitlab', level: 'daily' },
    ],
    observability: [
      { name: 'Datadog', logo: 'datadog', level: 'daily' },
      { name: 'Grafana', logo: 'grafana', level: 'daily' },
      { name: 'Prometheus', logo: 'prometheus', level: 'daily' },
    ],
    os: [
      { name: 'Linux', logo: 'linux', level: 'learning' },
      { name: 'Windows', logo: 'windows', level: 'daily' },
    ],
    scripting: [
      { name: 'Go', logo: 'golang', level: 'daily' },
      { name: 'Python', logo: 'python', level: 'daily' },
    ],
  },
  certifications: [
    {
      id: 'aws-devops-pro',
      name: 'AWS Certified DevOps Engineer – Professional',
      issuer: 'Amazon Web Services',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link de verificação no Credly
      badge: 'aws-devops-pro',
    },
    {
      id: 'aws-sysops',
      name: 'AWS Certified SysOps Administrator – Associate',
      issuer: 'Amazon Web Services',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link Credly
      badge: 'aws-sysops',
    },
    {
      id: 'aws-ccp',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link Credly
      badge: 'aws-ccp',
    },
    {
      id: 'finops-practitioner',
      name: 'FinOps Certified Practitioner',
      issuer: 'FinOps Foundation',
      year: null, // TODO: ano
      credlyUrl: null, // TODO: link Credly
      badge: 'finops-practitioner',
    },
  ],
  projects: [
    { id: 'kubestronaut', url: null, status: 'in-progress' },
    // TODO: projetos e conteúdos (repositórios, artigos, palestras)
  ],
};

export default sharedSchema.parse(shared);
