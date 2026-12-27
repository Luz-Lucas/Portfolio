import type { SiteContent } from './types';

/**
 * Conteúdo padrão do site (vem do portfólio anterior, Luz-Lucas/Portfolio).
 * Cada seção salva no admin substitui a correspondente daqui.
 */
export const SEED_CONTENT: SiteContent = {
  readme: {
    body:
      'Olá! Eu sou o **Lucas Luz**, estudante de Engenharia de Software no Inatel e desenvolvedor freelancer front-end em Minas Gerais.\n\n' +
      'Clique nos ícones à esquerda para ver meus projetos, skills e experiência. ' +
      'Prefere ir direto ao ponto? Abra o **Currículo.pdf** ou o **Contato**.',
  },
  about: {
    name: 'Lucas Luz',
    role: 'Desenvolvedor Freelancer · Front-end',
    bio:
      'Estudante de Engenharia de Software no Inatel e desenvolvedor freelancer em Minas Gerais. ' +
      'Construo aplicações voltadas ao cliente com React e TypeScript, com foco em interfaces responsivas, acessíveis e performáticas.\n\n' +
      'Venho me expandindo para full-stack (Node.js, APIs REST e bancos de dados) e também estudo cibersegurança e gestão de projetos. ' +
      'Trabalho bem em times ágeis, valorizando revisões de código e pair programming para entregar um trabalho de qualidade.\n\n' +
      'Português nativo · inglês fluente.',
    location: 'Minas Gerais, Brasil',
    availability: 'Disponível para projetos freelance e estágio',
    photoUrl: '/images/foto.webp',
  },
  contact: {
    email: 'contato.lucaspmluz@gmail.com',
    linkedin: 'https://www.linkedin.com/in/lucas-luz-0b0368432/',
    github: 'https://github.com/Luz-Lucas',
  },
  // Visão geral, sem listar cada biblioteca: os detalhes técnicos ficam para a entrevista.
  skills: [
    {
      group: 'Front-end',
      description: 'Interfaces responsivas e acessíveis com React e TypeScript.',
      items: [{ name: 'React' }, { name: 'TypeScript' }, { name: 'JavaScript' }, { name: 'HTML e CSS' }],
    },
    {
      group: 'Interface e design',
      description: 'Do layout no Figma ao componente pronto, em qualquer tela.',
      items: [{ name: 'Tailwind CSS' }, { name: 'Design responsivo' }, { name: 'Figma' }],
    },
    {
      group: 'Back-end',
      description: 'Base para integrar o front-end com APIs e bancos de dados.',
      items: [{ name: 'Node.js' }, { name: 'APIs REST' }, { name: 'Bancos de dados' }],
    },
    {
      group: 'Qualidade e ferramentas',
      description: 'Código testado, rápido e versionado.',
      items: [{ name: 'Testes automatizados' }, { name: 'Performance e acessibilidade' }, { name: 'Git' }],
    },
    {
      group: 'Processos e segurança',
      description: 'Automação de processos, gestão de projetos e fundamentos de cibersegurança.',
      items: [{ name: 'ServiceNow' }, { name: 'Gestão de projetos ágeis' }, { name: 'Cibersegurança' }],
    },
  ],
  experience: [
    {
      kind: 'job',
      title: 'Desenvolvedor Freelancer',
      org: 'Autônomo',
      start: '2023',
      end: null,
      description: 'Desenvolvimento de aplicações web para clientes independentes, do front-end ao back-end.',
      highlights: [
        'Entrega de projetos ponta a ponta, do levantamento de requisitos à implantação',
        'Front-end em React e TypeScript integrado a APIs e bancos de dados',
        'Comunicação direta com clientes para definir escopo, prazos e prioridades',
      ],
    },
    {
      kind: 'job',
      title: 'Desenvolvedor e Diretor de Projetos',
      org: 'CP2 Junior Company (CP2eJr)',
      start: '2024',
      end: '2026',
      description: 'Empresa júnior do Inatel. Hoje sou membro sem função fixa.',
      highlights: [
        'Desenvolvi mais de 5 projetos de clientes com React e TypeScript, com foco em design responsivo',
        'Dirigi o Núcleo de Projetos: organização de pessoas, prazos e recursos entre projetos',
        'Participei de cerimônias ágeis e revisões de código; liderei a reformulação do onboarding de novos membros',
      ],
    },
    {
      kind: 'education',
      title: 'Engenharia de Software',
      org: 'Inatel',
      start: '2023',
      end: null,
      description: 'Graduação em Engenharia de Software no Instituto Nacional de Telecomunicações, em Santa Rita do Sapucaí (MG).',
      highlights: [
        'Disciplinas de algoritmos, estruturas de dados e linguagens de programação',
        'Projeto pessoal privado: WON, antivírus e limpador de arquivos para Windows em Rust',
        'Em breve: Shattered Chalice e Organize serão lançados',
      ],
    },
  ],
  // Currículo publicado junto com o site. Para trocar, substitua public/curriculo.pdf.
  cvUrl: '/curriculo.pdf',
};
