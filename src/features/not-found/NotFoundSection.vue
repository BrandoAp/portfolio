<script setup lang="ts">
import PageIntro from '@/components/layout/PageIntro.vue'
import { useI18n } from '@/i18n/useI18n'

const { t } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-6xl px-gutter-lg pt-gutter-xl pb-section">
    <PageIntro :title="t.pages.notFound.title" current="404">
      <p class="text-body-lg text-ink-secondary">{{ t.pages.notFound.description }}</p>
    </PageIntro>
  </section>
</template>
