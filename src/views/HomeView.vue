<script setup lang="ts">
import AboutSection from '@/components/organisms/AboutSection.vue'
import ContactSection from '@/components/organisms/ContactSection.vue'
import ContributionSection from '@/components/organisms/ContributionSection.vue'
import ExperienceSection from '@/components/organisms/ExperienceSection.vue'
import HeroSection from '@/components/organisms/HeroSection.vue'
import ProjectsSection from '@/components/organisms/ProjectsSection.vue'
import ResumeSection from '@/components/organisms/ResumeSection.vue'
import StackSection from '@/components/organisms/StackSection.vue'
import MainLayout from '@/components/templates/MainLayout.vue'
</script>

<template>
  <MainLayout>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <ProjectsSection />
    <StackSection />
    <ContributionSection />
    <ResumeSection />
    <ContactSection />
  </MainLayout>
</template>
