<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'

/** Franja de ancho completo con contenido centrado. `tone` permite alternar el fondo. */
withDefaults(
  defineProps<{
    /** Ancla para enlazar la sección desde el menú. */
    id?: string
    title?: string
    subtitle?: string
    tone?: 'base' | 'raised'
  }>(),
  { id: undefined, title: undefined, subtitle: undefined, tone: 'base' },
)

defineSlots<{ default(): unknown; aside?(): unknown }>()
</script>

<template>
  <section
    :id="id"
    class="border-t border-outline-subtle"
    :class="{ 'bg-dark-surface-container-low': tone === 'raised' }"
  >
    <div class="mx-auto flex max-w-6xl flex-col gap-gutter-xl px-gutter-lg py-section">
      <div
        v-if="title"
        class="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end"
      >
        <div class="flex max-w-prose flex-col gap-gutter-xs">
          <SectionTitle>{{ title }}</SectionTitle>
          <p v-if="subtitle" class="font-body text-body-md text-pretty text-ink-secondary">
            {{ subtitle }}
          </p>
        </div>
        <slot name="aside" />
      </div>
      <slot />
    </div>
  </section>
</template>
