import { createI18n } from 'vue-i18n'

import { messages } from './messages'
import type { Locale } from '@/types/portfolio'

export const DEFAULT_LOCALE: Locale = 'pt-BR'
export const SUPPORTED_LOCALES: Locale[] = ['pt-BR', 'en']
export const LOCALE_STORAGE_KEY = 'portfolio-locale'

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE
  }

  const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY)

  return SUPPORTED_LOCALES.includes(storedLocale as Locale)
    ? (storedLocale as Locale)
    : DEFAULT_LOCALE
}

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages,
})
