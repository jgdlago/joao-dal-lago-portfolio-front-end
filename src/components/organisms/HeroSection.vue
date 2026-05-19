<script setup lang="ts">
import { ArrowDown, MessageCircle } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseCard from '@/components/atoms/BaseCard.vue'
import { useLocale } from '@/composables/useLocale'
import { useScrollNavigation } from '@/composables/useScrollNavigation'
import { profile } from '@/data/profile'

const { t } = useI18n()
const { text } = useLocale()
const { navigateTo } = useScrollNavigation()
</script>

<template>
  <section
    class="container-shell grid items-center gap-10 pb-12 pt-28 md:pb-16 md:pt-32 lg:grid-cols-[1.15fr_0.85fr]"
  >
    <div>
      <p
        class="font-mono-custom text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]"
      >
        {{ t('hero.eyebrow') }}
      </p>
      <h1
        class="font-heading mt-5 max-w-4xl text-5xl font-extrabold leading-[1.05] text-[var(--color-text)] md:text-6xl"
      >
        {{ profile.headline }}
      </h1>
      <p class="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-secondary)]">
        {{ text(profile.summary) }}
      </p>
      <p class="mt-4 max-w-2xl leading-7 text-[var(--color-text-secondary)]">
        {{ t('hero.experience') }}
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <BaseButton size="lg" @click="navigateTo('#projects')">
          {{ t('actions.viewProjects') }}
          <ArrowDown class="size-4" aria-hidden="true" />
        </BaseButton>
        <BaseButton variant="secondary" size="lg" @click="navigateTo('#contact')">
          {{ t('actions.contact') }}
          <MessageCircle class="size-4" aria-hidden="true" />
        </BaseButton>
      </div>
    </div>

    <BaseCard class="mx-auto w-full max-w-sm">
      <div
        class="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-soft)]"
        role="img"
        :aria-label="profile.image ? t('hero.photoAlt') : t('hero.initialsLabel')"
      >
        <img
          v-if="profile.image"
          class="size-full object-cover"
          :src="profile.image"
          :alt="t('hero.photoAlt')"
          loading="lazy"
        />
        <span v-else class="font-heading text-6xl font-extrabold text-[var(--color-primary)]">
          JDL
        </span>
      </div>
      <div class="mt-6">
        <h2 class="font-heading text-2xl font-bold">{{ profile.name }}</h2>
        <p class="mt-2 text-sm text-[var(--color-text-secondary)]">{{ text(profile.location) }}</p>
      </div>
    </BaseCard>
  </section>
</template>
