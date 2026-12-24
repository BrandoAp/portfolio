import type { Messages } from './es'

export const en: Messages = {
  nav: {
    label: 'Main navigation',
    mobileLabel: 'Mobile navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    breadcrumb: 'Breadcrumb',
    links: {
      home: 'Home',
      about: 'About & Experience',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
    },
  },
  pages: {
    home: {
      title: 'Full-Stack Developer in Panama',
      description:
        'Full-Stack Developer in Panama. I build web apps, automations and AI-powered tools that connect systems and save teams time.',
    },
    about: {
      title: 'About & Experience',
      description:
        'Experience, education and certifications of Brando Avila, Full-Stack Developer in Panama: Python, Django, REST APIs and AI automation.',
    },
    projects: {
      title: 'Projects',
      description:
        'Open-source projects by Brando Avila: MCP servers, REST APIs and backend services, with their technologies and GitHub repositories.',
    },
    notFound: {
      title: 'Page not found',
      description: 'This address does not exist or has changed. Go back home to keep browsing.',
    },
  },
  language: { label: 'EN / ES', switch: 'Switch language to Spanish' },
  hero: {
    email: 'Email me',
    projects: 'View projects',
    networkAlt: 'Connected node network representing systems and AI integrations',
  },
  services: { title: 'Services', exploreProjects: 'Explore projects in detail' },
  skills: { title: 'Skills' },
  contact: {
    title: 'Contact',
    cta: 'Have a repetitive process to automate or a web app idea? Write to me.',
  },
  about: { title: 'About me', howIWork: 'How I work', workAreas: 'What I work on' },
  experience: {
    title: 'Professional Experience',
    subtitle:
      'On-site engineering experience in Panama building backend services, AI automations, and MCP servers.',
    current: 'Current',
    activeAt: (company) => `Currently at ${company}`,
  },
  education: { title: 'Education' },
  certifications: { title: 'Certifications' },
  projects: {
    title: 'Projects',
    subtitle:
      'Open-source MCP servers, REST APIs, and backend services. Explore each project architecture or inspect the repository on GitHub.',
    filterLabel: 'Filter projects by category',
    filterAll: 'All',
    count: (total) => (total === 1 ? 'project shown' : 'projects shown'),
    preview: 'Preview',
    previewMode: (project) => `Preview mode for ${project}`,
    demo: 'Demo / GIF',
    architecture: 'Architecture',
    architectureAlt: (project, steps) => `${project} architecture flow: ${steps}`,
    showDetails: 'Show technical details',
    hideDetails: 'Hide technical details',
    quickView: 'Quick view',
    closeQuickView: 'Close quick view',
    viewOnGitHub: 'View on GitHub',
  },
}
