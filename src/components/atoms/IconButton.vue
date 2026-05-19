<script setup lang="ts">
defineProps<{
  ariaLabel: string
  pressed?: boolean
}>()
</script>

<template>
  <button
    class="inline-flex size-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] shadow-sm shadow-[var(--color-card-shadow)] transition hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
    type="button"
    :aria-label="ariaLabel"
    :aria-pressed="pressed"
  >
    <slot />
  </button>
</template>
