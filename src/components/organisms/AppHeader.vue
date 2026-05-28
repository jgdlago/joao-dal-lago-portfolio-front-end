<script setup lang="ts">
import { ChevronRight, Menu, X } from 'lucide-vue-next'
import { onBeforeUnmount, ref, watch } from 'vue'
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

watch(isMenuOpen, (isOpen) => {
  document.documentElement.classList.toggle('mobile-menu-open', isOpen)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('mobile-menu-open')
})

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
          class="inline-flex size-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm transition hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-soft)]"
          type="button"
          aria-controls="mobile-menu"
          :aria-label="isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = !isMenuOpen"
        >
          <X v-if="isMenuOpen" class="size-5" aria-hidden="true" />
          <Menu v-else class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-3 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div v-if="isMenuOpen" class="fixed inset-x-0 bottom-0 top-20 z-40 lg:hidden">
        <button
          class="mobile-menu-backdrop absolute inset-0"
          type="button"
          :aria-label="t('nav.closeMenu')"
          @click="isMenuOpen = false"
        />
        <nav
          id="mobile-menu"
          class="container-shell relative mt-3 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_94%,transparent)] p-2 shadow-2xl shadow-[var(--color-card-shadow)] backdrop-blur-xl"
          :aria-label="t('nav.mobile')"
        >
          <button
            v-for="item in navigationItems"
            :key="item.href"
            class="group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left text-sm font-semibold text-[var(--color-text-secondary)] transition hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
            type="button"
            @click="handleNavigate(item.href)"
          >
            <span>{{ t(item.labelKey) }}</span>
            <ChevronRight
              class="size-4 text-[var(--color-text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]"
              aria-hidden="true"
            />
          </button>
        </nav>
      </div>
    </Transition>
  </header>
</template>
