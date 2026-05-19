<script setup lang="ts">
import BaseCard from '@/components/atoms/BaseCard.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { useLocale } from '@/composables/useLocale'
import { profile } from '@/data/profile'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { text } = useLocale()
</script>

<template>
  <section id="about" class="section-spacing-compact scroll-mt-24">
    <div class="container-shell">
      <SectionHeader
        :eyebrow="t('sections.about.eyebrow')"
        :title="t('sections.about.title')"
        :description="t('sections.about.description')"
      />

      <div class="mt-12 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <BaseCard>
          <p class="font-mono-custom text-xs font-semibold uppercase text-[var(--color-primary)]">
            {{ t('sections.about.profileTitle') }}
          </p>
          <div class="mt-5 space-y-5 leading-8 text-[var(--color-text-secondary)]">
            <p v-for="paragraph in profile.extendedSummary" :key="text(paragraph)">
              {{ text(paragraph) }}
            </p>
          </div>
        </BaseCard>

        <div class="grid gap-6">
          <BaseCard>
            <h3 class="font-heading text-xl font-bold text-[var(--color-text)]">
              {{ t('sections.about.focusTitle') }}
            </h3>
            <ul class="mt-5 space-y-4 text-sm leading-6 text-[var(--color-text-secondary)]">
              <li v-for="item in profile.focusAreas" :key="text(item)" class="flex gap-3">
                <span
                  class="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <span>{{ text(item) }}</span>
              </li>
            </ul>
          </BaseCard>

          <BaseCard>
            <h3 class="font-heading text-xl font-bold text-[var(--color-text)]">
              {{ t('sections.about.contextsTitle') }}
            </h3>
            <ul class="mt-5 space-y-4 text-sm leading-6 text-[var(--color-text-secondary)]">
              <li v-for="item in profile.operatingContexts" :key="text(item)" class="flex gap-3">
                <span
                  class="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent-dark)]"
                  aria-hidden="true"
                />
                <span>{{ text(item) }}</span>
              </li>
            </ul>
          </BaseCard>
        </div>
      </div>

      <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <BaseCard v-for="highlight in profile.highlights" :key="text(highlight)" :padded="false">
          <p class="p-5 text-sm font-semibold text-[var(--color-text)]">{{ text(highlight) }}</p>
        </BaseCard>
      </div>
    </div>
  </section>
</template>
