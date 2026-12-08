import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 页面滚动状态：当前滚动位置、整体进度、是否已离开首屏顶部。
 * 用 rAF 合并读写，避免滚动事件里反复触发布局。
 */
export function useScrollState(threshold = 24) {
  const y = ref(0)
  const progress = ref(0)
  const scrolled = ref(false)
  let ticking = false

  const update = () => {
    const scrollY = window.scrollY
    const max = document.documentElement.scrollHeight - window.innerHeight
    y.value = scrollY
    progress.value = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
    scrolled.value = scrollY > threshold
    ticking = false
  }

  const onScroll = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return { y, progress, scrolled }
}
