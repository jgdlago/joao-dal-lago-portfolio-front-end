<script setup lang="ts">
import ExperienceItem from '@/components/molecules/ExperienceItem.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { experiences } from '@/data/experiences'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="experience" class="section-spacing scroll-mt-24 bg-[var(--color-bg-secondary)]">
    <div class="container-shell">
      <SectionHeader
        :eyebrow="t('sections.experience.eyebrow')"
        :title="t('sections.experience.title')"
        :description="t('sections.experience.description')"
      />
      <div class="mt-12 max-w-5xl space-y-10">
        <ExperienceItem
          v-for="experience in experiences"
          :key="experience.company"
          :experience="experience"
        />
      </div>
    </div>
  </section>
</template>
