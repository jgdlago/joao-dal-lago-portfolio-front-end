<script setup lang="ts">
import { ArrowLeft, ExternalLink, ImageIcon } from 'lucide-vue-next'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseCard from '@/components/atoms/BaseCard.vue'
import TechBadge from '@/components/atoms/TechBadge.vue'
import MainLayout from '@/components/templates/MainLayout.vue'
import { useLocale } from '@/composables/useLocale'
import { projects } from '@/data/projects'

const route = useRoute()
const { t } = useI18n()
const { text } = useLocale()

const project = computed(() => projects.find((item) => item.slug === route.params.slug))
</script>

<template>
  <MainLayout>
    <section v-if="project" class="container-shell pb-20 pt-32 md:pt-36">
      <BaseButton as="router-link" :to="{ name: 'home', hash: '#projects' }" variant="ghost">
        <ArrowLeft class="size-4" aria-hidden="true" />
        {{ t('actions.backToHome') }}
      </BaseButton>

      <div class="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <p
            class="font-mono-custom text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]"
          >
            {{ text(project.type) }}
          </p>
          <h1
            class="font-heading mt-5 max-w-4xl text-5xl font-extrabold leading-[1.05] text-[var(--color-text)] md:text-6xl"
          >
            {{ project.title }}
          </h1>
          <p class="mt-6 max-w-3xl text-lg leading-8 text-[var(--color-text-secondary)]">
            {{ text(project.description) }}
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <BaseButton
              v-if="project.repositoryUrl"
              as="a"
              :href="project.repositoryUrl"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              {{ t('actions.repository') }}
              <ExternalLink class="size-4" aria-hidden="true" />
            </BaseButton>
          </div>
        </div>

        <BaseCard>
          <h2 class="font-heading text-2xl font-bold text-[var(--color-text)]">
            {{ t('project.details') }}
          </h2>
          <ul class="mt-6 space-y-4 text-sm leading-6 text-[var(--color-text-secondary)]">
            <li v-for="highlight in project.highlights" :key="text(highlight)" class="flex gap-3">
              <span
                class="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent-dark)]"
                aria-hidden="true"
              />
              <span>{{ text(highlight) }}</span>
            </li>
          </ul>

          <h2 class="font-heading mt-10 text-2xl font-bold text-[var(--color-text)]">
            {{ t('project.stack') }}
          </h2>
          <div class="mt-5 flex flex-wrap gap-2">
            <TechBadge v-for="item in project.stack" :key="item" :label="item" />
          </div>
        </BaseCard>
      </div>

      <div class="mt-16">
        <h2 class="font-heading text-3xl font-bold text-[var(--color-text)]">
          {{ t('project.images') }}
        </h2>
        <div class="mt-6 grid gap-5 lg:grid-cols-3">
          <figure
            v-for="image in project.images"
            :key="text(image.caption)"
            class="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <div
              class="flex aspect-[16/10] items-center justify-center bg-[var(--color-surface-soft)]"
            >
              <img
                v-if="image.src"
                class="size-full object-cover"
                :src="image.src"
                :alt="text(image.alt)"
                loading="lazy"
              />
              <div
                v-else
                class="flex flex-col items-center gap-3 text-sm font-semibold text-[var(--color-text-muted)]"
                role="img"
                :aria-label="text(image.alt)"
              >
                <ImageIcon class="size-8" aria-hidden="true" />
                <span>{{ t('project.imagePlaceholder') }}</span>
              </div>
            </div>
            <figcaption class="p-4 text-sm leading-6 text-[var(--color-text-secondary)]">
              {{ text(image.caption) }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section v-else class="container-shell py-32">
      <BaseCard>
        <h1 class="font-heading text-3xl font-bold text-[var(--color-text)]">
          {{ t('project.notFound') }}
        </h1>
        <BaseButton class="mt-8" as="router-link" :to="{ name: 'home' }" variant="secondary">
          <ArrowLeft class="size-4" aria-hidden="true" />
          {{ t('actions.backToHome') }}
        </BaseButton>
      </BaseCard>
    </section>
  </MainLayout>
</template>
