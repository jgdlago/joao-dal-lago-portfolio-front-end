<script setup lang="ts">
import { ArrowRight, FolderKanban } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseCard from '@/components/atoms/BaseCard.vue'
import TechBadge from '@/components/atoms/TechBadge.vue'
import { useLocale } from '@/composables/useLocale'
import type { Project } from '@/types/portfolio'

defineProps<{
  project: Project
}>()

const { t } = useI18n()
const { text } = useLocale()
</script>

<template>
  <BaseCard hover class="flex h-full flex-col">
    <div
      class="mb-6 flex size-12 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
    >
      <FolderKanban class="size-5" aria-hidden="true" />
    </div>
    <p class="font-mono-custom mb-2 text-xs font-semibold text-[var(--color-primary)]">
      {{ text(project.type) }}
    </p>
    <h3 class="font-heading text-2xl font-bold text-[var(--color-text)]">{{ project.title }}</h3>
    <p class="mt-4 flex-1 leading-7 text-[var(--color-text-secondary)]">
      {{ text(project.summary) }}
    </p>
    <div class="mt-6 flex flex-wrap gap-2">
      <TechBadge v-for="item in project.stack.slice(0, 3)" :key="item" :label="item" />
      <span
        v-if="project.stack.length > 3"
        class="inline-flex rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold text-[var(--color-text-muted)]"
      >
        +{{ project.stack.length - 3 }}
      </span>
    </div>
    <div class="mt-8 flex flex-wrap gap-3">
      <BaseButton
        as="router-link"
        :to="{ name: 'project-detail', params: { slug: project.slug } }"
        variant="secondary"
      >
        {{ t('actions.learnMore') }}
        <ArrowRight class="size-4" aria-hidden="true" />
      </BaseButton>
    </div>
  </BaseCard>
</template>
