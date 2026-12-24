<script setup lang="ts">
import { icons, type IconName } from './icons'

defineProps<{ name: IconName }>()
</script>

<template>
  <!-- Los SVG vienen del paquete de iconos, nunca de datos externos. -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <span class="inline-block size-[1em] shrink-0" aria-hidden="true" v-html="icons[name]" />
</template>

<style scoped>
span :deep(svg) {
  width: 100%;
  height: 100%;
  fill: currentColor;
}
</style>
