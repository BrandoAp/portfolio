<script setup lang="ts">
import { useRoute } from 'vue-router'
import { navigation, type NavigationItem } from '@/config/navigation'
import { useI18n } from '@/i18n/useI18n'

const emit = defineEmits<{ navigate: [] }>()

const route = useRoute()
const { t } = useI18n()

// RouterLink ignora el hash al decidir qué enlace está activo, y aquí varios comparten página.
const isActive = ({ to }: NavigationItem) =>
  route.name === to.name && route.hash === (to.hash ?? '')
</script>

<template>
  <RouterLink
    v-for="item in navigation"
    :key="item.label"
    :to="item.to"
    :aria-current="isActive(item) ? 'page' : undefined"
    class="focus-ring transition-state rounded-sm font-label text-label-lg"
    :class="isActive(item) ? 'text-accent-sky' : 'text-ink-secondary hover:text-ink-primary'"
    @click="emit('navigate')"
  >
    {{ t.nav.links[item.label] }}
  </RouterLink>
</template>
