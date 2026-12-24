<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '@/i18n/useI18n'
import type { ArchitectureNode, Project } from '@/types/content'

const props = defineProps<{
  projectName: string
  nodes: NonNullable<Project['architecture']>
}>()

const { t } = useI18n()

// El nodo central es más grande y oscuro: es la pieza que construye el proyecto.
const layout = [
  { x: 16, y: 64, width: 72, height: 52, core: false },
  { x: 132, y: 56, width: 96, height: 68, core: true },
  { x: 272, y: 64, width: 72, height: 52, core: false },
] as const

const FIRST_LINE = 14
const LINE_HEIGHT = 14

const boxes = computed(() =>
  layout.map((box, index) => {
    const node = props.nodes[index] as ArchitectureNode
    const textHeight = FIRST_LINE + node.details.length * LINE_HEIGHT
    const titleY = box.y + (box.height - textHeight) / 2 + 10
    return { ...box, ...node, centerX: box.x + box.width / 2, titleY }
  }),
)

const description = computed(() =>
  t.value.projects.architectureAlt(
    props.projectName,
    props.nodes.map((node) => node.title).join(' → '),
  ),
)
</script>

<template>
  <svg viewBox="0 0 360 180" fill="none" role="img" :aria-label="description" class="size-full">
    <path d="M88 90h44M228 90h44" class="stroke-ink-primary" stroke-width="1.5" />
    <g v-for="box in boxes" :key="box.x" text-anchor="middle">
      <rect
        :x="box.x"
        :y="box.y"
        :width="box.width"
        :height="box.height"
        rx="6"
        stroke-width="1.5"
        :class="
          box.core
            ? 'fill-dark-primary-container stroke-ink-primary'
            : 'fill-navy-base stroke-outline'
        "
      />
      <text
        :x="box.centerX"
        :y="box.titleY"
        font-size="11"
        font-weight="600"
        class="font-body"
        :class="box.core ? 'fill-dark-on-primary-container' : 'fill-ink-primary'"
      >
        {{ box.title }}
      </text>
      <text
        v-for="(detail, index) in box.details"
        :key="detail"
        :x="box.centerX"
        :y="box.titleY + (index + 1) * LINE_HEIGHT"
        font-size="9"
        class="font-label"
        :class="box.core ? 'fill-diagram-detail' : 'fill-ink-secondary'"
      >
        {{ detail }}
      </text>
    </g>
  </svg>
</template>
