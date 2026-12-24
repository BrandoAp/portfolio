<script setup lang="ts">
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import { profile } from '@/content/profile'
import { useI18n } from '@/i18n/useI18n'

const route = useRoute()
const { locale, t, localize } = useI18n()

watchEffect(() => {
  const page = route.meta.title
  document.documentElement.lang = locale.value
  document.title = page
    ? `${t.value.nav[page]} | ${profile.name}`
    : `${profile.name} | ${localize(profile.role).replace(' | ', ' · ')}`
})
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
