import type { SkillGroup } from '@/types/content'

export const coreSkills: SkillGroup = {
  title: { es: 'Principales', en: 'Core' },
  skills: ['Python', 'Django REST Framework', 'Django', 'Vue.js', 'Model Context Protocol (MCP)'],
}

export const skillGroups: readonly SkillGroup[] = [
  {
    title: { es: 'IA y automatización', en: 'AI & Automation' },
    skills: ['Claude Code', 'Anthropic Claude', 'FastMCP', 'n8n'],
  },
  {
    title: { es: 'Backend y bases de datos', en: 'Backend & Databases' },
    skills: [
      'Celery',
      'PostgreSQL',
      'MySQL',
      'Microsoft SQL Server',
      'Node.js',
      'Express.js',
      'Java',
    ],
  },
  { title: { es: 'Frontend', en: 'Frontend' }, skills: ['Vue.js', 'JavaScript', 'HTML5', 'CSS'] },
  {
    title: { es: 'Integraciones, plataformas y DevOps', en: 'Integrations, Platforms & DevOps' },
    skills: ['Stripe', 'Odoo / Odoo.sh', 'Heroku', 'Docker', 'CI/CD', 'Git', 'GitHub', 'Linear'],
  },
]
