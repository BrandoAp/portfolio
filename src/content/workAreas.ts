import type { Highlight } from '@/types/content'

export const workAreas: readonly Highlight[] = [
  {
    icon: 'hub',
    title: { es: 'Automatización con IA', en: 'AI Automation' },
    description: {
      es: 'Servidores MCP y flujos de trabajo que conectan datos de negocio con asistentes como Claude.',
      en: 'MCP servers and workflows that connect business data to assistants like Claude.',
    },
  },
  {
    icon: 'api',
    title: { es: 'APIs REST y Backend', en: 'REST APIs & Backend' },
    description: {
      es: 'Servicios backend y endpoints estructurados con Django y Django REST Framework.',
      en: 'Backend services and structured endpoints with Django and Django REST Framework.',
    },
  },
  {
    icon: 'sync_alt',
    title: { es: 'Pagos y ERP', en: 'Payments & ERP' },
    description: {
      es: 'Integraciones de pagos con Stripe y sincronización de datos con sistemas ERP como Odoo.',
      en: 'Stripe payment integrations and data synchronization with ERP systems such as Odoo.',
    },
  },
  {
    icon: 'manufacturing',
    title: { es: 'Flujos operativos', en: 'Operational Workflows' },
    description: {
      es: 'Automatización de procesos de negocio repetitivos, documentos y reportes automáticos.',
      en: 'Automation of repetitive business processes, document generation, and reporting.',
    },
  },
]
