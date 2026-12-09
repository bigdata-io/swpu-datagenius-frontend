/**
 * 动效参数统一出口。
 * GSAP 时间轴、滚动触发、Canvas 动画都从这里取值，避免散落的魔法数字。
 */
export const motion = {
  duration: {
    fast: 0.24,
    base: 0.5,
    slow: 0.8,
    reveal: 0.9,
    hero: 1.1,
  },
  ease: {
    out: 'power3.out',
    inOut: 'power2.inOut',
    expo: 'expo.out',
    soft: 'power1.out',
  },
  stagger: {
    tight: 0.05,
    base: 0.09,
    loose: 0.14,
    hero: 0.11,
  },
  /** 首屏与页面切换的位移量，避免各组件各写一套 */
  entry: {
    y: 24,
    canvasScale: 0.9,
    pageY: 14,
  },
  /** 滚动触发的默认参数 */
  reveal: {
    y: 28,
    start: 'top 86%',
    once: true,
  },
  mask: {
    /** 图片遮罩展开的初始裁切 */
    from: 'inset(100% 0% 0% 0%)',
    to: 'inset(0% 0% 0% 0%)',
    scaleFrom: 1.18,
  },
  parallax: {
    /** 背景元素视差的最大位移（百分比） */
    maxYPercent: 14,
  },
  /** 局部 sticky 滚动驱动区块：每个屏占多少视口高度 */
  scrollStage: {
    perScreen: 0.9,
  },
} as const

export type MotionTokens = typeof motion
