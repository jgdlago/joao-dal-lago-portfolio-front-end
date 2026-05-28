import type { Project } from '@/types/portfolio'

export const projects: Project[] = [
  {
    slug: 'magic-book-game',
    title: 'As Aventuras de Nina e Tito: Em Busca do Livro Mágico',
    type: { 'pt-BR': 'Mobile Game · Impacto Social', en: 'Mobile Game · Social Impact' },
    summary: {
      'pt-BR': 'Jogo infantil em Flutter/Flame com gestão de turmas e estatísticas.',
      en: 'Children’s game in Flutter/Flame with class management and statistics.',
    },
    description: {
      'pt-BR':
        'Projeto de TCC desenvolvido em Flutter/Flame, com base no estudo de mestrado de Jussara Besutti, voltado a uma abordagem lúdica e educativa para prevenção e identificação de possíveis casos de violência sexual infantil. A solução inclui o jogo infantil e um painel administrativo para professores e profissionais acompanharem estatísticas, tendências e a visão geral das turmas de players.',
      en: 'Final undergraduate project developed in Flutter/Flame, based on Jussara Besutti’s master’s research, focused on a playful and educational approach to preventing and identifying possible cases of child sexual violence. The solution includes the children’s game and an admin panel for teachers and professionals to monitor statistics, trends and an overview of player groups.',
    },
    stack: ['Flutter', 'Flame', 'Dart', 'Mobile', 'Game Development', 'Gestão de turmas'],
    highlights: [
      {
        'pt-BR': 'Projeto de TCC com aplicação mobile e painel administrativo.',
        en: 'Final undergraduate project with mobile app and admin panel.',
      },
      {
        'pt-BR': 'Jogo infantil desenvolvido com Flutter, Dart e Flame.',
        en: 'Children’s game developed with Flutter, Dart and Flame.',
      },
      {
        'pt-BR': 'Gestão de turmas de players por professores e profissionais.',
        en: 'Player group management for teachers and professionals.',
      },
      {
        'pt-BR': 'Acompanhamento de estatísticas, tendências e visão geral das turmas.',
        en: 'Monitoring of statistics, trends and group overview.',
      },
      {
        'pt-BR': 'Base conceitual no estudo de mestrado de Jussara Besutti.',
        en: 'Conceptual base from Jussara Besutti’s master’s research.',
      },
    ],
    images: [
      {
        alt: {
          'pt-BR': 'Tela inicial do jogo Magic Book Game',
          en: 'Magic Book Game home screen',
        },
        caption: {
          'pt-BR': 'Tela de apresentação do jogo infantil.',
          en: 'Children’s game presentation screen.',
        },
      },
      {
        alt: {
          'pt-BR': 'Painel de gestão de turmas do Magic Book Game',
          en: 'Magic Book Game class management panel',
        },
        caption: {
          'pt-BR': 'Painel administrativo para gestão de turmas.',
          en: 'Admin panel for class management.',
        },
      },
      {
        alt: {
          'pt-BR': 'Tela de estatísticas dos jogadores do Magic Book Game',
          en: 'Magic Book Game player statistics screen',
        },
        caption: {
          'pt-BR': 'Visualização de estatísticas e tendências dos players.',
          en: 'Player statistics and trends view.',
        },
      },
    ],
    repositoryUrl: 'https://github.com/jgdlago/magic-book-game',
  },
  {
    slug: 'architecture-portfolio',
    title: 'Portfolio para arquitetura',
    type: { 'pt-BR': 'Portfolio administrável', en: 'Manageable Portfolio' },
    summary: {
      'pt-BR': 'Portfolio em produção com painel administrativo, conteúdo e mensagens.',
      en: 'Production portfolio with admin panel, content management and messages.',
    },
    description: {
      'pt-BR':
        'Portfolio profissional para arquitetura com interface pública em Vue.js e painel administrativo completo para gestão de conteúdo. A solução permite cadastrar projetos, imagens e informações institucionais, customizar layout e design sem alteração direta no código e centralizar mensagens recebidas pelo site.',
      en: 'Professional architecture portfolio with a public Vue.js interface and a complete admin panel for content management. The solution allows projects, images and institutional information to be managed, layout and design to be customized without direct code changes, and messages received through the website to be centralized.',
    },
    stack: ['Vue.js', 'Laravel', 'PostgreSQL', 'Supabase Storage', 'Vercel', 'Render'],
    highlights: [
      { 'pt-BR': 'Interface pública em Vue.js.', en: 'Public interface in Vue.js.' },
      { 'pt-BR': 'API e painel administrativo em Laravel.', en: 'Laravel API and admin panel.' },
      {
        'pt-BR': 'Gestão de projetos, imagens e informações institucionais.',
        en: 'Management of projects, images and institutional information.',
      },
      {
        'pt-BR': 'Customização de layout e design pelo painel.',
        en: 'Layout and design customization through the admin panel.',
      },
      {
        'pt-BR': 'Serviço de mensagens para contatos recebidos pelo site.',
        en: 'Messaging service for contacts received through the website.',
      },
      {
        'pt-BR': 'Deploy realizado e aplicação em produção.',
        en: 'Deployed application running in production.',
      },
    ],
    images: [
      {
        src: '/projects/architecture-portfolio/public-interface.png',
        alt: {
          'pt-BR': 'Página pública do portfolio de arquitetura',
          en: 'Architecture portfolio public page',
        },
        caption: {
          'pt-BR': 'Tela administrativa para organizar e personalizar o conteúdo do portfolio.',
          en: 'Admin screen for organizing and customizing the portfolio content.',
        },
      },
      {
        src: '/projects/architecture-portfolio/admin-content.png',
        alt: {
          'pt-BR': 'Painel administrativo do portfolio de arquitetura',
          en: 'Architecture portfolio admin panel',
        },
        caption: {
          'pt-BR':
            'Tela de personalização visual com paleta de cores, tipografia e opções de layout.',
          en: 'Visual customization screen with color palette, typography and layout options.',
        },
      },
      {
        src: '/projects/architecture-portfolio/messages.png',
        alt: {
          'pt-BR': 'Sistema de mensagens do portfolio de arquitetura',
          en: 'Architecture portfolio messaging system',
        },
        caption: {
          'pt-BR': 'Dashboard administrativo para acompanhamento de acessos do portfolio.',
          en: 'Admin dashboard for tracking portfolio access metrics.',
        },
      },
    ],
  },
]
