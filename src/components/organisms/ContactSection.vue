<script setup lang="ts">
import ContactLink from '@/components/molecules/ContactLink.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { useContactLinks } from '@/composables/useContactLinks'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { allChannels } = useContactLinks()
</script>

<template>
  <section id="contact" class="section-spacing scroll-mt-24">
    <div class="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <SectionHeader
          :eyebrow="t('sections.contact.eyebrow')"
          :title="t('sections.contact.title')"
          :description="t('sections.contact.description')"
        />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <ContactLink v-for="channel in allChannels" :key="channel.kind" :channel="channel" />
      </div>
    </div>
  </section>
</template>
