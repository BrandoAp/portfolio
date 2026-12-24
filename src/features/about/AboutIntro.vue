<script setup lang="ts">
import PageIntro from '@/components/layout/PageIntro.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import { profile } from '@/content/profile'
import { workAreas } from '@/content/workAreas'
import { useI18n } from '@/i18n/useI18n'

const { t, localize } = useI18n()
</script>

<template>
  <section
    class="mx-auto flex max-w-6xl flex-col gap-gutter-xl px-gutter-lg pt-gutter-xl pb-section"
  >
    <PageIntro :title="t.about.title" :current="t.nav.links.about">
      <p class="font-label text-label-lg text-accent-sky">{{ localize(profile.roleLine) }}</p>
    </PageIntro>

    <div class="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-lg lg:col-span-5">
        <p class="font-body text-body-lg text-pretty text-ink-secondary">
          {{ localize(profile.summary) }}
        </p>
        <div
          class="flex flex-col gap-gutter-md rounded-md border border-outline-subtle bg-dark-surface-container-low p-gutter-lg"
        >
          <h2 class="flex items-center gap-gutter-sm font-title text-title-lg">
            <AppIcon name="terminal" class="text-accent-sky" />
            {{ t.about.howIWork }}
          </h2>
          <p class="font-body text-body-md text-pretty text-ink-secondary">
            {{ localize(profile.howIWork) }}
          </p>
        </div>
      </div>

      <BaseCard class="flex flex-col gap-gutter-lg lg:col-span-7">
        <header
          class="flex items-center justify-between gap-gutter-md border-b border-outline-subtle pb-gutter-md"
        >
          <h2 class="font-headline text-headline-md">{{ t.about.workAreas }}</h2>
          <span class="font-label text-label-md text-accent-sky">
            {{ profile.coreStack.join(' · ') }}
          </span>
        </header>
        <ul class="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
          <li
            v-for="area in workAreas"
            :key="area.title.es"
            class="flex flex-col gap-gutter-xs rounded border border-outline-subtle bg-dark-surface-container-low p-gutter-md"
          >
            <h3 class="flex items-center gap-gutter-sm font-title text-title-lg">
              <AppIcon :name="area.icon" class="text-accent-sky" />
              {{ localize(area.title) }}
            </h3>
            <p class="font-body text-body-md text-pretty text-ink-secondary">
              {{ localize(area.description) }}
            </p>
          </li>
        </ul>
      </BaseCard>
    </div>
  </section>
</template>
