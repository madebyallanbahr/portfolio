export type Locale = 'en' | 'pt'

export interface Translations {
  nav: {
    about: string
    experience: string
    projects: string
    education: string
    contact: string
    downloadCv: string
  }
  hero: {
    portfolio: string
    headline: string
    subheadline: string
    yearsOld: string
    scroll: string
  }
  about: {
    title: string
    bio: string
    age: string
    location: string
    languages: string
    techStack: string
    languagesList: string[]
  }
  experience: {
    title: string
    roles: {
      role: string
      company: string
      period: string
      description: string[]
      technologies: string[]
    }[]
  }
  projects: {
    title: string
    featured: string
    repo: string
    live: string
    items: {
      title: string
      description: string
      technologies: string[]
      repoUrl: string
      liveUrl?: string
      featured?: boolean
    }[]
  }
  education: {
    title: string
    coursesTitle: string
    academic: {
      institution: string
      degree: string
      period: string
    }[]
    courses: {
      name: string
      platform: string
      year: string
    }[]
  }
  contact: {
    headline: string
    copy: string
    copied: string
    github: string
    linkedin: string
    email: string
  }
  footer: {
    builtWith: string
  }
  marquees: {
    about: string
    experience: string
    projects: string
    education: string
    contact: string
  }
}
