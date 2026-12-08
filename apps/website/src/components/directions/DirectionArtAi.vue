<script setup lang="ts">
/**
 * AI 方向视觉：权重矩阵 + 收敛曲线。
 * 用「数值分布」的抽象表达代替常见的大脑 / 神经网络图像。
 */
const cols = 12
const rows = 7
const cell = 22
const originX = 68
const originY = 34

const cells = Array.from({ length: rows * cols }, (_, index) => {
  const row = Math.floor(index / cols)
  const col = index % cols
  const intensity = 1 - Math.min(1, Math.abs(col - (row * 1.5 + 1)) / 3)
  return {
    key: `${row}-${col}`,
    x: originX + col * cell,
    y: originY + row * cell,
    opacity: 0.1 + intensity * 0.78,
    hot: intensity > 0.86,
    delay: ((row * cols + col) % 7) * 0.35,
  }
})

const curve = Array.from({ length: 12 }, (_, index) => {
  const x = 68 + index * 24
  const y = 258 - (1 - Math.exp(-index / 2.4)) * 36
  return `${x.toFixed(1)},${y.toFixed(1)}`
}).join(' ')
</script>

<template>
  <svg viewBox="0 0 400 300" class="h-full w-full" aria-hidden="true">
    <rect width="400" height="300" fill="var(--color-navy-900)" />

    <g>
      <rect
        v-for="item in cells"
        :key="item.key"
        :x="item.x + 2"
        :y="item.y + 2"
        width="16"
        height="16"
        rx="3"
        fill="var(--color-brand-blue)"
        :opacity="item.opacity"
        :class="item.hot ? 'animate-pulse-soft motion-loop' : ''"
        :style="item.hot ? { animationDelay: `${item.delay}s` } : undefined"
      />
    </g>

    <!-- 扫描光带：示意「正在读取一行」 -->
    <rect
      class="scan motion-loop"
      :x="originX"
      :y="originY"
      :width="cols * cell"
      height="18"
      rx="3"
      fill="var(--color-brand-blue)"
      opacity="0.16"
    />

    <!-- 收敛曲线 -->
    <polyline
      class="motion-loop"
      points="68,262 332,262"
      stroke="#ffffff"
      stroke-opacity="0.12"
      stroke-width="1"
      fill="none"
    />
    <polyline
      class="dash motion-loop"
      :points="curve"
      stroke="var(--color-brand-blue)"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      fill="none"
      stroke-dasharray="6 6"
    />
  </svg>
</template>

<style scoped>
.scan {
  animation: scan 5.6s linear infinite;
}

@keyframes scan {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  10% {
    opacity: 0.18;
  }
  90% {
    opacity: 0.18;
  }
  100% {
    transform: translateY(132px);
    opacity: 0;
  }
}

.dash {
  animation: dash 2.4s linear infinite;
}

@keyframes dash {
  to {
    stroke-dashoffset: -24;
  }
}
</style>
