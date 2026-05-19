<script setup lang="ts">
import { Languages } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

import { useLocale } from '@/composables/useLocale'

const { t } = useI18n()
const { currentLocale, toggleLocale } = useLocale()
</script>

<template>
  <button
    class="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm font-semibold text-[var(--color-text-secondary)] shadow-sm shadow-[var(--color-card-shadow)] transition hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
    type="button"
    :aria-label="t('locale.toggle')"
    @click="toggleLocale"
  >
    <Languages class="size-4" aria-hidden="true" />
    <span>{{ currentLocale === 'pt-BR' ? 'PT' : 'EN' }}</span>
  </button>
</template>
