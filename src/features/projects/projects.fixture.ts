import type { Project } from '@/types/content'

/** Proyectos ficticios para las pruebas, independientes de los que se publican. */
export const mcpProject: Project = {
  id: 'mcp-project',
  name: 'Proyecto MCP',
  period: { es: 'Enero 2026', en: 'January 2026' },
  description: { es: 'Descripción', en: 'Description' },
  categories: ['mcp', 'django'],
  highlights: [{ es: 'Detalle', en: 'Detail' }],
  technologies: ['Python'],
  repositoryUrl: 'https://example.com/mcp-project',
  architecture: [
    { title: 'Origen', details: ['Cliente'] },
    { title: 'Núcleo', details: ['Servidor'] },
    { title: 'Destino', details: ['Datos'] },
  ],
}

const djangoProject: Project = {
  ...mcpProject,
  id: 'django-project',
  name: 'Proyecto Django',
  categories: ['django'],
}

export const projects: readonly Project[] = [mcpProject, djangoProject]
