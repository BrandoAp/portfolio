<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'
import { education } from '@/content/education'
import { useI18n } from '@/i18n/useI18n'

const { localize } = useI18n()
</script>

<template>
  <div class="relative flex flex-col gap-gutter-md pl-7">
    <div class="absolute top-3 bottom-3 left-2.5 w-px bg-outline-subtle" aria-hidden="true" />
    <article v-for="degree in education" :key="degree.title.es" class="relative">
      <div
        class="absolute top-6 -left-7 size-5 rounded-full border-2 bg-navy-base"
        :class="degree.current ? 'border-accent-blue' : 'border-outline'"
        aria-hidden="true"
      />
      <BaseCard class="flex flex-col gap-gutter-xs">
        <h3 class="font-title text-title-lg">{{ localize(degree.title) }}</h3>
        <p class="font-body text-body-md text-accent-sky">{{ degree.institution }}</p>
        <p class="font-label text-label-md text-ink-secondary tabular-nums">
          {{ localize(degree.period) }}
        </p>
      </BaseCard>
    </article>
  </div>
</template>
