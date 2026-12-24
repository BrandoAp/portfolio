<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BulletList from '@/components/ui/BulletList.vue'
import TechBadge from '@/components/ui/TechBadge.vue'
import { useI18n } from '@/i18n/useI18n'
import type { Project } from '@/types/content'
import ProjectPreview from './ProjectPreview.vue'

const props = defineProps<{ project: Project; initiallyExpanded?: boolean }>()
const emit = defineEmits<{ quickView: [] }>()

const { t, localize } = useI18n()
const detailsId = useId()
const isExpanded = ref(props.initiallyExpanded)
const hasPreview = computed(() => Boolean(props.project.demo ?? props.project.architecture))
</script>

<template>
  <BaseCard
    as="article"
    border="default"
    class="transition-state grid grid-cols-1 gap-gutter-lg hover:border-accent-sky lg:grid-cols-12"
  >
    <ProjectPreview v-if="hasPreview" :project="project" class="lg:col-span-5" />

    <div
      class="flex flex-col justify-between gap-gutter-md"
      :class="hasPreview ? 'lg:col-span-7' : 'lg:col-span-12'"
    >
      <div class="flex flex-col gap-gutter-md">
        <header class="flex flex-wrap items-start justify-between gap-gutter-sm">
          <div class="flex flex-col gap-gutter-xs">
            <h2 class="font-headline text-headline-md">{{ project.name }}</h2>
            <p class="font-label text-label-md text-ink-secondary tabular-nums">
              {{ localize(project.period) }}
            </p>
          </div>
          <TechBadge v-if="project.badge" :emphasis="project.badge.emphasis">
            {{ project.badge.label }}
          </TechBadge>
        </header>

        <p class="font-body text-body-md text-pretty text-ink-primary/90">
          {{ localize(project.description) }}
        </p>

        <div class="flex flex-col gap-gutter-sm">
          <button
            type="button"
            :aria-expanded="isExpanded"
            :aria-controls="detailsId"
            class="focus-ring inline-flex items-center gap-1.5 self-start rounded-sm font-label text-label-md hover:text-accent-sky hover:underline"
            @click="isExpanded = !isExpanded"
          >
            <AppIcon
              :name="isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
              class="text-body-md"
            />
            {{ isExpanded ? t.projects.hideDetails : t.projects.showDetails }}
          </button>
          <BulletList
            v-show="isExpanded"
            :id="detailsId"
            :items="project.highlights.map(localize)"
            class="gap-1.5 rounded-sm border border-outline-subtle bg-dark-surface-container-low p-gutter-md"
          />
        </div>
      </div>

      <footer
        class="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-subtle pt-gutter-md"
      >
        <div class="flex flex-wrap gap-gutter-xs">
          <TechBadge v-for="technology in project.technologies" :key="technology">
            {{ technology }}
          </TechBadge>
        </div>
        <div class="flex flex-wrap items-center gap-gutter-sm">
          <BaseButton size="sm" variant="outline" @click="emit('quickView')">
            <AppIcon name="open_in_full" class="text-title-lg" />
            {{ t.projects.quickView }}
          </BaseButton>
          <BaseButton size="sm" :href="project.repositoryUrl">
            <AppIcon name="code" class="text-title-lg" />
            {{ t.projects.viewOnGitHub }}
          </BaseButton>
        </div>
      </footer>
    </div>
  </BaseCard>
</template>
