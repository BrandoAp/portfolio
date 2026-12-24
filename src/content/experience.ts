import type { Experience } from '@/types/content'

export const experience: readonly Experience[] = [
  {
    role: 'Full Stack Software Developer',
    company: 'Corpus Global',
    period: { es: 'Abril 2026 – actualidad', en: 'April 2026 – present' },
    mode: { es: 'Jornada completa · Panamá, presencial', en: 'Full-time · Panama, on-site' },
    current: true,
    achievements: [
      {
        es: 'Desarrollo de servidores MCP internos de solo lectura que permiten consultar datos de negocio mediante asistentes de IA, sin reportes manuales.',
        en: 'Built internal read-only MCP servers enabling AI assistants to query business data without manual reporting.',
      },
      {
        es: 'Automatización de la generación de documentos legales y su almacenamiento en la nube con Python y Django: un proceso manual de hasta 3 horas por documento pasó a ser un flujo automatizado.',
        en: 'Automated legal document generation and cloud storage with Python and Django, turning a manual process of up to 3 hours per document into an automated workflow.',
      },
      {
        es: 'Integración de pagos con Stripe y resolución de problemas de sincronización de datos entre aplicaciones de clientes y sistemas internos.',
        en: 'Implemented Stripe payment integrations and resolved data sync issues between client applications and internal systems.',
      },
      {
        es: 'Desarrollo y mantenimiento de servicios backend y herramientas internas con Python, Django y Vue; despliegue en Heroku y Odoo.sh.',
        en: 'Developed and maintained backend services and internal tools with Python, Django, and Vue; deployed on Heroku and Odoo.sh.',
      },
      {
        es: 'Desarrollo asistido por IA (Claude Code) para analizar requisitos, documentar soluciones y entregar más rápido, con revisión técnica y pruebas.',
        en: 'Applied AI-assisted development (Claude Code) to analyze requirements, document solutions, and ship faster with technical review and testing.',
      },
    ],
    technologies: [
      'Python',
      'Django',
      'Vue.js',
      'MCP',
      'Stripe',
      'Odoo.sh',
      'Heroku',
      'Claude Code',
    ],
  },
  {
    role: 'Backend Software Developer',
    company: 'Intellisync Technologies Corp.',
    period: { es: 'Agosto 2025 – febrero 2026', en: 'August 2025 – February 2026' },
    mode: { es: 'Jornada completa · Panamá, presencial', en: 'Full-time · Panama, on-site' },
    achievements: [
      {
        es: 'Chatbots con IA para WhatsApp y agentes de voz con IA para atender llamadas telefónicas, usando n8n.',
        en: 'Built AI WhatsApp chatbots and AI voice agents for phone call handling using n8n.',
      },
      {
        es: 'Flujos automatizados con n8n para agilizar procesos de negocio y reducir trabajo manual.',
        en: 'Designed automated n8n workflows to streamline business processes and reduce manual work.',
      },
      {
        es: 'Desarrollo y mantenimiento de servicios backend con Python y Django.',
        en: 'Developed and maintained backend services with Python and Django.',
      },
      {
        es: 'Construcción y consumo de APIs REST para integrar servicios internos y plataformas de terceros.',
        en: 'Built and consumed REST APIs to integrate internal services and third-party platforms.',
      },
      {
        es: 'Interfaces web responsivas para aplicaciones internas y de clientes.',
        en: 'Created responsive web interfaces for internal and client-facing applications.',
      },
    ],
    technologies: ['Python', 'Django', 'n8n', 'REST APIs'],
  },
]
