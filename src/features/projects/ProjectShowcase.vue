<script setup lang="ts">
import { shallowRef } from 'vue'
import PageIntro from '@/components/layout/PageIntro.vue'
import { projects } from '@/content/projects'
import { useI18n } from '@/i18n/useI18n'
import type { Project } from '@/types/content'
import ProjectCard from './ProjectCard.vue'
import ProjectFilters from './ProjectFilters.vue'
import ProjectQuickView from './ProjectQuickView.vue'
import { useProjectFilter } from './useProjectFilter'

const { t } = useI18n()
const { selected, visibleProjects } = useProjectFilter(projects)
const openProject = shallowRef<Project>()
</script>

<template>
  <section
    class="mx-auto flex max-w-6xl flex-col gap-gutter-lg px-gutter-lg pt-gutter-xl pb-section"
  >
    <PageIntro :title="t.projects.title" :current="t.nav.links.projects">
      <p class="font-body text-body-lg text-pretty text-ink-secondary">{{ t.projects.subtitle }}</p>
    </PageIntro>

    <ProjectFilters v-model="selected" :count="visibleProjects.length" />

    <div class="flex flex-col gap-gutter-lg pt-gutter-lg">
      <ProjectCard
        v-for="project in visibleProjects"
        :key="project.id"
        :project="project"
        :initially-expanded="project.id === projects[0]?.id"
        @quick-view="openProject = project"
      />
    </div>

    <ProjectQuickView v-model="openProject" />
  </section>
</template>
