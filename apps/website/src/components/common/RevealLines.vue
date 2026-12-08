<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { motion } from '@swpu/shared'
import { gsap, registerTrigger, unregisterTrigger, type ScrollTrigger } from '@/lib/motion'
import { usePreferencesStore } from '@/stores/preferences'

/**
 * 标题逐行上升进入。
 * 每一行都被外层遮罩裁切，文字从下方滑入，形成「分层进入」的节奏。
 */
const props = withDefaults(
  defineProps<{
    lines: string[]
    as?: string
    class?: string
    delay?: number
    /** 首屏标题：挂载即播放，不等待滚动 */
    immediate?: boolean
  }>(),
  {
    as: 'h2',
    delay: 0,
    immediate: false,
  },
)

const root = ref<HTMLElement | null>(null)
const preferences = usePreferencesStore()
let trigger: ScrollTrigger | undefined
let tween: gsap.core.Tween | undefined

function animate(): void {
  if (!root.value || !preferences.motionEnabled) return
  const lines = root.value.querySelectorAll<HTMLElement>('[data-line]')
  if (!lines.length) return

  tween = gsap.from(lines, {
    yPercent: 108,
    duration: motion.duration.reveal,
    ease: motion.ease.expo,
    delay: props.delay,
    stagger: motion.stagger.base,
    ...(props.immediate
      ? {}
      : {
          scrollTrigger: {
            trigger: root.value,
            start: motion.reveal.start,
            once: motion.reveal.once,
          },
        }),
  })

  trigger = tween.scrollTrigger
  registerTrigger(trigger)
}

onMounted(() => {
  nextTick(animate)
})

onBeforeUnmount(() => {
  unregisterTrigger(trigger)
  trigger?.kill()
  tween?.kill()
})
</script>

<template>
  <component :is="as" ref="root" :class="props.class">
    <span
      v-for="(line, index) in lines"
      :key="index"
      class="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
    >
      <span data-line class="block will-change-transform">{{ line }}</span>
    </span>
  </component>
</template>
