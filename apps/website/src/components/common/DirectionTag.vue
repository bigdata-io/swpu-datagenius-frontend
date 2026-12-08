<script setup lang="ts">
import { computed } from 'vue'
import { ACCENT_CLASS, DIRECTION_ACCENT } from '@swpu/shared'
import type { DirectionSlug } from '@swpu/types'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'

/** 方向小标签：色点 + 本地化方向名 */
const props = withDefaults(defineProps<{ slug: DirectionSlug; tone?: 'light' | 'dark' }>(), {
  tone: 'light',
})

const { text } = useLocalized()
const accent = computed(() => ACCENT_CLASS[DIRECTION_ACCENT[props.slug]])
const direction = computed(() => directions.find((item) => item.slug === props.slug))
</script>

<template>
  <span
    v-if="direction"
    class="inline-flex items-center gap-2 text-xs font-medium"
    :class="tone === 'dark' ? 'text-mist' : 'text-ink-muted'"
  >
    <span class="size-2 rounded-pill" :class="accent.dot" aria-hidden="true" />
    {{ text(direction.localName) }}
  </span>
</template>
