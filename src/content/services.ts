import type { Highlight } from '@/types/content'

export const services: readonly Highlight[] = [
  {
    icon: 'smart_toy',
    title: { es: 'Automatización con IA', en: 'AI Automation' },
    description: {
      es: 'Procesos repetitivos, generación de documentos y reportes automáticos.',
      en: 'Repetitive processes, document generation, and automated reporting.',
    },
  },
  {
    icon: 'dns',
    title: { es: 'Servidores MCP', en: 'MCP Servers' },
    description: {
      es: 'Conectar datos de negocio con asistentes de IA de forma segura (solo lectura cuando es posible).',
      en: 'Securely connecting business data to AI assistants (read-only by design whenever possible).',
    },
  },
  {
    icon: 'web',
    title: { es: 'Aplicaciones web y APIs', en: 'Web Apps & APIs' },
    description: {
      es: 'Django, Django REST Framework y Vue.',
      en: 'Django, Django REST Framework, and Vue.',
    },
  },
  {
    icon: 'cable',
    title: { es: 'Integraciones', en: 'Integrations' },
    description: {
      es: 'Pagos con Stripe, APIs de terceros, ERP y almacenamiento en la nube.',
      en: 'Stripe payments, third-party APIs, ERP sync, and cloud storage.',
    },
  },
]
