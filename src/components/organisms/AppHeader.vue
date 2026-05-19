<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import LocaleToggle from '@/components/molecules/LocaleToggle.vue'
import ThemeToggle from '@/components/molecules/ThemeToggle.vue'
import { useScrollNavigation } from '@/composables/useScrollNavigation'
import { navigationItems } from '@/data/navigation'
import { profile } from '@/data/profile'

const { t } = useI18n()
const { navigateTo } = useScrollNavigation()
const router = useRouter()
const isMenuOpen = ref(false)

function handleNavigate(hash: string) {
  navigateTo(hash)
  isMenuOpen.value = false
}

function scrollToTop() {
  void router.push({ name: 'home' })
  isMenuOpen.value = false
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg)_82%,transparent)] backdrop-blur-xl"
  >
    <div class="container-shell flex h-20 items-center justify-between gap-4">
      <button
        class="font-heading text-lg font-bold text-[var(--color-text)]"
        type="button"
        @click="scrollToTop"
      >
        {{ profile.name }}
      </button>

      <nav class="hidden items-center gap-1 lg:flex" :aria-label="t('nav.primary')">
        <button
          v-for="item in navigationItems"
          :key="item.href"
          class="rounded-full px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)] transition hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
          type="button"
          @click="handleNavigate(item.href)"
        >
          {{ t(item.labelKey) }}
        </button>
      </nav>

      <div class="hidden items-center gap-2 lg:flex">
        <LocaleToggle />
        <ThemeToggle />
      </div>

      <div class="flex items-center gap-2 lg:hidden">
        <LocaleToggle />
        <ThemeToggle />
        <button
          class="inline-flex size-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
          type="button"
          :aria-label="isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = !isMenuOpen"
        >
          <X v-if="isMenuOpen" class="size-5" aria-hidden="true" />
          <Menu v-else class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-if="isMenuOpen"
      class="container-shell grid gap-2 pb-5 lg:hidden"
      :aria-label="t('nav.mobile')"
    >
      <button
        v-for="item in navigationItems"
        :key="item.href"
        class="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-left text-sm font-semibold text-[var(--color-text-secondary)]"
        type="button"
        @click="handleNavigate(item.href)"
      >
        {{ t(item.labelKey) }}
      </button>
    </nav>
  </header>
</template>
