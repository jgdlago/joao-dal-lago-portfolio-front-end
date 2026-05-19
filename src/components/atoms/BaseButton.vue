<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    as?: 'button' | 'a' | 'router-link'
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    href?: string
    to?: RouteLocationRaw
    target?: string
    rel?: string
    disabled?: boolean
    ariaLabel?: string
  }>(),
  {
    as: 'button',
    variant: 'primary',
    size: 'md',
    href: undefined,
    to: undefined,
    target: undefined,
    rel: undefined,
    ariaLabel: undefined,
  },
)

const component = computed(() => {
  if (props.as === 'router-link') {
    return RouterLink
  }

  return props.as === 'a' ? 'a' : 'button'
})

const classes = computed(() => [
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border font-semibold transition duration-200',
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
  {
    'px-4 py-2 text-sm': props.size === 'sm',
    'px-5 py-2.5 text-sm': props.size === 'md',
    'px-6 py-3 text-base': props.size === 'lg',
    'button-primary': props.variant === 'primary',
    'border-[var(--color-border-strong)] bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface-soft)]':
      props.variant === 'secondary',
    'border-transparent bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]':
      props.variant === 'ghost',
    'pointer-events-none cursor-not-allowed opacity-55': props.disabled,
  },
])
</script>

<template>
  <component
    :is="component"
    :class="classes"
    :href="as === 'a' ? href : undefined"
    :to="as === 'router-link' ? to : undefined"
    :target="target"
    :rel="rel"
    :disabled="as !== 'a' ? disabled : undefined"
    :aria-disabled="disabled || undefined"
    :aria-label="ariaLabel"
  >
    <slot />
  </component>
</template>
