<script setup lang="ts">
defineProps<{ items: readonly string[] }>()
</script>

<template>
  <ul class="flex flex-col">
    <li
      v-for="item in items"
      :key="item"
      class="flex items-start gap-2 font-body text-body-md text-ink-secondary"
    >
      <span class="shrink-0 font-label text-accent-sky" aria-hidden="true">·</span>
      <span>{{ item }}</span>
    </li>
  </ul>
</template>
