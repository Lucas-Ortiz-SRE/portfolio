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
  location: 'São Paulo, Brasil',
  links: {
    linkedin: 'https://www.linkedin.com/in/ortiz-cloud',
    github: 'https://github.com/lucas-ortiz-engineer',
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
      tags: [
        'AWS',
        'Kubernetes',
        'Terraform',
        'Argo CD',
        'Datadog',
        'Grafana',
        'Prometheus',
        'Go',
        'Python',
      ],
    },
    {
      id: 'clouddog-sre',
      company: 'CloudDog',
      logo: 'clouddog',
      start: '2025-07',
      end: '2026-11',
      current: false,
      tags: [
        'AWS',
        'Kubernetes (EKS)',
        'Terraform',
        'CloudFormation',
        'GitHub Actions',
        'Argo CD',
        'Helm',
      ],
    },
    {
      id: 'clouddog-estagio',
      company: 'CloudDog',
      logo: 'clouddog',
      start: '2024-09',
      end: '2025-07',
      current: false,
      tags: ['AWS', 'Terraform', 'GitHub Actions', 'Datadog', 'CloudWatch', 'Docker', 'Python'],
    },
  ],
  tech: {
    cloud: [
      { name: 'AWS', logo: 'aws' },
      { name: 'Azure', logo: 'azure' },
    ],
    iac: [
      { name: 'Terraform', logo: 'terraform' },
      { name: 'Ansible', logo: 'ansible' },
    ],
    containers: [
      { name: 'Kubernetes', logo: 'kubernetes' },
      { name: 'Docker', logo: 'docker' },
    ],
    cicd: [
      { name: 'Argo CD', logo: 'argocd' },
      { name: 'Jenkins', logo: 'jenkins' },
      { name: 'GitHub', logo: 'github' },
      { name: 'GitLab', logo: 'gitlab' },
    ],
    observability: [
      { name: 'Datadog', logo: 'datadog' },
      { name: 'Grafana', logo: 'grafana' },
      { name: 'Prometheus', logo: 'prometheus' },
    ],
    os: [
      { name: 'Linux', logo: 'linux' },
      { name: 'Windows', logo: 'windows' },
    ],
    scripting: [
      { name: 'Go', logo: 'golang' },
      { name: 'Python', logo: 'python' },
    ],
  },
  certifications: [
    {
      id: 'aws-devops-pro',
      name: 'AWS Certified DevOps Engineer – Professional',
      issuer: 'Amazon Web Services',
      year: 2025,
      credlyUrl: 'https://www.credly.com/badges/b2449a65-ed05-43c7-bf79-41f197db8790',
      badge: 'aws-devops-pro',
    },
    {
      id: 'aws-sysops',
      name: 'AWS Certified SysOps Administrator – Associate',
      issuer: 'Amazon Web Services',
      year: 2025,
      credlyUrl: 'https://www.credly.com/badges/d7a3c4f4-848c-495a-92aa-598c6958c167',
      badge: 'aws-sysops',
    },
    {
      id: 'aws-ccp',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: 2024,
      credlyUrl: 'https://www.credly.com/badges/e413dd71-13da-4f21-8956-b37667589eaf',
      badge: 'aws-ccp',
    },
    {
      id: 'finops-practitioner',
      name: 'FinOps Certified Practitioner',
      issuer: 'FinOps Foundation',
      year: 2025,
      credlyUrl: 'https://www.credly.com/badges/52bace39-3132-43de-9081-67df71d3bfd1',
      badge: 'finops-practitioner',
    },
  ],
  projects: [
    // TODO: link do canal quando estiver no ar.
    { id: 'kubetux', url: null, status: 'coming-soon', image: 'kubetux', tags: [] },
    {
      id: 'kubestronaut',
      url: null,
      status: 'in-progress',
      image: null,
      tags: ['KCNA', 'KCSA', 'CKA', 'CKAD', 'CKS'],
    },
    // TODO: link do repositório quando for publicado.
    { id: 'terraform-modules', url: null, status: 'coming-soon', image: null, tags: [] },
    // TODO: projetos e conteúdos (repositórios, artigos, palestras)
  ],
  services: [
    { id: 'aws-architecture', icon: 'architecture' },
    { id: 'finops', icon: 'finops' },
    { id: 'terraform', icon: 'iac' },
    { id: 'cicd', icon: 'pipeline' },
  ],
};

export default sharedSchema.parse(shared);
