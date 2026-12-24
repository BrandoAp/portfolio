<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'
import PageSection from '@/components/ui/PageSection.vue'
import TechBadge from '@/components/ui/TechBadge.vue'
import { coreSkills, skillGroups } from '@/content/skills'
import { useI18n } from '@/i18n/useI18n'

const { t, localize } = useI18n()
</script>

<template>
  <PageSection id="habilidades" :title="t.skills.title">
    <BaseCard border="strong" class="flex flex-col gap-gutter-md">
      <h3 class="font-title text-title-lg">{{ localize(coreSkills.title) }}</h3>
      <div class="flex flex-wrap gap-gutter-sm">
        <TechBadge v-for="skill in coreSkills.skills" :key="skill" emphasis>{{ skill }}</TechBadge>
      </div>
    </BaseCard>

    <div class="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
      <BaseCard
        v-for="group in skillGroups"
        :key="group.title.es"
        class="flex flex-col gap-gutter-md"
      >
        <h3 class="font-title text-title-lg">{{ localize(group.title) }}</h3>
        <div class="flex flex-wrap gap-gutter-xs">
          <TechBadge v-for="skill in group.skills" :key="skill">{{ skill }}</TechBadge>
        </div>
      </BaseCard>
    </div>
  </PageSection>
</template>
