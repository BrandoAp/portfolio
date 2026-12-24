<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import { certifications } from '@/content/certifications'
import { useI18n } from '@/i18n/useI18n'

const { localize } = useI18n()
</script>

<template>
  <div class="flex flex-col gap-gutter-sm">
    <a
      v-for="certification in certifications"
      :key="certification.url"
      :href="certification.url"
      target="_blank"
      rel="noopener noreferrer"
      class="focus-ring transition-state flex items-center justify-between gap-gutter-md rounded-md border border-outline bg-dark-surface-container-low p-gutter-md hover:border-accent-sky"
    >
      <div class="flex flex-col gap-1">
        <h3 class="font-title text-title-lg">{{ certification.title }}</h3>
        <p class="font-label text-label-md text-ink-secondary tabular-nums">
          {{ certification.issuer }} · {{ localize(certification.date) }}
        </p>
      </div>
      <AppIcon name="arrow_outward" class="text-title-lg text-accent-sky" />
    </a>
  </div>
</template>
