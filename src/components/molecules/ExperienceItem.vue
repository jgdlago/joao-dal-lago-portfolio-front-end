<script setup lang="ts">
import TechBadge from '@/components/atoms/TechBadge.vue'
import { useLocale } from '@/composables/useLocale'
import type { Experience } from '@/types/portfolio'

defineProps<{
  experience: Experience
}>()

const { text } = useLocale()
</script>

<template>
  <article class="relative border-l border-[var(--color-border-strong)] pl-6">
    <span
      class="absolute -left-[7px] top-2 size-3 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-primary)]"
      aria-hidden="true"
    />
    <p class="font-mono-custom text-xs font-semibold uppercase text-[var(--color-primary)]">
      {{ text(experience.period) }}
    </p>
    <h3 class="font-heading mt-2 text-2xl font-bold text-[var(--color-text)]">
      {{ experience.company }}
    </h3>
    <p class="mt-4 leading-7 text-[var(--color-text-secondary)]">
      {{ text(experience.description) }}
    </p>
    <ul class="mt-5 space-y-3 text-sm leading-6 text-[var(--color-text-secondary)]">
      <li v-for="highlight in experience.highlights" :key="text(highlight)" class="flex gap-3">
        <span
          class="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent-dark)]"
          aria-hidden="true"
        />
        <span>{{ text(highlight) }}</span>
      </li>
    </ul>
    <div class="mt-5 flex flex-wrap gap-2">
      <TechBadge v-for="item in experience.stack" :key="item" :label="item" />
    </div>
  </article>
</template>
