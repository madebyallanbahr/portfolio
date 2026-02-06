import type { Translations } from './types'

export const pt: Translations = {
  nav: {
    about: 'SOBRE',
    experience: 'EXPERIÊNCIA',
    projects: 'PROJETOS',
    education: 'EDUCAÇÃO',
    contact: 'CONTATO',
    downloadCv: 'BAIXAR CV',
  },
  hero: {
    portfolio: 'PORTFÓLIO',
    headline: 'SOFTWARE DEVELOPER',
    subheadline: 'Laravel, PHP, TypeScript & Golang',
    yearsOld: 'ANOS',
    scroll: 'SCROLL',
  },
  about: {
    title: 'SOBRE',
    bio: 'Desenvolvedor de Software com 2+ anos construindo soluções back-end escaláveis na Melhor Envio. Especializado em logística pós-envio, rastreamento de pacotes e sistemas de alta performance. Security Champion fazendo a ponte entre times de desenvolvimento e segurança com uma cultura Security-First. Apaixonado por resolver problemas complexos do mundo real com código limpo, pensamento arquitetural e colaboração cross-funcional.',
    age: 'IDADE',
    location: 'LOCALIZAÇÃO',
    languages: 'IDIOMAS',
    techStack: 'TECH STACK',
    languagesList: ['Português (Nativo)', 'Inglês (Profissional)'],
  },
  experience: {
    title: 'EXPERIÊNCIA',
    roles: [
      {
        role: 'Software Developer',
        company: 'Melhor Envio',
        period: 'Mai 2025 — Presente',
        description: [
          'Setor de logística — pós-envio e rastreamento de pacotes',
          'Desenvolvimento e aprimoramento de features com PHP/Laravel',
          'Integrações de API com transportadoras e plataformas terceiras',
          'Automação de processos para rastreamento em tempo real e comunicação com transportadoras',
          'Arquitetura de serviços distribuídos e ferramentas de observabilidade',
        ],
        technologies: ['PHP', 'Laravel', 'AWS', 'Datadog', 'Bugsnag', 'Docker', 'CI/CD'],
      },
      {
        role: 'Software Developer — Squad de Segurança',
        company: 'Melhor Envio',
        period: 'Nov 2024 — Mai 2025',
        description: [
          'Função focada em segurança protegendo plataforma e dados de usuários',
          'Anonimização de dados e proteção de PII (conformidade LGPD)',
          'Remediação de vulnerabilidades via bug bounty e auditorias internas',
          'Configuração de WAF e hardening de aplicações',
          'Práticas de desenvolvimento seguro e code reviews focados em segurança',
        ],
        technologies: ['PHP', 'Laravel', 'WAF', 'OWASP', 'API Security'],
      },
      {
        role: 'Jovem Aprendiz',
        company: 'Melhor Envio',
        period: 'Set 2023 — Nov 2024',
        description: [
          'Desenvolvimento inicial contribuindo para a plataforma de logística',
          'Construção de habilidades fundamentais no ecossistema PHP/Laravel',
          'Desenvolvimento colaborativo em times ágeis',
        ],
        technologies: ['PHP', 'Laravel'],
      },
    ],
  },
  projects: {
    title: 'PROJETOS',
    featured: 'DESTAQUE',
    repo: 'REPOSITÓRIO',
    live: 'DEMO',
    items: [
      {
        title: 'Portfolio Pessoal',
        description: 'Website portfolio desenvolvido com React, TypeScript e Vite. Interface moderna com design system customizado, animações e tipografia estilizada.',
        technologies: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'GSAP'],
        repoUrl: 'https://github.com/madebyallanbahr/portfolio',
        featured: true,
      },
      {
        title: 'Exercícios JavaScript',
        description: 'Repositório de exercícios práticos em JavaScript abrangendo fundamentos da linguagem, manipulação de DOM e lógica de programação.',
        technologies: ['JavaScript'],
        repoUrl: 'https://github.com/madebyallanbahr/exercises-js',
      },
    ],
  },
  education: {
    title: 'EDUCAÇÃO',
    coursesTitle: 'CURSOS & CERTIFICAÇÕES',
    academic: [
      {
        institution: 'UniCesumar',
        degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        period: 'Fev 2024 — Fev 2027',
      },
    ],
    courses: [
      { name: 'Segurança em Tecnologia da Informação', platform: 'Certificação', year: '2024' },
      { name: 'Aprenda Go (Golang)', platform: 'Otávio Augusto Gallego', year: '2024' },
      { name: 'AI Product Week', platform: 'Certificação', year: '2024' },
      { name: 'Desenvolvimento Web Avançado com PHP, Laravel e Vue.JS', platform: 'Certificação', year: '2023' },
    ],
  },
  contact: {
    headline: 'VAMOS CONVERSAR.',
    copy: 'COPIAR',
    copied: 'COPIADO!',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    email: 'EMAIL',
  },
  footer: {
    builtWith: 'DESENVOLVIDO COM REACT & TYPESCRIPT',
  },
  marquees: {
    about: 'SOBRE * SOFTWARE DEVELOPER * SECURITY CHAMPION * BACK-END',
    experience: 'EXPERIÊNCIA * TRAJETÓRIA * CARREIRA * MELHOR ENVIO',
    projects: 'PROJETOS * DESENVOLVIMENTO * SOLUÇÕES * CÓDIGO',
    education: 'FORMAÇÃO * CERTIFICAÇÕES * APRENDIZADO CONTÍNUO',
    contact: 'ENTRE EM CONTATO * OPORTUNIDADES * COLABORAÇÃO',
  },
}
