import { computed, watch } from 'vue'
import { ref } from 'vue'

import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, SUPPORTED_LOCALES, i18n } from '@/i18n'
import type { Locale, LocalizedText } from '@/types/portfolio'

function normalizeLocale(locale: string): Locale {
  return SUPPORTED_LOCALES.includes(locale as Locale) ? (locale as Locale) : DEFAULT_LOCALE
}

function readStoredLocale(): Locale {
  return normalizeLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY) || DEFAULT_LOCALE)
}

const storedLocale = ref<Locale>(readStoredLocale())

storedLocale.value = normalizeLocale(storedLocale.value)
i18n.global.locale.value = storedLocale.value
document.documentElement.lang = storedLocale.value

watch(storedLocale, (locale) => {
  const nextLocale = normalizeLocale(locale)

  storedLocale.value = nextLocale
  i18n.global.locale.value = nextLocale
  document.documentElement.lang = nextLocale
  window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale)
})

export function useLocale() {
  const currentLocale = computed(() => storedLocale.value)

  function setLocale(locale: Locale) {
    storedLocale.value = locale
  }

  function toggleLocale() {
    storedLocale.value = storedLocale.value === 'pt-BR' ? 'en' : 'pt-BR'
  }

  function text(copy: LocalizedText) {
    return copy[currentLocale.value] || copy[DEFAULT_LOCALE]
  }

  return {
    currentLocale,
    setLocale,
    text,
    toggleLocale,
  }
}
