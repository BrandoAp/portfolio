<script setup lang="ts">
import { techLogos } from './techLogos'
</script>

<template>
  <ul
    class="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-subtle pt-gutter-sm font-label text-label-sm text-ink-secondary"
  >
    <li v-for="logo in techLogos" :key="logo.name" class="flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-4">
        <path :d="logo.path" />
      </svg>
      {{ logo.name }}
    </li>
    <li class="flex items-center gap-1.5">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
        class="size-4"
      >
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9" />
      </svg>
      Claude Code · MCP
    </li>
  </ul>
</template>
