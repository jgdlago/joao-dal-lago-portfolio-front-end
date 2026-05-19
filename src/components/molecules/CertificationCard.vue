<script setup lang="ts">
import { Award } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

import { useLocale } from '@/composables/useLocale'
import type { Certification } from '@/types/portfolio'

defineProps<{
  certification: Certification
}>()

const emit = defineEmits<{
  open: [certification: Certification]
}>()

const { t } = useI18n()
const { text } = useLocale()
</script>

<template>
  <button
    class="group grid grid-cols-[4.25rem_1fr] gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-left transition hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-soft)]"
    type="button"
    :aria-label="`${t('sections.certifications.openPreview')}: ${text(certification.title)}`"
    @click="emit('open', certification)"
  >
    <span
      class="relative block aspect-[4/3] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)]"
    >
      <img
        class="size-full object-contain p-1 transition duration-200 group-hover:scale-105"
        :src="certification.image"
        :alt="text(certification.title)"
        loading="lazy"
      />
    </span>
    <span class="min-w-0 self-center">
      <span class="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)]">
        <Award class="size-3.5" aria-hidden="true" />
        {{ certification.provider }}
      </span>
      <span class="mt-1 block truncate text-sm font-bold text-[var(--color-text)]">
        {{ text(certification.title) }}
      </span>
      <span class="mt-0.5 block text-xs text-[var(--color-text-muted)]">
        {{ text(certification.category) }}
      </span>
    </span>
  </button>
</template>
