<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <span
    class="font-mono-custom inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-primary-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)]"
  >
    {{ label }}
  </span>
</template>
