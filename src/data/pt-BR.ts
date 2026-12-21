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
    role: 'Site Reliability Engineer',
    // TODO: revisar a frase de apresentação.
    tagline:
      'Mantenho sistemas críticos no ar, automatizo a infraestrutura e cuido para que a nuvem custe só o necessário.',
    photoAlt: 'Lucas Ortiz sorrindo, de camiseta laranja, no AWS Summit 2026',
  },
  about: {
    // TODO: revisar os textos desta seção e de `results`.
    paragraphs: [
      'Sou Site Reliability Engineer no PagBank, onde cuido da confiabilidade da Conta Digital. Comecei como estagiário na CloudDog, uma consultoria especializada em AWS, e em menos de um ano me tornei SRE.',
      'Sou formado em Análise e Desenvolvimento de Sistemas, certificado em AWS e FinOps, e hoje estudo Kubernetes e Linux rumo ao título Kubestronaut.',
    ],
    plain: {
      title: 'O que faz um SRE?',
      text: 'Quando você paga um boleto e o app simplesmente funciona, existe engenharia garantindo isso. SRE é essa área: une software e infraestrutura para que o sistema fique no ar, aguente o movimento e volte rápido quando algo falha.',
    },
    pillars: [
      {
        icon: 'eye',
        name: 'Prevenir',
        text: 'Monitoro os sistemas para achar o problema antes do cliente.',
      },
      {
        icon: 'pulse',
        name: 'Responder',
        text: 'Atuo em incidentes e investigo a causa para não repetir.',
      },
      {
        icon: 'pipeline',
        name: 'Automatizar',
        text: 'Transformo trabalho manual em código e pipelines.',
      },
      {
        icon: 'finops',
        name: 'Economizar',
        text: 'Ajusto a nuvem para pagar só pelo que é usado.',
      },
    ],
  },
  results: {
    intro: 'O que mudou na prática no meu trabalho com clientes da CloudDog.',
    deploy: {
      title: 'Deploy 5 vezes mais rápido',
      text: 'Modernizei os pipelines de CI/CD com GitHub Actions e AWS CodePipeline.',
      before: { label: 'Antes', minutes: 40 },
      after: { label: 'Depois', minutes: 8 },
      unit: 'min',
    },
    items: [
      {
        value: '−22%',
        title: 'no custo médio de nuvem',
        text: 'Com rightsizing, Reserved Instances e Savings Plans. Em alguns clientes, a economia chegou a 40%.',
      },
      {
        value: '−60%',
        title: 'no tempo para criar ambientes',
        text: 'Com infraestrutura como código em Terraform e CloudFormation.',
      },
      {
        value: '50+',
        title: 'contas AWS sob cuidado',
        text: 'De finanças, e-commerce, pagamentos, agronegócio e delivery, com plantão 24/7.',
      },
      {
        value: '10+',
        title: 'estagiários treinados',
        text: 'Formação técnica de novos profissionais de DevOps.',
      },
    ],
  },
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
      description: 'Rumo às cinco certificações Kubernetes da CNCF.',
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
  },
  contact: {
    title: 'Vamos conversar?',
    // TODO: revisar a chamada de contato.
    text: 'Tem um projeto, um problema para resolver ou quer trocar ideias sobre confiabilidade, cloud e automação? O jeito mais rápido de falar comigo é pelo LinkedIn.',
  },
};

export default localeContentSchema.parse(content);
