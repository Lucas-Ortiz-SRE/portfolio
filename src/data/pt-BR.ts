import { localeContentSchema, type LocaleContent } from './schema';

/**
 * Textos em português (Brasil). Edite aqui sem mexer nos componentes.
 * Textos marcados com "TODO: revisar" são rascunhos escritos só com os dados do
 * briefing: confira e ajuste com a sua voz.
 */
const content: LocaleContent = {
  meta: {
    title: 'Lucas Ortiz · Site Reliability Engineer',
    description:
      'Lucas Ortiz, Site Reliability Engineer. Confiabilidade, automação e infraestrutura em nuvem AWS para sistemas críticos.',
  },
  hero: {
    greeting: 'Olá, eu sou',
    role: 'Site Reliability Engineer',
    // TODO: revisar a frase de apresentação.
    tagline:
      'Cuido para que sistemas críticos fiquem de pé: confiabilidade, automação e infraestrutura em nuvem.',
    photoAlt: 'Lucas Ortiz sorrindo, de camiseta laranja, no AWS Summit 2026',
  },
  about: {
    // TODO: revisar os parágrafos (rascunho montado com os dados do briefing).
    paragraphs: [
      'Sou Site Reliability Engineer no PagBank, no time de Engenharia de Confiabilidade, onde trabalho para manter serviços financeiros disponíveis, observáveis e seguros.',
      'Antes, na CloudDog, uma consultoria especializada em AWS, entrei como estagiário e me tornei SRE. Cuidei de ambientes de missão crítica de mais de 50 contas de clientes, do provisionamento com infraestrutura como código ao plantão 24/7, e treinei mais de 10 estagiários de DevOps.',
      'Sou formado em Análise e Desenvolvimento de Sistemas e tenho certificações em AWS e FinOps. Hoje aprofundo meus estudos em Kubernetes e Linux, com a meta de conquistar o título Kubestronaut.',
    ],
    stats: [
      { value: '50+', label: 'contas AWS de clientes em ambientes de missão crítica' },
      { value: '22%', label: 'de redução média no custo de infraestrutura cloud' },
      { value: '40 → 8 min', label: 'no tempo de deploy, com pipelines modernizados' },
      { value: '10+', label: 'estagiários de DevOps treinados' },
    ],
  },
  experiences: {
    pagbank: {
      role: 'Engenheiro de Sistemas Pleno (SRE)',
      team: 'Engenharia de Confiabilidade',
      description: null,
      highlights: [
        // TODO: 2 ou 3 bullets de impacto no PagBank
      ],
    },
    'clouddog-sre': {
      role: 'Site Reliability Engineer Junior',
      team: null,
      description:
        'Consultoria especializada em AWS. Infraestrutura de ponta a ponta para mais de 50 contas de clientes dos setores financeiro, fintech, e-commerce, gateways de pagamento, agronegócio e delivery.',
      highlights: [
        'Reduzi o tempo de deploy de 40 para 8 minutos e o de provisionamento de ambientes em 60%, modernizando pipelines de CI/CD e infraestrutura como código.',
        'Liderei iniciativas de FinOps com redução média de 22% no custo de infraestrutura cloud e economias de até 40% em clientes específicos.',
        'Operei e escalei clusters Kubernetes (Amazon EKS) com GitOps, mantendo alta disponibilidade em produção.',
        'Atuei em plantão 24/7, com resposta a incidentes e análises post-mortem, e treinei mais de 10 estagiários de DevOps.',
      ],
    },
    'clouddog-estagio': {
      role: 'Estagiário em DevOps',
      team: null,
      description: null,
      highlights: [
        'Apoiei o provisionamento e a manutenção de ambientes AWS com Terraform.',
        'Participei da criação e da manutenção de pipelines de CI/CD com GitHub Actions.',
        'Auxiliei no monitoramento com Datadog e CloudWatch e na documentação técnica de incidentes.',
      ],
    },
  },
  education: [
    {
      course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      institution: 'Universidade de Mogi das Cruzes',
      period: 'JAN 2024 → JUL 2026',
    },
  ],
  projects: {
    kubestronaut: {
      name: 'Jornada Kubestronaut',
      description: 'Rumo às cinco certificações Kubernetes da CNCF: KCNA, KCSA, CKA, CKAD e CKS.',
    },
    kubetux: {
      name: 'KubeTux',
      description:
        'Meu canal no YouTube sobre Linux, containers, Kubernetes, observabilidade e cloud, com exemplos práticos do dia a dia de SRE e DevOps.',
    },
    'terraform-modules': {
      name: 'Módulos Terraform',
      description: 'Repositório com vários módulos em Terraform.',
    },
  },
  contact: {
    title: 'Vamos conversar?',
    // TODO: revisar a chamada de contato.
    text: 'Estou aberto a trocar ideias sobre confiabilidade, cloud e automação. O jeito mais rápido de falar comigo é pelo LinkedIn.',
  },
};

export default localeContentSchema.parse(content);
