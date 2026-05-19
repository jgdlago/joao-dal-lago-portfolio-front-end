<script setup lang="ts">
import BaseCard from '@/components/atoms/BaseCard.vue'
import TechBadge from '@/components/atoms/TechBadge.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { useLocale } from '@/composables/useLocale'
import { stackGroups } from '@/data/stack'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { text } = useLocale()
</script>

<template>
  <section id="stack" class="section-spacing scroll-mt-24 bg-[var(--color-bg-secondary)]">
    <div class="container-shell">
      <SectionHeader
        :eyebrow="t('sections.stack.eyebrow')"
        :title="t('sections.stack.title')"
        :description="t('sections.stack.description')"
      />
      <div class="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <BaseCard v-for="group in stackGroups" :key="text(group.title)">
          <h3 class="font-heading text-xl font-bold text-[var(--color-text)]">
            {{ text(group.title) }}
          </h3>
          <div class="mt-5 flex flex-wrap gap-2">
            <TechBadge v-for="item in group.items" :key="item" :label="item" />
          </div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>
