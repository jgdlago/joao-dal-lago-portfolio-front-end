<script setup lang="ts">
import { FileDown, Github, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-vue-next'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import type { ContactChannel } from '@/types/portfolio'

const props = defineProps<{
  channel: ContactChannel
}>()

const { t } = useI18n()

const icon = computed(() => {
  const icons = {
    email: Mail,
    whatsapp: MessageCircle,
    instagram: Instagram,
    linkedin: Linkedin,
    github: Github,
    resume: FileDown,
  }

  return icons[props.channel.kind]
})
</script>

<template>
  <component
    :is="channel.href && !channel.isPlaceholder ? 'a' : 'div'"
    class="group flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition hover:border-[var(--color-border-strong)]"
    :class="channel.isPlaceholder ? 'opacity-75' : ''"
    :href="channel.href && !channel.isPlaceholder ? channel.href : undefined"
    :target="channel.isExternal ? '_blank' : undefined"
    :rel="channel.isExternal ? 'noopener noreferrer' : undefined"
  >
    <span
      class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]"
    >
      <component :is="icon" class="size-5" aria-hidden="true" />
    </span>
    <span class="min-w-0">
      <span class="block font-semibold text-[var(--color-text)]">{{ t(channel.labelKey) }}</span>
      <span class="mt-1 block truncate text-sm text-[var(--color-text-muted)]">
        {{ channel.isPlaceholder ? t('contact.placeholder') : channel.value }}
      </span>
    </span>
  </component>
</template>
