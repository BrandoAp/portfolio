<script setup lang="ts">
defineProps<{ emphasis?: boolean }>()
</script>

<template>
  <span
    class="inline-flex items-center rounded-sm border px-2.5 py-1 font-label text-label-md"
    :class="
      emphasis
        ? 'border-ink-primary bg-dark-primary-container text-dark-on-primary-container'
        : 'border-outline bg-dark-surface-container-high text-ink-primary'
    "
  >
    <slot />
  </span>
</template>
