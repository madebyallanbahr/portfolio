export interface Experience {
  role: string
  company: string
  period: string
  description: string[]
  technologies: string[]
}

export interface Project {
  title: string
  description: string
  technologies: string[]
  repoUrl: string
  liveUrl?: string
  featured?: boolean
}

export interface Education {
  institution: string
  degree: string
  period: string
}

export interface Course {
  name: string
  platform: string
  year: string
}

export const personalInfo = {
  name: 'Allan Bahr',
  age: 21,
  location: 'Pelotas, RS — Brasil',
  headline: 'SOFTWARE DEVELOPER',
  subheadline: 'Laravel, PHP, TypeScript & Golang',
  bio: 'Software Developer with 2+ years building scalable back-end solutions at Melhor Envio. Specialized in post-shipment logistics, package tracking, and high-performance systems. Security Champion bridging dev and security teams with a Security-First culture. Passionate about solving complex real-world problems with clean code, architectural thinking, and cross-functional collaboration.',
  email: 'allanbsbahr@icloud.com',
  links: {
    github: 'https://github.com/madebyallanbahr',
    linkedin: 'https://www.linkedin.com/in/madebyallanbahr',
  },
  languages: ['Português (Nativo)', 'Inglês (Profissional)'],
}

export const stack = [
  'PHP',
  'Laravel',
  'TypeScript',
  'NestJS',
  'Golang',
  'AWS',
  'Docker',
  'CI/CD',
  'MongoDB',
  'MySQL',
  'Datadog',
  'Bugsnag',
  'OWASP',
  'Git',
]

export const experiences: Experience[] = [
  {
    role: 'Software Developer',
    company: 'Melhor Envio',
    period: 'Mai 2025 — Presente',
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
    period: 'Nov 2024 — Mai 2025',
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
    role: 'Junior Associate',
    company: 'Melhor Envio',
    period: 'Set 2023 — Nov 2024',
    description: [
      'Entry-level development contributing to the logistics platform',
      'Built foundational skills in PHP/Laravel ecosystem',
      'Collaborative development in agile teams',
    ],
    technologies: ['PHP', 'Laravel'],
  },
]

export const projects: Project[] = [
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
]

export const education: Education[] = [
  {
    institution: 'UniCesumar',
    degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    period: 'Fev 2024 — Fev 2027',
  },
]

export const courses: Course[] = [
  {
    name: 'Segurança em Tecnologia da Informação',
    platform: 'Certificação',
    year: '2024',
  },
  {
    name: 'Aprenda Go (Golang)',
    platform: 'Otávio Augusto Gallego',
    year: '2024',
  },
  {
    name: 'AI Product Week',
    platform: 'Certificação',
    year: '2024',
  },
  {
    name: 'Desenvolvimento Web Avançado com PHP, Laravel e Vue.JS',
    platform: 'Certificação',
    year: '2023',
  },
]

export const navItems = [
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'CONTACT', href: '#contact' },
]
