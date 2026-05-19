<script setup lang="ts">
import ProjectCard from '@/components/molecules/ProjectCard.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { projects } from '@/data/projects'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="projects" class="section-spacing scroll-mt-24">
    <div class="container-shell">
      <SectionHeader
        :eyebrow="t('sections.projects.eyebrow')"
        :title="t('sections.projects.title')"
        :description="t('sections.projects.description')"
      />
      <div class="mt-12 grid gap-6 lg:grid-cols-2">
        <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
      </div>
    </div>
  </section>
</template>
