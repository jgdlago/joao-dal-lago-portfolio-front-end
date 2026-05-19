<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

import IconButton from '@/components/atoms/IconButton.vue'
import { useTheme } from '@/composables/useTheme'

const { t } = useI18n()
const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <IconButton
    :aria-label="t('theme.toggle')"
    :ariaLabel="t('theme.toggle')"
    :pressed="isDark"
    @click="toggleTheme"
  >
    <Moon v-if="isDark" class="size-4" aria-hidden="true" />
    <Sun v-else class="size-4" aria-hidden="true" />
  </IconButton>
</template>
