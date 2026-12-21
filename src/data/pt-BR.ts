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
  // Resumos curtos: o que é a empresa + o principal do trabalho. Os números ficam em about.stats.
  experiences: {
    pagbank: {
      role: 'Engenheiro de Sistemas Pleno (SRE)',
      team: 'Engenharia de Confiabilidade',
      description:
        'Um dos maiores bancos digitais da América Latina. Cuido da confiabilidade do ecossistema de Conta Digital, em todo o ciclo de boletos, TED, extrato e DDA: operações que fazem parte do dia a dia financeiro dos clientes.',
      highlights: [],
    },
    'clouddog-sre': {
      role: 'Site Reliability Engineer Junior',
      team: null,
      description:
        'Consultoria especializada em AWS. Cuidei da infraestrutura de missão crítica de mais de 50 contas de clientes, do setor financeiro ao agronegócio, com automação, Kubernetes, FinOps e resposta a incidentes 24/7.',
      highlights: [],
    },
    'clouddog-estagio': {
      role: 'Estagiário em DevOps',
      team: null,
      description:
        'Apoiei a operação de ambientes AWS com Terraform, CI/CD e observabilidade, base que me levou à efetivação como SRE em menos de um ano.',
      highlights: [],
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
  services: {
    title: 'Serviços Personalizados',
    intro:
      'Cada ambiente tem seu contexto. Por isso, o trabalho começa entendendo o seu cenário e termina em uma solução feita para ele.',
    items: {
      'aws-architecture': {
        name: 'Arquitetura de Soluções na AWS',
        description:
          'Desenho de arquiteturas seguras, escaláveis e resilientes, do zero ou a partir do ambiente que você já tem.',
      },
      finops: {
        name: 'Análise de FinOps',
        description:
          'Diagnóstico dos seus custos na AWS para eliminar desperdícios, com rightsizing, Reserved Instances e Savings Plans.',
      },
      terraform: {
        name: 'Infraestrutura como Código com Terraform',
        description:
          'Projetos na AWS provisionados com Terraform, em módulos reutilizáveis, versionados e fáceis de manter.',
      },
      cicd: {
        name: 'Pipelines de CI/CD',
        description:
          'Criação de pipelines do zero e otimização das que já existem, para entregas mais rápidas e seguras.',
      },
    },
    ctaText: 'Tem um projeto ou um problema para resolver?',
    ctaButton: 'Falar no LinkedIn',
  },
  contact: {
    title: 'Vamos conversar?',
    // TODO: revisar a chamada de contato.
    text: 'Estou aberto a trocar ideias sobre confiabilidade, cloud e automação. O jeito mais rápido de falar comigo é pelo LinkedIn.',
  },
};

export default localeContentSchema.parse(content);
