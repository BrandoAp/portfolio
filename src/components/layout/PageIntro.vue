<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import { useI18n } from '@/i18n/useI18n'

/** Encabezado de las páginas interiores: ruta de navegación, título y entradilla. */
defineProps<{ title: string; current: string }>()

const { t } = useI18n()
</script>

<template>
  <div class="flex max-w-prose flex-col gap-gutter-sm">
    <nav
      :aria-label="t.nav.breadcrumb"
      class="flex items-center gap-gutter-sm font-label text-label-md text-ink-secondary"
    >
      <RouterLink
        :to="{ name: 'home' }"
        class="focus-ring inline-flex items-center gap-1 rounded-sm text-accent-sky hover:underline"
      >
        <AppIcon name="arrow_back" class="text-body-md" />
        {{ t.nav.links.home }}
      </RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ current }}</span>
    </nav>
    <h1
      class="font-display text-display-lg-mobile text-balance text-ink-primary md:text-display-lg"
    >
      {{ title }}
    </h1>
    <slot />
  </div>
</template>
