<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import PageSection from '@/components/ui/PageSection.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { profile } from '@/content/profile'
import { useI18n } from '@/i18n/useI18n'

const { t } = useI18n()
</script>

<template>
  <PageSection id="contacto" tone="raised">
    <BaseCard border="default" class="flex flex-col gap-gutter-lg md:p-gutter-xl">
      <div class="flex max-w-prose flex-col gap-gutter-sm">
        <SectionTitle>{{ t.contact.title }}</SectionTitle>
        <p class="font-body text-body-lg text-pretty text-ink-secondary">{{ t.contact.cta }}</p>
      </div>

      <div class="flex flex-wrap items-center gap-gutter-md">
        <BaseButton size="lg" :href="`mailto:${profile.email}`">
          <AppIcon name="mail" class="text-title-lg" />
          {{ profile.email }}
        </BaseButton>
        <BaseButton size="lg" variant="outline" :href="profile.links.linkedin">
          <AppIcon name="person" class="text-title-lg" />
          LinkedIn
        </BaseButton>
        <BaseButton size="lg" variant="outline" :href="profile.links.github">
          <AppIcon name="code" class="text-title-lg" />
          GitHub
        </BaseButton>
      </div>
    </BaseCard>
  </PageSection>
</template>
