<script setup lang="ts">
import BaseCard from '@/components/atoms/BaseCard.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { useLocale } from '@/composables/useLocale'
import { contributions } from '@/data/contributions'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { text } = useLocale()
</script>

<template>
  <section class="section-spacing">
    <div class="container-shell">
      <SectionHeader
        :eyebrow="t('sections.contribution.eyebrow')"
        :title="t('sections.contribution.title')"
        :description="t('sections.contribution.description')"
      />
      <div class="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <BaseCard v-for="item in contributions" :key="text(item.title)" hover>
          <h3 class="font-heading text-xl font-bold text-[var(--color-text)]">
            {{ text(item.title) }}
          </h3>
          <p class="mt-4 leading-7 text-[var(--color-text-secondary)]">
            {{ text(item.description) }}
          </p>
        </BaseCard>
      </div>
    </div>
  </section>
</template>
