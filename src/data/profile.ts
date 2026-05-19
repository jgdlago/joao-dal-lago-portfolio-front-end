import type { Profile } from '@/types/portfolio'

export const profile: Profile = {
  name: 'João Dal Lago',
  headline: 'Back-end Developer & Software Engineer',
  image: '/profile/joao-dal-lago.jpeg',
  location: {
    'pt-BR': 'Passo Fundo/RS · Brasil',
    en: 'Passo Fundo/RS · Brazil',
  },
  availability: {
    'pt-BR': 'Aplicações web · APIs · Sistemas corporativos',
    en: 'Web applications · APIs · Corporate systems',
  },
  summary: {
    'pt-BR':
      'Desenvolvimento de aplicações web, APIs e sistemas de negócio com foco em arquitetura, integrações e manutenção de longo prazo.',
    en: 'Development of web applications, APIs and business systems focused on architecture, integrations and long-term maintenance.',
  },
  extendedSummary: [
    {
      'pt-BR':
        'Desenvolvedor back-end com mais de 5 anos de experiência em sistemas de e-commerce e cooperativas de crédito.',
      en: 'Back-end developer with over 5 years of experience in e-commerce systems and credit unions.',
    },
    {
      'pt-BR':
        'Experiência no desenvolvimento de APIs REST com Laravel e Java/Oracle ATG, além de modelagem, manutenção e otimização de bancos relacionais como PostgreSQL e Oracle.',
      en: 'Experience building REST APIs with Laravel and Java/Oracle ATG, as well as modeling, maintaining and optimizing relational databases such as PostgreSQL and Oracle.',
    },
    {
      'pt-BR':
        'Atuação em novas funcionalidades, revisão de código, correção de bugs, melhorias de performance e sustentação em produção.',
      en: 'Work on new features, code review, bug fixes, performance improvements and production support.',
    },
  ],
  focusAreas: [
    {
      'pt-BR': 'APIs REST, integrações entre sistemas e regras de negócio financeiras.',
      en: 'REST APIs, system integrations and financial business rules.',
    },
    {
      'pt-BR': 'Manutenção evolutiva, sustentação em produção e melhoria de performance.',
      en: 'Evolutionary maintenance, production support and performance improvement.',
    },
    {
      'pt-BR': 'Organização de código, padrões técnicos, revisão e boas práticas.',
      en: 'Code organization, technical standards, review and best practices.',
    },
  ],
  operatingContexts: [
    {
      'pt-BR': 'Cooperativas de crédito e sistemas financeiros com dados sensíveis.',
      en: 'Credit unions and financial systems with sensitive data.',
    },
    {
      'pt-BR': 'E-commerce enterprise em plataformas de alto volume.',
      en: 'Enterprise e-commerce on high-volume platforms.',
    },
    {
      'pt-BR': 'Times ágeis, ambientes Linux e aplicações com Docker.',
      en: 'Agile teams, Linux environments and Docker-based applications.',
    },
  ],
  stack: ['Laravel', 'PHP', 'Java', 'PostgreSQL', 'Docker', 'Vue.js'],
  highlights: [
    { 'pt-BR': '5+ anos de experiência', en: '5+ years of experience' },
    { 'pt-BR': 'Back-end e APIs', en: 'Back-end and APIs' },
    { 'pt-BR': 'E-commerce e financeiro', en: 'E-commerce and finance' },
    { 'pt-BR': 'Laravel · Java · PostgreSQL', en: 'Laravel · Java · PostgreSQL' },
  ],
}
