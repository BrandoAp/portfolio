<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { profile } from '@/content/profile'
import { useI18n } from '@/i18n/useI18n'
import BrandMark from './BrandMark.vue'
import NavigationLinks from './NavigationLinks.vue'

const { t, toggleLocale } = useI18n()
const isMenuOpen = ref(false)

const controlClasses =
  'focus-ring transition-state inline-flex items-center justify-center rounded border border-outline bg-navy-surface text-ink-primary hover:border-accent-sky hover:text-accent-sky'
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-outline-subtle bg-navy-base">
    <div
      class="mx-auto flex max-w-6xl items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md"
    >
      <RouterLink
        :to="{ name: 'home' }"
        class="focus-ring flex items-center gap-gutter-sm rounded-sm font-headline text-title-lg"
        @click="isMenuOpen = false"
      >
        <BrandMark />
        {{ profile.name }}
      </RouterLink>

      <nav :aria-label="t.nav.label" class="hidden items-center gap-gutter-lg md:flex">
        <NavigationLinks />
      </nav>

      <div class="flex items-center gap-gutter-sm">
        <button
          type="button"
          data-testid="language-toggle"
          :aria-label="t.language.switch"
          class="gap-1.5 px-3 py-1.5 font-label text-label-md"
          :class="controlClasses"
          @click="toggleLocale"
        >
          <AppIcon name="translate" class="text-body-md" />
          {{ t.language.label }}
        </button>

        <button
          type="button"
          aria-controls="mobile-menu"
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? t.nav.closeMenu : t.nav.openMenu"
          class="size-10 md:hidden"
          :class="controlClasses"
          @click="isMenuOpen = !isMenuOpen"
        >
          <AppIcon :name="isMenuOpen ? 'close' : 'menu'" class="text-title-lg" />
        </button>
      </div>
    </div>

    <nav
      v-show="isMenuOpen"
      id="mobile-menu"
      :aria-label="t.nav.mobileLabel"
      class="flex flex-col gap-gutter-lg border-t border-outline-subtle bg-dark-surface-container-low px-gutter-lg py-gutter-lg md:hidden"
    >
      <NavigationLinks @navigate="isMenuOpen = false" />
    </nav>
  </header>
</template>
