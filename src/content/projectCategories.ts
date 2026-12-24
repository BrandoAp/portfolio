import type { Localized } from '@/types/content'

/** Cada categoría genera su botón de filtro en la página de proyectos. */
export const projectCategories = [
  { id: 'mcp', label: { es: 'IA & MCP', en: 'AI & MCP' } },
  { id: 'django', label: { es: 'Python & Django', en: 'Python & Django' } },
] as const satisfies readonly { id: string; label: Localized }[]

export type ProjectCategoryId = (typeof projectCategories)[number]['id']
