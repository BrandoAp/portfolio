<script setup lang="ts">
import { profile } from '@/content/profile'
import { useI18n } from '@/i18n/useI18n'

const { localize } = useI18n()
</script>

<template>
  <footer class="border-t border-outline-subtle bg-navy-base">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-gutter-sm px-gutter-lg py-gutter-lg font-label text-label-md text-ink-secondary sm:flex-row"
    >
      <span>{{ profile.name }} · {{ localize(profile.location) }}</span>
      <span>{{ profile.coreStack.join(' · ') }}</span>
    </div>
  </footer>
</template>
