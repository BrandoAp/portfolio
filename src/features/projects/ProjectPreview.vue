<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from '@/i18n/useI18n'
import type { Project } from '@/types/content'
import ArchitectureDiagram from './ArchitectureDiagram.vue'

const props = defineProps<{ project: Project }>()

const { t, localize } = useI18n()

// Solo se ofrecen los modos que el proyecto tiene; con uno solo no hacen falta pestañas.
const modes = computed(() =>
  (['demo', 'architecture'] as const).filter((mode) => props.project[mode] !== undefined),
)
const chosenMode = ref<'demo' | 'architecture'>()
const activeMode = computed(() => chosenMode.value ?? modes.value[0])
</script>

<template>
  <div class="flex flex-col gap-gutter-sm">
    <div class="flex items-center justify-between gap-gutter-xs font-label text-label-sm">
      <span class="text-ink-secondary">{{ t.projects.preview }}</span>
      <div
        v-if="modes.length > 1"
        role="group"
        :aria-label="t.projects.previewMode(project.name)"
        class="inline-flex rounded border border-outline-subtle bg-navy-base p-0.5"
      >
        <button
          v-for="mode in modes"
          :key="mode"
          type="button"
          :aria-pressed="mode === activeMode"
          class="focus-ring transition-state rounded-sm px-2.5 py-1"
          :class="
            mode === activeMode
              ? 'bg-dark-primary-container text-dark-on-primary-container'
              : 'text-ink-secondary hover:text-ink-primary'
          "
          @click="chosenMode = mode"
        >
          {{ t.projects[mode] }}
        </button>
      </div>
      <span v-else class="text-ink-secondary">{{ t.projects[modes[0] ?? 'architecture'] }}</span>
    </div>

    <div
      class="flex aspect-video items-center justify-center overflow-hidden rounded-sm border border-outline-subtle bg-navy-base"
    >
      <img
        v-if="activeMode === 'demo' && project.demo"
        :src="project.demo.src"
        :alt="localize(project.demo.alt)"
        loading="lazy"
        class="size-full object-cover"
      />
      <div v-else-if="project.architecture" class="size-full p-gutter-md">
        <ArchitectureDiagram :project-name="project.name" :nodes="project.architecture" />
      </div>
    </div>
  </div>
</template>
