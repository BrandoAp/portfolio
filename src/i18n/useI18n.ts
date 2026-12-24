import { computed, ref } from 'vue'
import type { Locale, Localized } from '@/types/content'
import { en } from './en'
import { es, type Messages } from './es'

const STORAGE_KEY = 'portfolio-locale'
const DEFAULT_LOCALE: Locale = 'es'
const messages: Record<Locale, Messages> = { es, en }

// El almacenamiento puede estar bloqueado por el navegador; el idioma sigue funcionando sin él.
function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'es' || stored === 'en' ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

function storeLocale(value: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Sin almacenamiento, la elección dura lo que dure la visita.
  }
}

const locale = ref<Locale>(readStoredLocale())
const t = computed(() => messages[locale.value])

function toggleLocale() {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  storeLocale(locale.value)
}

function localize<T>(value: Localized<T>): T {
  return value[locale.value]
}

/** `t`: textos de interfaz. `localize`: elige el idioma de un dato de src/content. */
export function useI18n() {
  return { locale, t, localize, toggleLocale }
}
