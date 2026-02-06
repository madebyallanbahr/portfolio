import type { Translations } from './types'

export const en: Translations = {
  nav: {
    about: 'ABOUT',
    experience: 'EXPERIENCE',
    projects: 'PROJECTS',
    education: 'EDUCATION',
    contact: 'CONTACT',
    downloadCv: 'DOWNLOAD CV',
  },
  hero: {
    portfolio: 'PORTFOLIO',
    headline: 'SOFTWARE DEVELOPER',
    subheadline: 'Laravel, PHP, TypeScript & Golang',
    yearsOld: 'YEARS OLD',
    scroll: 'SCROLL',
  },
  about: {
    title: 'ABOUT',
    bio: 'Software Developer with 2+ years building scalable back-end solutions at Melhor Envio. Specialized in post-shipment logistics, package tracking, and high-performance systems. Security Champion bridging dev and security teams with a Security-First culture. Passionate about solving complex real-world problems with clean code, architectural thinking, and cross-functional collaboration.',
    age: 'AGE',
    location: 'LOCATION',
    languages: 'LANGUAGES',
    techStack: 'TECH STACK',
    languagesList: ['Portuguese (Native)', 'English (Professional)'],
  },
  experience: {
    title: 'EXPERIENCE',
    roles: [
      {
        role: 'Software Developer',
        company: 'Melhor Envio',
        period: 'May 2025 — Present',
        description: [
          'Logistics sector — post-shipment & package tracking',
          'Feature development & enhancement with PHP/Laravel',
          'API integrations with carriers and third-party platforms',
          'Process automation for real-time tracking and carrier communication',
          'Distributed services architecture and observability tooling',
        ],
        technologies: ['PHP', 'Laravel', 'AWS', 'Datadog', 'Bugsnag', 'Docker', 'CI/CD'],
      },
      {
        role: 'Software Developer — Security Squad',
        company: 'Melhor Envio',
        period: 'Nov 2024 — May 2025',
        description: [
          'Security-focused role protecting platform and user data',
          'Data anonymization & PII protection (LGPD compliance)',
          'Vulnerability remediation via bug bounty and internal audits',
          'WAF configuration and application hardening',
          'Secure coding practices and security-focused code reviews',
        ],
        technologies: ['PHP', 'Laravel', 'WAF', 'OWASP', 'API Security'],
      },
      {
        role: 'Apprentice',
        company: 'Melhor Envio',
        period: 'Sep 2023 — Nov 2024',
        description: [
          'Entry-level development contributing to the logistics platform',
          'Built foundational skills in PHP/Laravel ecosystem',
          'Collaborative development in agile teams',
        ],
        technologies: ['PHP', 'Laravel'],
      },
    ],
  },
  projects: {
    title: 'PROJECTS',
    featured: 'FEATURED',
    repo: 'REPO',
    live: 'LIVE',
    items: [
      {
        title: 'Portfolio — Brutalist SPA',
        description: 'Personal portfolio built with React, TypeScript & Vite. Brutalist design system with glitch effects, noise overlays, and raw typography.',
        technologies: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'GSAP'],
        repoUrl: 'https://github.com/madebyallanbahr',
        featured: true,
      },
      {
        title: 'Exercises JS',
        description: 'Collection of JavaScript exercises for learning and leveling up JS skills. Covers fundamentals, DOM manipulation, and algorithmic thinking.',
        technologies: ['JavaScript'],
        repoUrl: 'https://github.com/madebyallanbahr/exercises-js',
      },
    ],
  },
  education: {
    title: 'EDUCATION',
    coursesTitle: 'COURSES & CERTIFICATIONS',
    academic: [
      {
        institution: 'UniCesumar',
        degree: 'Technology Degree in Systems Analysis and Development',
        period: 'Feb 2024 — Feb 2027',
      },
    ],
    courses: [
      { name: 'Information Technology Security', platform: 'Certification', year: '2024' },
      { name: 'Learn Go (Golang)', platform: 'Otávio Augusto Gallego', year: '2024' },
      { name: 'AI Product Week', platform: 'Certification', year: '2024' },
      { name: 'Advanced Web Development with PHP, Laravel & Vue.JS', platform: 'Certification', year: '2023' },
    ],
  },
  contact: {
    headline: "LET'S TALK.",
    copy: 'COPY',
    copied: 'COPIED!',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    email: 'EMAIL',
  },
  footer: {
    builtWith: 'BUILT WITH RAGE & REACT',
  },
  marquees: {
    about: 'ABOUT * SOFTWARE DEVELOPER * SECURITY CHAMPION * BACKEND',
    experience: 'EXPERIENCE * CAREER * WORK * MELHOR ENVIO',
    projects: 'PROJECTS * CODE * BUILD * SHIP',
    education: 'EDUCATION * LEARNING * GROWTH * KNOWLEDGE',
    contact: "LET'S BUILD SOMETHING * GET IN TOUCH * HIRE ME",
  },
}
