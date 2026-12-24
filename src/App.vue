<script setup lang="ts">
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import { useI18n } from '@/i18n/useI18n'
import type { RouteName } from '@/router/routes'
import { applyPageHead, getPageHead } from '@/seo/pageHead'

const route = useRoute()
const { locale, t } = useI18n()

// Con `flush: 'post'` no se ejecuta al generar el HTML estático, donde no existe `document`.
watchEffect(
  () => {
    document.documentElement.lang = locale.value
    // Antes de la primera navegación la ruta aún no tiene nombre.
    if (route.name) applyPageHead(getPageHead(route.name as RouteName, route.path, t.value))
  },
  { flush: 'post' },
)
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-navy-base font-body text-ink-primary antialiased selection:bg-dark-primary-container selection:text-dark-on-primary-container"
  >
    <AppHeader />
    <main class="flex-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
