import type { App, Directive } from 'vue'
import { motion } from '@swpu/shared'
import { gsap, registerTrigger, unregisterTrigger } from '@/lib/motion'
import { usePreferencesStore } from '@/stores/preferences'

type Cleanup = () => void

export interface RevealOptions {
  /** 位移方向与距离，默认向上 28px */
  y?: number
  x?: number
  scale?: number
  delay?: number
  duration?: number
  /** 多个目标之间的错峰间隔 */
  stagger?: number
  start?: string
  /** 动画目标改为带 data-reveal-item 的子元素 */
  children?: boolean
}

export interface MaskOptions {
  start?: string
  delay?: number
}

export interface ParallaxOptions {
  /** 向上位移的最大百分比 */
  yPercent?: number
  /** 视差参考元素，默认使用父元素 */
  trigger?: HTMLElement | null
}

const noop: Cleanup = () => {}

function reveal(el: HTMLElement, options: RevealOptions = {}): Cleanup {
  const preferences = usePreferencesStore()
  if (!preferences.motionEnabled) return noop

  const targets = options.children
    ? Array.from(el.querySelectorAll<HTMLElement>('[data-reveal-item]'))
    : [el]
  if (!targets.length) return noop

  targets.forEach((target) => target.setAttribute('data-reveal', ''))

  const tween = gsap.from(targets, {
    opacity: 0,
    y: options.y ?? motion.reveal.y,
    x: options.x ?? 0,
    scale: options.scale ?? 1,
    duration: options.duration ?? motion.duration.reveal,
    delay: options.delay ?? 0,
    stagger: options.stagger ?? 0,
    ease: motion.ease.out,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: el,
      start: options.start ?? motion.reveal.start,
      once: motion.reveal.once,
    },
  })

  const trigger = tween.scrollTrigger
  registerTrigger(trigger)

  return () => {
    unregisterTrigger(trigger)
    trigger?.kill()
    tween.kill()
    gsap.set(targets, { clearProps: 'all' })
    targets.forEach((target) => target.removeAttribute('data-reveal'))
  }
}

function mask(el: HTMLElement, options: MaskOptions = {}): Cleanup {
  const preferences = usePreferencesStore()
  if (!preferences.motionEnabled) return noop

  el.setAttribute('data-mask', '')
  const media = el.querySelector<HTMLElement>('img, [data-mask-media]')

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: el,
      start: options.start ?? motion.reveal.start,
      once: motion.reveal.once,
    },
    delay: options.delay ?? 0,
  })

  timeline.fromTo(
    el,
    { clipPath: motion.mask.from },
    { clipPath: motion.mask.to, duration: motion.duration.slow, ease: motion.ease.expo },
  )

  if (media) {
    timeline.fromTo(
      media,
      { scale: motion.mask.scaleFrom },
      { scale: 1, duration: 1.2, ease: motion.ease.out },
      0,
    )
  }

  const trigger = timeline.scrollTrigger
  registerTrigger(trigger)

  return () => {
    unregisterTrigger(trigger)
    trigger?.kill()
    timeline.kill()
    gsap.set([el, media].filter(Boolean), { clearProps: 'all' })
    el.removeAttribute('data-mask')
  }
}

function parallax(el: HTMLElement, options: ParallaxOptions = {}): Cleanup {
  const preferences = usePreferencesStore()
  if (!preferences.motionEnabled) return noop

  const tween = gsap.to(el, {
    yPercent: -(options.yPercent ?? motion.parallax.maxYPercent),
    ease: 'none',
    scrollTrigger: {
      trigger: options.trigger ?? el.parentElement ?? el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })

  const trigger = tween.scrollTrigger
  registerTrigger(trigger)

  return () => {
    unregisterTrigger(trigger)
    trigger?.kill()
    tween.kill()
    gsap.set(el, { clearProps: 'all' })
  }
}

const cleanups = new WeakMap<HTMLElement, Cleanup>()

function bind(el: HTMLElement, create: (el: HTMLElement) => Cleanup): void {
  cleanups.get(el)?.()
  cleanups.set(el, create(el))
}

export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
  mounted: (el, binding) => bind(el, (target) => reveal(target, binding.value)),
  updated: (el, binding) => {
    if (binding.value === binding.oldValue) return
    bind(el, (target) => reveal(target, binding.value))
  },
  unmounted: (el) => {
    cleanups.get(el)?.()
    cleanups.delete(el)
  },
}

export const vMask: Directive<HTMLElement, MaskOptions | undefined> = {
  mounted: (el, binding) => bind(el, (target) => mask(target, binding.value)),
  unmounted: (el) => {
    cleanups.get(el)?.()
    cleanups.delete(el)
  },
}

export const vParallax: Directive<HTMLElement, ParallaxOptions | undefined> = {
  mounted: (el, binding) => bind(el, (target) => parallax(target, binding.value)),
  unmounted: (el) => {
    cleanups.get(el)?.()
    cleanups.delete(el)
  },
}

export const motionPlugin = {
  install(app: App): void {
    app.directive('reveal', vReveal)
    app.directive('mask', vMask)
    app.directive('parallax', vParallax)
  },
}
