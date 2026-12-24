<script setup lang="ts">
import PageSection from '@/components/ui/PageSection.vue'
import { experience } from '@/content/experience'
import { useI18n } from '@/i18n/useI18n'
import ExperienceItem from './ExperienceItem.vue'

const { t } = useI18n()
const currentJob = experience.find((job) => job.current)
</script>

<template>
  <PageSection
    id="experiencia"
    :title="t.experience.title"
    :subtitle="t.experience.subtitle"
    tone="raised"
  >
    <template v-if="currentJob" #aside>
      <span
        class="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-dark-primary-container px-3 py-1 font-label text-label-md text-dark-on-primary-container sm:self-auto"
      >
        <span class="size-2 rounded-full bg-diagram-detail" aria-hidden="true" />
        {{ t.experience.activeAt(currentJob.company) }}
      </span>
    </template>

    <div class="relative flex flex-col gap-gutter-xl pl-8 md:pl-10">
      <div class="absolute top-3 bottom-3 left-3 w-px bg-outline md:left-3.5" aria-hidden="true" />
      <ExperienceItem
        v-for="job in experience"
        :key="`${job.company}-${job.period.es}`"
        :job="job"
      />
    </div>
  </PageSection>
</template>
