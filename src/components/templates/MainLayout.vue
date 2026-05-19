<script setup lang="ts">
import AppFooter from '@/components/organisms/AppFooter.vue'
import AppHeader from '@/components/organisms/AppHeader.vue'
</script>

<template>
  <div class="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
