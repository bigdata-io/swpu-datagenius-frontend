import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/**
 * 由滚动触发指令（v-reveal / v-mask / v-parallax）注册的触发器。
 * 关闭动效时统一销毁并还原元素样式，页面因此保持完整可用。
 */
export const motionTriggers = new Set<ScrollTrigger>()

export function registerTrigger(trigger: ScrollTrigger | undefined): void {
  if (trigger) motionTriggers.add(trigger)
}

export function unregisterTrigger(trigger: ScrollTrigger | undefined): void {
  if (trigger) motionTriggers.delete(trigger)
}

/** 把动效开关同步到 DOM，并处理关闭时的还原 */
export function applyMotionState(enabled: boolean): void {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.motion = enabled ? 'on' : 'off'

  if (!enabled) {
    motionTriggers.forEach((trigger) => trigger.kill())
    motionTriggers.clear()
    gsap.utils.toArray<HTMLElement>('[data-reveal], [data-mask]').forEach((element) => {
      gsap.set(element, { clearProps: 'all' })
      element.removeAttribute('data-reveal')
      element.removeAttribute('data-mask')
    })
    return
  }

  ScrollTrigger.refresh()
}
