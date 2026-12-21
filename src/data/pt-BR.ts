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
    // TODO: revisar quando a foto estiver no projeto.
    photoAlt: 'Retrato de Lucas Ortiz',
  },
  about: {
    // TODO: revisar os parágrafos (rascunho montado com os dados do briefing).
    paragraphs: [
      'Sou Site Reliability Engineer no PagBank, no time de Engenharia de Confiabilidade, onde trabalho para manter serviços financeiros disponíveis, observáveis e seguros.',
      'Antes, na CloudDog, uma consultoria especializada em AWS, dei suporte à infraestrutura cloud crítica de mais de 50 contas de clientes nos setores financeiro, fintech, e-commerce, gateways de pagamento, agronegócio e delivery, e fui mentor de mais de 10 estagiários de DevOps.',
      'Sou certificado AWS DevOps Engineer – Professional e FinOps Certified Practitioner. Hoje estudo Kubernetes e Linux a fundo, com a meta de conquistar o título Kubestronaut.',
    ],
    stats: [
      { value: '50+', label: 'contas AWS de clientes suportadas' },
      { value: '10+', label: 'estagiários de DevOps mentorados' },
      { value: '4', label: 'certificações em cloud e FinOps' },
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
    clouddog: {
      role: 'Site Reliability Engineer',
      team: null,
      description: 'Consultoria especializada em AWS.',
      highlights: [
        'Suporte à infraestrutura cloud crítica de mais de 50 contas de clientes nos setores financeiro, fintech, e-commerce, gateways de pagamento, agronegócio e delivery.',
        'Mentoria de mais de 10 estagiários de DevOps.',
        // TODO: 1 ou 2 conquistas com números
      ],
    },
  },
  education: [
    // TODO: formação acadêmica (curso, instituição, período)
  ],
  projects: {
    kubestronaut: {
      name: 'Jornada Kubestronaut',
      description: 'Rumo às cinco certificações Kubernetes da CNCF: KCNA, KCSA, CKA, CKAD e CKS.',
    },
  },
  contact: {
    title: 'Vamos conversar?',
    // TODO: revisar a chamada de contato.
    text: 'Estou aberto a trocar ideias sobre confiabilidade, cloud e automação. O jeito mais rápido de falar comigo é pelo LinkedIn.',
  },
};

export default localeContentSchema.parse(content);
