import { describe, expect, it } from 'vitest'
import { projects } from './projects.fixture'
import { useProjectFilter } from './useProjectFilter'

describe('useProjectFilter', () => {
  it('muestra todos los proyectos al inicio', () => {
    const { selected, visibleProjects } = useProjectFilter(projects)
    expect(selected.value).toBe('all')
    expect(visibleProjects.value).toEqual(projects)
  })

  it('muestra solo los proyectos de la categoría elegida', () => {
    const { selected, visibleProjects } = useProjectFilter(projects)
    selected.value = 'mcp'
    expect(visibleProjects.value.map((project) => project.id)).toEqual(['mcp-project'])
  })
})
