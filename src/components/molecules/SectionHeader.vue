<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
}>()
</script>

<template>
  <header class="max-w-3xl">
    <p
      v-if="eyebrow"
      class="font-mono-custom mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]"
    >
      {{ eyebrow }}
    </p>
    <h2 class="font-heading text-3xl font-bold leading-tight text-[var(--color-text)] md:text-4xl">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-4 text-base leading-7 text-[var(--color-text-secondary)]">
      {{ description }}
    </p>
  </header>
</template>
