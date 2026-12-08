<script setup lang="ts">
import { computed } from 'vue'
import { ACCENT_CSS_VAR } from '@swpu/shared'
import type { AccentKey } from '@swpu/types'

/**
 * 几何占位头像。
 * 根据 seed 生成稳定但不同的几何图形，不使用任何真实人像。
 */
const props = withDefaults(defineProps<{ seed: string; accent?: AccentKey; size?: number }>(), {
  accent: 'blue',
  size: 56,
})

const variant = computed(() => {
  const code = props.seed.charCodeAt(props.seed.length - 1) || 0
  return code % 3
})

const color = computed(() => ACCENT_CSS_VAR[props.accent])
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    class="shrink-0 rounded-card"
  >
    <rect width="64" height="64" rx="14" fill="var(--color-navy-900)" />
    <circle cx="32" cy="32" r="21" :stroke="color" stroke-opacity="0.35" stroke-width="1.5" />

    <circle v-if="variant === 0" cx="32" cy="32" r="9" :fill="color" />
    <rect v-else-if="variant === 1" x="23" y="23" width="18" height="18" rx="4" :fill="color" />
    <path v-else d="M32 21 43 40H21L32 21Z" :fill="color" />
  </svg>
</template>
