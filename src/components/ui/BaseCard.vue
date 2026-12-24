<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: 'div' | 'article' | 'li'
    border?: 'subtle' | 'default' | 'strong'
  }>(),
  { as: 'div', border: 'subtle' },
)

const borders = {
  subtle: 'border-outline-subtle',
  default: 'border-outline',
  strong: 'border-accent-blue',
}
</script>

<template>
  <component
    :is="as"
    class="rounded-md border bg-navy-surface p-gutter-lg"
    :class="borders[border]"
  >
    <slot />
  </component>
</template>
