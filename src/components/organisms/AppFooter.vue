<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { profile } from '@/data/profile'

const { t } = useI18n()
</script>

<template>
  <footer class="border-t border-[var(--color-border)] py-10">
    <div
      class="container-shell flex flex-col gap-3 text-sm text-[var(--color-text-muted)] md:flex-row md:items-center md:justify-between"
    >
      <p>© {{ profile.name }}</p>
      <p>{{ profile.headline }}</p>
    </div>
  </footer>
</template>
