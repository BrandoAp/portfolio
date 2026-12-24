<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import PageSection from '@/components/ui/PageSection.vue'
import { services } from '@/content/services'
import { useI18n } from '@/i18n/useI18n'

const { t, localize } = useI18n()
</script>

<template>
  <PageSection id="servicios" :title="t.services.title" tone="raised">
    <template #aside>
      <RouterLink
        :to="{ name: 'projects' }"
        class="focus-ring inline-flex items-center gap-1.5 self-start rounded-sm font-label text-label-md text-accent-sky hover:underline sm:self-auto"
      >
        {{ t.services.exploreProjects }}
        <AppIcon name="arrow_forward" class="text-body-md" />
      </RouterLink>
    </template>

    <div class="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
      <BaseCard
        v-for="service in services"
        :key="service.title.es"
        as="article"
        class="flex flex-col gap-gutter-md"
      >
        <h3 class="flex items-center gap-gutter-sm font-title text-title-lg">
          <AppIcon :name="service.icon" class="text-headline-md text-accent-sky" />
          {{ localize(service.title) }}
        </h3>
        <p class="font-body text-body-md text-pretty text-ink-secondary">
          {{ localize(service.description) }}
        </p>
      </BaseCard>
    </div>
  </PageSection>
</template>
