import { computed, ref } from 'vue'
import type { ProjectCategoryId } from '@/content/projectCategories'
import type { Project } from '@/types/content'

export type ProjectFilter = 'all' | ProjectCategoryId

export function useProjectFilter(projects: readonly Project[]) {
  const selected = ref<ProjectFilter>('all')

  const visibleProjects = computed(() => {
    const category = selected.value
    if (category === 'all') return projects
    return projects.filter((project) => project.categories.includes(category))
  })

  return { selected, visibleProjects }
}
