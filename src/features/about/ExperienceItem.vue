<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'
import BulletList from '@/components/ui/BulletList.vue'
import TechBadge from '@/components/ui/TechBadge.vue'
import { useI18n } from '@/i18n/useI18n'
import type { Experience } from '@/types/content'

defineProps<{ job: Experience }>()

const { t, localize } = useI18n()
</script>

<template>
  <article class="relative">
    <div
      class="absolute top-6 -left-8 flex size-6 items-center justify-center rounded-full md:-left-10 md:size-7"
      :class="
        job.current
          ? 'border-4 border-dark-surface-container-low bg-dark-primary'
          : 'border-2 border-accent-sky bg-navy-base'
      "
      aria-hidden="true"
    >
      <span
        class="size-2 rounded-full"
        :class="job.current ? 'bg-dark-on-primary' : 'bg-accent-sky'"
      />
    </div>

    <BaseCard :border="job.current ? 'strong' : 'default'" class="flex flex-col gap-gutter-md">
      <header
        class="flex flex-col gap-gutter-sm border-b border-outline-subtle pb-gutter-md md:flex-row md:items-start md:justify-between"
      >
        <div class="flex flex-col gap-1">
          <div class="flex flex-wrap items-center gap-gutter-sm">
            <h3 class="font-headline text-headline-md">{{ job.role }}</h3>
            <TechBadge v-if="job.current" emphasis>{{ t.experience.current }}</TechBadge>
          </div>
          <p class="font-title text-title-lg text-accent-sky">{{ job.company }}</p>
        </div>
        <div class="flex shrink-0 flex-col gap-1 font-label md:items-end">
          <span class="text-label-md tabular-nums">{{ localize(job.period) }}</span>
          <span class="text-label-sm text-ink-secondary">{{ localize(job.mode) }}</span>
        </div>
      </header>

      <BulletList :items="job.achievements.map(localize)" class="gap-gutter-sm" />

      <footer class="flex flex-wrap gap-gutter-xs pt-gutter-sm">
        <TechBadge v-for="technology in job.technologies" :key="technology">
          {{ technology }}
        </TechBadge>
      </footer>
    </BaseCard>
  </article>
</template>
