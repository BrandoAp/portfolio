<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'outline'
    size?: 'sm' | 'md' | 'lg'
    /** Navegación interna. */
    to?: RouteLocationRaw
    /** Enlace externo o mailto. */
    href?: string
  }>(),
  { variant: 'primary', size: 'md', to: undefined, href: undefined },
)

const variants = {
  primary: 'bg-dark-primary text-dark-on-primary hover:bg-accent-sky',
  secondary:
    'border border-outline bg-navy-surface text-ink-primary hover:border-accent-blue hover:bg-dark-surface-container-high',
  outline:
    'border border-outline bg-navy-base text-ink-primary hover:border-accent-sky hover:text-accent-sky',
}

const sizes = {
  sm: 'gap-1.5 px-gutter-md py-2',
  md: 'gap-gutter-xs px-gutter-md py-2.5',
  lg: 'gap-gutter-sm px-gutter-lg py-3',
}

// Con `to` es un enlace interno, con `href` uno externo y sin ninguno, un botón.
const element = computed(() => {
  if (props.to) return { is: RouterLink, to: props.to }
  if (!props.href) return { is: 'button', type: 'button' }
  const opensNewTab = props.href.startsWith('http')
  return {
    is: 'a',
    href: props.href,
    ...(opensNewTab && { target: '_blank', rel: 'noopener noreferrer' }),
  }
})
</script>

<template>
  <component
    v-bind="element"
    :is="element.is"
    class="focus-ring transition-state inline-flex items-center justify-center rounded font-label text-label-lg"
    :class="[variants[variant], sizes[size]]"
  >
    <slot />
  </component>
</template>
