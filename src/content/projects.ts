import type { Project } from '@/types/content'

export const projects: readonly Project[] = [
  {
    id: 'odoo-mcp',
    name: 'odoo-mcp',
    period: {
      es: 'Noviembre 2026 – actualidad · Código abierto',
      en: 'November 2026 – present · Open source',
    },
    description: {
      es: 'Servidor MCP de solo lectura para Odoo 18, hecho con Python y FastMCP. Permite a un asistente de IA revisar el estado de una instancia de Odoo en lenguaje natural.',
      en: 'Read-only MCP server for Odoo 18 built with Python and FastMCP. Lets an AI assistant inspect an Odoo instance in natural language.',
    },
    categories: ['mcp', 'django'],
    badge: { label: 'Open Source', emphasis: true },
    highlights: [
      {
        es: 'Herramientas que devuelven JSON estructurado con esquemas Pydantic.',
        en: 'Tools returning structured JSON validated with Pydantic schemas.',
      },
      {
        es: 'Solo lectura por diseño; usa únicamente módulos estándar de Odoo.',
        en: 'Read-only by design; uses only standard Odoo modules.',
      },
      {
        es: 'Pruebas con Odoo simulado (pytest + respx) y tipado estricto con mypy.',
        en: 'Tested with mocked Odoo (pytest + respx) and strict mypy typing.',
      },
      {
        es: 'Desarrollado con programación asistida por IA (Claude Code), con skills, hooks y un subagente que revisa la documentación.',
        en: 'Built using AI-assisted development (Claude Code) with skills, hooks, and a documentation-review subagent.',
      },
    ],
    technologies: ['Python', 'FastMCP', 'Pydantic', 'pytest', 'respx', 'mypy', 'Docker'],
    repositoryUrl: 'https://github.com/BrandoAp/odoo-mcp',
    architecture: [
      { title: 'Claude', details: ['MCP Client'] },
      { title: 'FastMCP', details: ['Read-Only', 'Pydantic JSON'] },
      { title: 'Odoo 18', details: ['Std Modules'] },
    ],
  },
  {
    id: 'book-verse',
    name: 'BookVerse',
    period: { es: 'Noviembre – diciembre 2025', en: 'November – December 2025' },
    description: {
      es: 'API REST en Django y Django REST Framework para gestionar libros, autores, usuarios y reseñas. Incluye lógica personalizada mediante Managers, métodos de modelo, serializers específicos y APIViews con endpoints flexibles.',
      en: 'REST API in Django and Django REST Framework to manage books, authors, users, and reviews with custom Managers, model methods, serializers, and flexible APIViews.',
    },
    categories: ['django'],
    badge: { label: 'REST API' },
    highlights: [
      {
        es: 'Gestión de entidades relacionadas: libros, autores, usuarios y reseñas.',
        en: 'Manages related domain entities: books, authors, users, and reviews.',
      },
      {
        es: 'Lógica de dominio encapsulada en Managers y métodos de modelo en Django.',
        en: 'Domain logic encapsulated in Django Managers and model methods.',
      },
      {
        es: 'Serializers específicos y APIViews para construir endpoints flexibles.',
        en: 'Custom serializers and APIViews for flexible REST endpoints.',
      },
    ],
    technologies: ['Python', 'Django', 'Django REST Framework'],
    repositoryUrl: 'https://github.com/BrandoAp/book-verse',
    architecture: [
      { title: 'REST', details: ['Endpoints'] },
      { title: 'DRF', details: ['APIViews', 'Serializers'] },
      { title: 'Django', details: ['Managers'] },
    ],
  },
]
