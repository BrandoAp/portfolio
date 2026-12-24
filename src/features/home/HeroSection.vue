<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { profile } from '@/content/profile'
import { useI18n } from '@/i18n/useI18n'
import NodeNetwork from './NodeNetwork.vue'
import TechStrip from './TechStrip.vue'

const { t, localize } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-6xl px-gutter-lg pt-gutter-xl pb-section md:pt-section md:pb-24">
    <div class="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-lg lg:col-span-7">
        <p
          class="inline-flex items-center gap-gutter-sm self-start rounded-full border border-outline-subtle bg-navy-surface px-3 py-1 font-label text-label-md"
        >
          <span class="size-2 rounded-full bg-ink-primary" aria-hidden="true" />
          {{ localize(profile.location) }} · {{ profile.languages }}
        </p>

        <div class="flex flex-col gap-gutter-sm">
          <h1 class="font-display text-display-lg-mobile text-balance md:text-display-lg">
            {{ profile.name }}
          </h1>
          <p class="font-headline text-headline-md text-balance text-accent-sky">
            {{ localize(profile.role) }}
          </p>
          <p class="font-label text-label-md text-ink-secondary">
            {{ localize(profile.stackLine) }}
          </p>
        </div>

        <p class="max-w-prose font-body text-body-lg text-pretty text-ink-primary/90">
          {{ localize(profile.pitch) }}
        </p>

        <div class="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
          <BaseButton :href="`mailto:${profile.email}`">
            <AppIcon name="mail" class="text-title-lg" />
            {{ t.hero.email }}
          </BaseButton>
          <BaseButton variant="secondary" :to="{ name: 'projects' }">
            {{ t.hero.projects }}
            <AppIcon name="arrow_forward" class="text-title-lg" />
          </BaseButton>
          <BaseButton variant="outline" :to="{ name: 'about' }">
            <AppIcon name="timeline" class="text-title-lg" />
            {{ t.nav.links.about }}
          </BaseButton>
        </div>
      </div>

      <BaseCard border="default" class="flex flex-col gap-gutter-md lg:col-span-5">
        <NodeNetwork />
        <TechStrip />
      </BaseCard>
    </div>
  </section>
</template>
