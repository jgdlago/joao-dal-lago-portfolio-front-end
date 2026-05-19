<script setup lang="ts">
import { FileDown, Linkedin } from 'lucide-vue-next'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseCard from '@/components/atoms/BaseCard.vue'
import CertificationCard from '@/components/molecules/CertificationCard.vue'
import SectionHeader from '@/components/molecules/SectionHeader.vue'
import { useLocale } from '@/composables/useLocale'
import { certifications } from '@/data/certifications'
import { contactChannels, resumePath } from '@/data/contact'
import type { Certification } from '@/types/portfolio'

const { t } = useI18n()
const { text } = useLocale()
const linkedin = contactChannels.find((channel) => channel.kind === 'linkedin')
const selectedCertification = ref<Certification | null>(null)

function openPreview(certification: Certification) {
  selectedCertification.value = certification
}

function closePreview() {
  selectedCertification.value = null
}
</script>

<template>
  <section id="education" class="section-spacing scroll-mt-24 bg-[var(--color-bg-secondary)]">
    <div class="container-shell">
      <SectionHeader
        :eyebrow="t('sections.resume.eyebrow')"
        :title="t('sections.resume.title')"
        :description="t('sections.resume.description')"
      />

      <div class="mt-12 grid gap-10">
        <BaseCard>
          <div class="grid gap-8 lg:grid-cols-[0.38fr_1fr] lg:items-start">
            <div>
              <p
                class="font-mono-custom text-xs font-semibold uppercase text-[var(--color-primary)]"
              >
                {{ t('sections.resume.graduationTitle') }}
              </p>
              <h3 class="font-heading mt-3 text-2xl font-bold text-[var(--color-text)]">
                {{ t('sections.resume.graduationName') }}
              </h3>
              <p class="mt-2 font-semibold text-[var(--color-text-secondary)]">
                {{ t('sections.resume.graduationInstitution') }}
              </p>
            </div>

            <div>
              <p class="leading-7 text-[var(--color-text-secondary)]">
                {{ t('sections.resume.graduationDescription') }}
              </p>
              <div class="mt-6 flex flex-wrap gap-3">
                <BaseButton
                  as="a"
                  :href="resumePath"
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ t('actions.downloadResume') }}
                  <FileDown class="size-4" aria-hidden="true" />
                </BaseButton>
                <BaseButton
                  v-if="linkedin?.href"
                  as="a"
                  :href="linkedin.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  {{ t('actions.viewLinkedin') }}
                  <Linkedin class="size-4" aria-hidden="true" />
                </BaseButton>
              </div>
            </div>
          </div>
        </BaseCard>

        <div>
          <div
            class="flex items-end justify-between gap-4 border-t border-[var(--color-border)] pt-8"
          >
            <div>
              <p
                class="font-mono-custom text-xs font-semibold uppercase text-[var(--color-primary)]"
              >
                {{ t('sections.certifications.eyebrow') }}
              </p>
              <h3 class="font-heading mt-3 text-2xl font-bold text-[var(--color-text)]">
                {{ t('sections.resume.complementaryTitle') }}
              </h3>
            </div>
          </div>

          <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <CertificationCard
              v-for="certification in certifications"
              :key="certification.image"
              :certification="certification"
              @open="openPreview"
            />
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="selectedCertification"
      class="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      @click.self="closePreview"
      @keyup.esc="closePreview"
    >
      <div
        class="w-full max-w-4xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-2xl"
      >
        <div class="mb-4 flex items-center justify-between gap-4">
          <div>
            <p class="text-sm font-semibold text-[var(--color-primary)]">
              {{ selectedCertification.provider }}
            </p>
            <h3 class="font-heading text-xl font-bold text-[var(--color-text)]">
              {{ text(selectedCertification.title) }}
            </h3>
          </div>
          <button
            class="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)] transition hover:bg-[var(--color-surface-soft)]"
            type="button"
            @click="closePreview"
          >
            {{ t('sections.certifications.closePreview') }}
          </button>
        </div>
        <img
          class="max-h-[72vh] w-full rounded-xl border border-[var(--color-border)] object-contain"
          :src="selectedCertification.image"
          :alt="text(selectedCertification.title)"
        />
      </div>
    </div>
  </section>
</template>
