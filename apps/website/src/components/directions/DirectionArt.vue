<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { Component } from 'vue'
import type { DirectionSlug } from '@swpu/types'
import { ACCENT_CLASS, ACCENT_CSS_VAR, DIRECTION_ACCENT, motion } from '@swpu/shared'
import { gsap } from '@/lib/motion'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import { usePreferencesStore } from '@/stores/preferences'
import DirectionArtAi from './DirectionArtAi.vue'
import DirectionArtInternet from './DirectionArtInternet.vue'
import DirectionArtGame from './DirectionArtGame.vue'

const props = withDefaults(defineProps<{ slug: DirectionSlug; active?: boolean }>(), {
  active: false,
})

const { text } = useLocalized()
const preferences = usePreferencesStore()
const root = ref<HTMLElement | null>(null)

const arts: Record<DirectionSlug, Component> = {
  ai: DirectionArtAi,
  internet: DirectionArtInternet,
  game: DirectionArtGame,
}

const art = computed(() => arts[props.slug])
const direction = computed(() => directions.find((item) => item.slug === props.slug))
const accent = computed(() => ACCENT_CLASS[DIRECTION_ACCENT[props.slug]])
const accentColor = computed(() => ACCENT_CSS_VAR[DIRECTION_ACCENT[props.slug]])

let tween: gsap.core.Tween | undefined

/** 方向被激活时，按自身图形的层级依次进入，而不是统一淡入 */
function replay(): void {
  tween?.kill()
  if (!props.active || !preferences.motionEnabled || !root.value) return

  const steps = root.value.querySelectorAll('[data-art-step]')
  if (!steps.length) return

  tween = gsap.fromTo(
    steps,
    { y: 14, scale: 0.94 },
    {
      y: 0,
      scale: 1,
      duration: motion.duration.base,
      stagger: motion.stagger.tight,
      ease: motion.ease.out,
      clearProps: 'transform',
    },
  )
}

function onPointerMove(event: PointerEvent): void {
  const element = root.value
  if (!element || !props.active) return
  const rect = element.getBoundingClientRect()
  element.style.setProperty('--px', `${((event.clientX - rect.left) / rect.width) * 100}%`)
  element.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height) * 100}%`)
}

watch(
  () => props.active,
  () => nextTick(replay),
)
onBeforeUnmount(() => tween?.kill())
</script>

<template>
  <div
    v-if="direction"
    ref="root"
    :data-direction="slug"
    class="group relative h-full w-full overflow-hidden rounded-panel border border-navy-800 bg-navy-900 shadow-panel"
    :class="{ 'is-active': active }"
    :style="{ '--art-accent': accentColor, '--px': '50%', '--py': '50%' }"
    @pointermove="onPointerMove"
  >
    <component :is="art" :active="active" class="h-full w-full" />

    <div class="art-focus pointer-events-none absolute inset-0" aria-hidden="true" />

    <!-- 底部标签：渐变遮罩保证文字压在图形上时仍可读 -->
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

<style scoped>
.art-focus {
  background: radial-gradient(
    circle at var(--px) var(--py),
    color-mix(in oklab, var(--art-accent) 20%, transparent),
    transparent 48%
  );
  opacity: 0;
  transition: opacity 0.5s var(--ease-brand);
}

.is-active .art-focus {
  opacity: 1;
}

[data-direction='internet'] .art-focus {
  background: linear-gradient(
    to bottom,
    transparent 18%,
    color-mix(in oklab, var(--art-accent) 16%, transparent) 50%,
    transparent 82%
  );
}

[data-direction='game'] .art-focus {
  background: repeating-linear-gradient(
    90deg,
    transparent 0 18px,
    color-mix(in oklab, var(--art-accent) 12%, transparent) 18px 19px
  );
  mask-image: linear-gradient(to bottom, transparent, black 35%, transparent 85%);
}

html[data-motion='off'] .art-focus {
  display: none;
}
</style>
