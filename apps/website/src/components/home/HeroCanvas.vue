<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

/**
 * 首屏动态视觉：三条轨道对应三个技术方向，层数相同、转速不同。
 *
 * 桌面端强调指针靠近时的节点推斥与轨道高亮；移动端降低节点数、关闭跨轨连线，
 * 并限制 DPR。关闭动效时只绘制一帧静态画面。
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const preferences = usePreferencesStore()

interface Ring {
  radius: number
  count: number
  speed: number
  color: string
}

interface Node {
  ring: number
  angle: number
  phase: number
  size: number
  x: number
  y: number
  influence: number
}

interface Dust {
  x: number
  y: number
  speed: number
  size: number
  alpha: number
}

const RINGS: Ring[] = [
  { radius: 0.32, count: 7, speed: 0.00022, color: 'blue' },
  { radius: 0.6, count: 12, speed: -0.00016, color: 'teal' },
  { radius: 0.88, count: 18, speed: 0.00011, color: 'purple' },
]

const TAU = Math.PI * 2
const POINTER_RADIUS = 180

let width = 0
let height = 0
let lowPower = false
let nodes: Node[] = []
let dust: Dust[] = []
let ringColors: string[] = []
let signalColor = '#36a5d0'
let rafId = 0
let visible = true
let observer: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined
let mediaQuery: MediaQueryList | undefined

const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false }

function readColors(): void {
  const styles = getComputedStyle(document.documentElement)
  ringColors = RINGS.map(
    (ring) => styles.getPropertyValue(`--color-brand-${ring.color}`).trim() || '#4263eb',
  )
  signalColor = styles.getPropertyValue('--color-brand-signal').trim() || '#36a5d0'
}

function rgba(hex: string, alpha: number): string {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? value.replace(/(.)/g, '$1$1') : value
  const number = Number.parseInt(full, 16)
  const r = (number >> 16) & 255
  const g = (number >> 8) & 255
  const b = number & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function buildNodes(): void {
  nodes = []
  RINGS.forEach((ring, ringIndex) => {
    const count = lowPower ? Math.ceil(ring.count * 0.6) : ring.count
    for (let index = 0; index < count; index += 1) {
      nodes.push({
        ring: ringIndex,
        angle: (index / count) * TAU,
        phase: Math.random() * TAU,
        size: 1.8 + ringIndex * 0.6,
        x: 0,
        y: 0,
        influence: 0,
      })
    }
  })

  dust = Array.from({ length: lowPower ? 14 : 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.00004 + Math.random() * 0.00008,
    size: 0.6 + Math.random() * 1.1,
    alpha: 0.12 + Math.random() * 0.25,
  }))
}

function resize(): void {
  const element = canvas.value
  if (!element) return
  const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2)
  width = element.clientWidth
  height = element.clientHeight
  element.width = Math.round(width * dpr)
  element.height = Math.round(height * dpr)
  element.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function onPointerMove(event: PointerEvent): void {
  const element = canvas.value
  if (!element) return
  const rect = element.getBoundingClientRect()
  pointer.tx = event.clientX - rect.left
  pointer.ty = event.clientY - rect.top
  pointer.active =
    pointer.tx >= -POINTER_RADIUS &&
    pointer.tx <= rect.width + POINTER_RADIUS &&
    pointer.ty >= -POINTER_RADIUS &&
    pointer.ty <= rect.height + POINTER_RADIUS
}

function onPointerLeave(): void {
  pointer.active = false
}

function onBreakpointChange(event: MediaQueryListEvent): void {
  lowPower = event.matches
  buildNodes()
  resize()
  if (!preferences.motionEnabled) draw(0)
}

function draw(time: number): void {
  const element = canvas.value
  const context = element?.getContext('2d')
  if (!element || !context) return

  context.clearRect(0, 0, width, height)

  pointer.x += (pointer.tx - pointer.x) * 0.08
  pointer.y += (pointer.ty - pointer.y) * 0.08

  const cx = width / 2
  const cy = height / 2
  const radius = (Math.min(width, height) / 2) * 0.9
  const speedScale = lowPower ? 0.55 : 1
  const tiltX = pointer.active ? (pointer.x - cx) * 0.045 : 0
  const tiltY = pointer.active ? (pointer.y - cy) * 0.045 : 0

  // 中心柔光：让深色首屏有光源，而不是只靠线框
  const glow = context.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.15)
  glow.addColorStop(0, rgba(signalColor, 0.14))
  glow.addColorStop(0.45, rgba(signalColor, 0.045))
  glow.addColorStop(1, rgba(signalColor, 0))
  context.fillStyle = glow
  context.fillRect(0, 0, width, height)

  for (const node of nodes) {
    const ring = RINGS[node.ring]!
    const angle = node.angle + time * ring.speed * speedScale
    const ringRadius = radius * ring.radius + Math.sin(time * 0.0009 * speedScale + node.phase) * 3
    const depth = 1 + node.ring * 0.45

    let x = cx + tiltX * depth + Math.cos(angle) * ringRadius
    let y = cy + tiltY * depth + Math.sin(angle) * ringRadius

    let influence = 0
    if (pointer.active) {
      const dx = x - pointer.x
      const dy = y - pointer.y
      const distance = Math.hypot(dx, dy) || 1
      influence = Math.max(0, 1 - distance / POINTER_RADIUS)
      x += (dx / distance) * influence * 16
      y += (dy / distance) * influence * 16
    }

    node.x = x
    node.y = y
    node.influence = influence
  }

  // 三条轨道：底环 + 沿环缓慢移动的高亮弧段
  RINGS.forEach((ring, ringIndex) => {
    const color = ringColors[ringIndex]!

    context.beginPath()
    context.arc(cx, cy, radius * ring.radius, 0, TAU)
    context.globalAlpha = 0.1
    context.strokeStyle = '#ffffff'
    context.lineWidth = 1
    context.stroke()

    const sweep = time * ring.speed * speedScale * 2.6
    context.beginPath()
    context.arc(cx, cy, radius * ring.radius, sweep, sweep + 1.5)
    context.globalAlpha = 0.34
    context.strokeStyle = color
    context.lineWidth = 2
    context.stroke()

    const ringNodes = nodes.filter((node) => node.ring === ringIndex)
    context.beginPath()
    ringNodes.forEach((node, index) => {
      if (index === 0) context.moveTo(node.x, node.y)
      else context.lineTo(node.x, node.y)
    })
    context.closePath()
    context.globalAlpha = 0.26
    context.strokeStyle = color
    context.lineWidth = 1
    context.stroke()
  })

  // 相邻轨道之间的连线：桌面端才绘制，避免小屏过载
  if (!lowPower) {
    for (let ringIndex = 0; ringIndex < RINGS.length - 1; ringIndex += 1) {
      const inner = nodes.filter((node) => node.ring === ringIndex)
      const outer = nodes.filter((node) => node.ring === ringIndex + 1)
      const threshold = radius * 0.36

      for (const a of inner) {
        for (const b of outer) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > threshold) continue
          context.beginPath()
          context.moveTo(a.x, a.y)
          context.lineTo(b.x, b.y)
          context.globalAlpha = (1 - distance / threshold) * 0.3
          context.strokeStyle = ringColors[ringIndex]!
          context.lineWidth = 1
          context.stroke()
        }
      }
    }
  }

  // 指针与核心之间的细线：只在桌面端指针靠近时出现
  if (pointer.active && !lowPower) {
    const line = context.createLinearGradient(cx, cy, pointer.x, pointer.y)
    line.addColorStop(0, rgba(signalColor, 0.28))
    line.addColorStop(1, rgba(signalColor, 0))
    context.beginPath()
    context.moveTo(cx, cy)
    context.lineTo(pointer.x, pointer.y)
    context.globalAlpha = 1
    context.strokeStyle = line
    context.lineWidth = 1
    context.stroke()
  }

  // 节点
  for (const node of nodes) {
    context.beginPath()
    context.arc(node.x, node.y, node.size + node.influence * 2, 0, TAU)
    context.globalAlpha = 0.6 + node.influence * 0.4
    context.fillStyle = ringColors[node.ring]!
    context.shadowColor = ringColors[node.ring]!
    context.shadowBlur = 4 + node.influence * 12
    context.fill()
    context.shadowBlur = 0
  }

  // 中心信号点
  const pulse = 1 + Math.sin(time * 0.0016 * speedScale) * 0.12
  context.beginPath()
  context.arc(cx + tiltX, cy + tiltY, 4 * pulse, 0, TAU)
  context.globalAlpha = 0.85
  context.fillStyle = signalColor
  context.shadowColor = signalColor
  context.shadowBlur = 14
  context.fill()
  context.shadowBlur = 0

  // 缓慢上浮的微尘
  for (const particle of dust) {
    const y = ((particle.y - time * particle.speed * speedScale) % 1 + 1) % 1
    context.beginPath()
    context.arc(particle.x * width, y * height, particle.size, 0, TAU)
    context.globalAlpha = particle.alpha
    context.fillStyle = '#ffffff'
    context.fill()
  }

  context.globalAlpha = 1
}

function loop(time: number): void {
  draw(time)
  rafId = window.requestAnimationFrame(loop)
}

function start(): void {
  if (rafId || !preferences.motionEnabled || !visible) return
  rafId = window.requestAnimationFrame(loop)
}

function stop(): void {
  if (!rafId) return
  window.cancelAnimationFrame(rafId)
  rafId = 0
}

function onVisibilityChange(): void {
  if (document.hidden) stop()
  else start()
}

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 767px)')
  lowPower = mediaQuery.matches
  mediaQuery.addEventListener('change', onBreakpointChange)

  readColors()
  buildNodes()
  resize()
  draw(0)

  if (!lowPower) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  if (canvas.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true
        if (visible) start()
        else stop()
      },
      { threshold: 0.05 },
    )
    observer.observe(canvas.value)
  }

  resizeObserver = new ResizeObserver(() => {
    resize()
    if (!preferences.motionEnabled) draw(0)
  })
  if (canvas.value?.parentElement) resizeObserver.observe(canvas.value.parentElement)

  start()
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  resizeObserver?.disconnect()
  mediaQuery?.removeEventListener('change', onBreakpointChange)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerleave', onPointerLeave)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <canvas ref="canvas" class="h-full w-full" aria-hidden="true" />
</template>
