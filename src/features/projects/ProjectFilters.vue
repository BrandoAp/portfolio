<script setup lang="ts">
import { computed } from 'vue'
import { projectCategories } from '@/content/projectCategories'
import { useI18n } from '@/i18n/useI18n'
import type { ProjectFilter } from './useProjectFilter'

defineProps<{ count: number }>()
const selected = defineModel<ProjectFilter>({ required: true })

const { t, localize } = useI18n()

const options = computed<{ id: ProjectFilter; label: string }[]>(() => [
  { id: 'all', label: t.value.projects.filterAll },
  ...projectCategories.map(({ id, label }) => ({ id, label: localize(label) })),
])
</script>

<template>
  <div
    class="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-subtle pt-gutter-sm"
  >
    <div
      class="flex flex-wrap items-center gap-gutter-sm"
      role="group"
      :aria-label="t.projects.filterLabel"
    >
      <button
        v-for="option in options"
        :key="option.id"
        type="button"
        :aria-pressed="selected === option.id"
        class="focus-ring transition-state rounded border px-gutter-md py-2 font-label text-label-lg"
        :class="
          selected === option.id
            ? 'border-dark-primary bg-dark-primary text-dark-on-primary'
            : 'border-outline bg-navy-surface hover:border-accent-sky hover:text-accent-sky'
        "
        @click="selected = option.id"
      >
        {{ option.label }}
      </button>
    </div>

    <p
      role="status"
      class="flex items-center gap-gutter-xs font-label text-label-md text-ink-secondary"
    >
      <span
        class="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-dark-primary-container px-2 text-label-sm text-dark-on-primary-container tabular-nums"
        >{{ count }}</span
      >
      {{ t.projects.count(count) }}
    </p>
  </div>
</template>
