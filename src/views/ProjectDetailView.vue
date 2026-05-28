<script setup lang="ts">
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, ImageIcon, X } from 'lucide-vue-next'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseCard from '@/components/atoms/BaseCard.vue'
import TechBadge from '@/components/atoms/TechBadge.vue'
import MainLayout from '@/components/templates/MainLayout.vue'
import { useLocale } from '@/composables/useLocale'
import { projects } from '@/data/projects'
import type { ProjectImage } from '@/types/portfolio'

const route = useRoute()
const { t } = useI18n()
const { text } = useLocale()

const project = computed(() => projects.find((item) => item.slug === route.params.slug))
const selectedImageIndex = ref<number | null>(null)
const viewableImages = computed(() => project.value?.images.filter((image) => image.src) ?? [])
const selectedImage = computed(() => {
  if (selectedImageIndex.value === null) {
    return undefined
  }

  return viewableImages.value[selectedImageIndex.value]
})

function openImage(image: ProjectImage) {
  const index = viewableImages.value.findIndex((item) => item.src === image.src)

  if (index >= 0) {
    selectedImageIndex.value = index
  }
}

function closeImage() {
  selectedImageIndex.value = null
}

function showPreviousImage() {
  if (selectedImageIndex.value === null || viewableImages.value.length === 0) {
    return
  }

  selectedImageIndex.value =
    (selectedImageIndex.value - 1 + viewableImages.value.length) % viewableImages.value.length
}

function showNextImage() {
  if (selectedImageIndex.value === null || viewableImages.value.length === 0) {
    return
  }

  selectedImageIndex.value = (selectedImageIndex.value + 1) % viewableImages.value.length
}

function handleKeydown(event: KeyboardEvent) {
  if (!selectedImage.value) {
    return
  }

  if (event.key === 'Escape') {
    closeImage()
  }

  if (event.key === 'ArrowLeft') {
    showPreviousImage()
  }

  if (event.key === 'ArrowRight') {
    showNextImage()
  }
}

watch(selectedImage, (image) => {
  document.documentElement.classList.toggle('project-image-open', Boolean(image))
})

window.addEventListener('keydown', handleKeydown)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.documentElement.classList.remove('project-image-open')
})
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
            <button
              v-if="image.src"
              class="group flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[var(--color-surface-soft)]"
              type="button"
              :aria-label="`${t('project.openImage')}: ${text(image.caption)}`"
              @click="openImage(image)"
            >
              <img
                class="size-full object-cover transition duration-300 group-hover:scale-[1.02]"
                :src="image.src"
                :alt="text(image.alt)"
                loading="lazy"
              />
            </button>
            <div
              v-else
              class="flex aspect-[16/10] items-center justify-center bg-[var(--color-surface-soft)]"
            >
              <div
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

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="selectedImage"
          class="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          :aria-label="text(selectedImage.alt)"
        >
          <button
            class="absolute inset-0"
            type="button"
            :aria-label="t('project.closeImage')"
            @click="closeImage"
          />

          <div class="relative z-10 flex max-h-full w-full max-w-6xl flex-col gap-4">
            <div class="flex items-center justify-between gap-4 text-white">
              <p class="text-sm font-semibold">
                {{ text(selectedImage.caption) }}
              </p>
              <button
                class="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                type="button"
                :aria-label="t('project.closeImage')"
                @click="closeImage"
              >
                <X class="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              class="relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
            >
              <img
                class="max-h-[78vh] w-full object-contain"
                :src="selectedImage.src"
                :alt="text(selectedImage.alt)"
              />

              <button
                v-if="viewableImages.length > 1"
                class="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition hover:bg-black/70"
                type="button"
                :aria-label="t('project.previousImage')"
                @click="showPreviousImage"
              >
                <ChevronLeft class="size-5" aria-hidden="true" />
              </button>
              <button
                v-if="viewableImages.length > 1"
                class="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition hover:bg-black/70"
                type="button"
                :aria-label="t('project.nextImage')"
                @click="showNextImage"
              >
                <ChevronRight class="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <section v-if="!project" class="container-shell py-32">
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
