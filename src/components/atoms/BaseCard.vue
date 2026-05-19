<script setup lang="ts">
withDefaults(
  defineProps<{
    hover?: boolean
    padded?: boolean
  }>(),
  {
    hover: false,
    padded: true,
  },
)
</script>

<template>
  <div
    class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_24px_80px_var(--color-card-shadow)] transition duration-200"
    :class="[
      padded ? 'p-6 md:p-8' : '',
      hover ? 'hover:-translate-y-1 hover:border-[var(--color-border-strong)]' : '',
    ]"
  >
    <slot />
  </div>
</template>
