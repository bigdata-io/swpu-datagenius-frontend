<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

/**
 * 首屏动态视觉：三层同心轨道 + 节点连线。
 *
 * 设计意图：三条轨道分别代表三个技术方向，层数相同、转速不同，没有任何一层是中心。
 * 鼠标靠近时节点被轻微推开并提亮，形成细腻的视觉响应。
 *
 * 性能与降级：
 * - DPR 上限 2，节点数量固定，离屏或标签页隐藏时暂停。
 * - 关闭动效时只绘制一帧静态画面。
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
  { radius: 0.3, count: 7, speed: 0.00022, color: 'blue' },
  { radius: 0.58, count: 12, speed: -0.00016, color: 'teal' },
  { radius: 0.86, count: 18, speed: 0.00011, color: 'purple' },
]

const TAU = Math.PI * 2
const POINTER_RADIUS = 170

let width = 0
let height = 0
let nodes: Node[] = []
let dust: Dust[] = []
let ringColors: string[] = []
let rafId = 0
let visible = true
let observer: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined

const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false }

function readColors(): void {
  const styles = getComputedStyle(document.documentElement)
  ringColors = RINGS.map((ring) => styles.getPropertyValue(`--color-brand-${ring.color}`).trim() || '#4263eb')
}

function buildNodes(): void {
  nodes = []
  RINGS.forEach((ring, ringIndex) => {
    for (let index = 0; index < ring.count; index += 1) {
      nodes.push({
        ring: ringIndex,
        angle: (index / ring.count) * TAU,
        phase: Math.random() * TAU,
        size: 1.6 + ringIndex * 0.5,
        x: 0,
        y: 0,
        influence: 0,
      })
    }
  })

  dust = Array.from({ length: 34 }, () => ({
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
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = element.clientWidth
  height = element.clientHeight
  element.width = Math.round(width * dpr)
  element.height = Math.round(height * dpr)
  const context = element.getContext('2d')
  context?.setTransform(dpr, 0, 0, dpr, 0, 0)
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

function draw(time: number): void {
  const element = canvas.value
  const context = element?.getContext('2d')
  if (!element || !context) return

  context.clearRect(0, 0, width, height)

  pointer.x += (pointer.tx - pointer.x) * 0.08
  pointer.y += (pointer.ty - pointer.y) * 0.08

  const cx = width / 2
  const cy = height / 2
  const radius = (Math.min(width, height) / 2) * 0.94
  const tiltX = pointer.active ? (pointer.x - cx) * 0.035 : 0
  const tiltY = pointer.active ? (pointer.y - cy) * 0.035 : 0

  // 节点位置
  for (const node of nodes) {
    const ring = RINGS[node.ring]!
    const angle = node.angle + time * ring.speed
    const ringRadius = radius * ring.radius + Math.sin(time * 0.0009 + node.phase) * 3
    const depth = 1 + node.ring * 0.45

    let x = cx + tiltX * depth + Math.cos(angle) * ringRadius
    let y = cy + tiltY * depth + Math.sin(angle) * ringRadius

    let influence = 0
    if (pointer.active) {
      const dx = x - pointer.x
      const dy = y - pointer.y
      const distance = Math.hypot(dx, dy) || 1
      influence = Math.max(0, 1 - distance / POINTER_RADIUS)
      x += (dx / distance) * influence * 14
      y += (dy / distance) * influence * 14
    }

    node.x = x
    node.y = y
    node.influence = influence
  }

  // 三条轨道：外圈细线 + 轨道折线
  RINGS.forEach((ring, ringIndex) => {
    context.beginPath()
    context.arc(cx, cy, radius * ring.radius, 0, TAU)
    context.globalAlpha = 0.08
    context.strokeStyle = '#ffffff'
    context.lineWidth = 1
    context.stroke()

    const ringNodes = nodes.filter((node) => node.ring === ringIndex)
    context.beginPath()
    ringNodes.forEach((node, index) => {
      if (index === 0) context.moveTo(node.x, node.y)
      else context.lineTo(node.x, node.y)
    })
    context.closePath()
    context.globalAlpha = 0.22
    context.strokeStyle = ringColors[ringIndex]!
    context.lineWidth = 1
    context.stroke()
  })

  // 相邻轨道之间的连线：距离越近越亮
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

  // 节点
  for (const node of nodes) {
    context.beginPath()
    context.arc(node.x, node.y, node.size + node.influence * 1.6, 0, TAU)
    context.globalAlpha = 0.55 + node.influence * 0.45
    context.fillStyle = ringColors[node.ring]!
    context.fill()
  }

  // 缓慢上浮的微尘
  for (const particle of dust) {
    const y = ((particle.y - time * particle.speed) % 1 + 1) % 1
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
  readColors()
  buildNodes()
  resize()
  draw(0)

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('pointerleave', onPointerLeave)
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
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerleave', onPointerLeave)
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <canvas ref="canvas" class="h-full w-full" aria-hidden="true" />
</template>
