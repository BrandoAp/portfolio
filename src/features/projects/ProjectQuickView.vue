<script setup lang="ts">
import { useId, useTemplateRef, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BulletList from '@/components/ui/BulletList.vue'
import TechBadge from '@/components/ui/TechBadge.vue'
import { useI18n } from '@/i18n/useI18n'
import type { Project } from '@/types/content'

/** Proyecto abierto; `undefined` cuando la ventana está cerrada. */
const project = defineModel<Project>()

const { t, localize } = useI18n()
const titleId = useId()
const dialog = useTemplateRef('dialog')

// <dialog> modal ya resuelve Escape, el foco contenido y su devolución al botón de origen.
watch(
  project,
  (current) => {
    if (current) dialog.value?.showModal()
  },
  { flush: 'post' },
)
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="titleId"
    class="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-md border border-outline bg-navy-surface text-ink-primary backdrop:bg-navy-base/90"
    @close="project = undefined"
    @click.self="dialog?.close()"
  >
    <div v-if="project" class="flex flex-col gap-gutter-md p-gutter-lg">
      <header
        class="flex items-start justify-between gap-gutter-md border-b border-outline-subtle pb-gutter-md"
      >
        <div class="flex flex-col gap-gutter-xs">
          <h2 :id="titleId" class="font-headline text-headline-md">{{ project.name }}</h2>
          <p class="font-label text-label-md text-ink-secondary tabular-nums">
            {{ localize(project.period) }}
          </p>
        </div>
        <button
          type="button"
          :aria-label="t.projects.closeQuickView"
          class="focus-ring transition-state inline-flex size-10 shrink-0 items-center justify-center rounded border border-outline bg-navy-base hover:border-accent-sky hover:text-accent-sky"
          @click="dialog?.close()"
        >
          <AppIcon name="close" class="text-title-lg" />
        </button>
      </header>

      <p class="font-body text-body-md text-pretty text-ink-secondary">
        {{ localize(project.description) }}
      </p>
      <BulletList :items="project.highlights.map(localize)" class="gap-1.5" />
      <div class="flex flex-wrap gap-gutter-xs">
        <TechBadge v-for="technology in project.technologies" :key="technology">
          {{ technology }}
        </TechBadge>
      </div>

      <footer class="flex justify-end border-t border-outline-subtle pt-gutter-md">
        <BaseButton :href="project.repositoryUrl">
          <AppIcon name="code" class="text-title-lg" />
          {{ t.projects.viewOnGitHub }}
        </BaseButton>
      </footer>
    </div>
  </dialog>
</template>
