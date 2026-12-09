import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { motion } from '@swpu/shared'
import { ScrollTrigger } from '@/lib/motion'
import { usePreferencesStore } from '@/stores/preferences'
import { useMediaQuery } from './useMediaQuery'

function headerOffset(): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 72
}

/**
 * 局部 sticky 滚动驱动区块。
 *
 * - 桌面端且动效开启：容器被拉长到 count 屏，sticky 内部内容随滚动切换 activeIndex。
 *   只读取滚动进度，不接管滚动，也不做 pin，用户随时可以滚过去。
 * - 移动端或动效关闭：退化为普通布局，由调用方提供点击切换。
 */
export function useScrollStage(count: number) {
  const stage = ref<HTMLElement | null>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const preferences = usePreferencesStore()

  const scrollMode = computed(() => isDesktop.value && preferences.motionEnabled)
  const activeIndex = ref(0)
  const progress = ref(0)

  const stageStyle = computed(() =>
    scrollMode.value
      ? { height: `${count * motion.scrollStage.perScreen * 100}vh` }
      : undefined,
  )

  let trigger: ScrollTrigger | undefined

  function teardown(): void {
    trigger?.kill()
    trigger = undefined
  }

  function setup(): void {
    teardown()
    activeIndex.value = 0
    progress.value = 0
    if (!scrollMode.value || !stage.value) return

    trigger = ScrollTrigger.create({
      trigger: stage.value,
      start: `top top+=${headerOffset()}`,
      end: 'bottom bottom',
      onUpdate: (self) => {
        progress.value = self.progress
        activeIndex.value = Math.min(count - 1, Math.floor(self.progress * count))
      },
    })
  }

  onMounted(setup)

  watch(scrollMode, () => {
    nextTick(() => {
      setup()
      ScrollTrigger.refresh()
    })
  })

  onBeforeUnmount(teardown)

  function setActive(index: number): void {
    activeIndex.value = Math.min(count - 1, Math.max(0, index))
  }

  /** 供模板 :ref 绑定使用 */
  function setStage(element: Element | ComponentPublicInstance | null): void {
    stage.value = element instanceof HTMLElement ? element : null
  }

  return { stage, setStage, stageStyle, activeIndex, progress, scrollMode, setActive }
}
