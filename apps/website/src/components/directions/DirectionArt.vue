<script setup lang="ts">
import { computed, type Component } from 'vue'
import type { DirectionSlug } from '@swpu/types'
import { ACCENT_CLASS, DIRECTION_ACCENT } from '@swpu/shared'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import DirectionArtAi from './DirectionArtAi.vue'
import DirectionArtInternet from './DirectionArtInternet.vue'
import DirectionArtGame from './DirectionArtGame.vue'

const props = defineProps<{ slug: DirectionSlug }>()

const { text } = useLocalized()

const arts: Record<DirectionSlug, Component> = {
  ai: DirectionArtAi,
  internet: DirectionArtInternet,
  game: DirectionArtGame,
}

const art = computed(() => arts[props.slug])
const direction = computed(() => directions.find((item) => item.slug === props.slug))
const accent = computed(() => ACCENT_CLASS[DIRECTION_ACCENT[props.slug]])
</script>

<template>
  <div
    v-if="direction"
    class="group relative h-full w-full overflow-hidden rounded-panel border border-navy-800 bg-navy-900"
  >
    <component :is="art" class="h-full w-full transition-transform duration-700 ease-brand group-hover:scale-[1.03]" />

    <!-- 底部标签：加一层从背景色过渡的遮罩，保证文字压在图形上时仍可读 -->
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-navy-900 via-navy-900/75 to-transparent p-5 pt-14 sm:p-6 sm:pt-16"
    >
      <div>
        <span class="chapter-label text-white/60">{{ direction.index }}</span>
        <p class="mt-1 text-lg font-semibold text-white sm:text-xl">{{ text(direction.name) }}</p>
        <p class="mt-1 text-xs text-mist sm:text-sm">{{ text(direction.tagline) }}</p>
      </div>
      <span class="size-2.5 shrink-0 rounded-pill" :class="accent.dot" aria-hidden="true" />
    </div>
  </div>
</template>
