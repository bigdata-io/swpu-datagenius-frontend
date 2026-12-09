<script setup lang="ts">
/**
 * 游戏开发方向视觉：像素网格与角色方块。
 * 一个方块角色在平台上起跳，强调「玩法与手感」。
 * 激活时角色跳得更快、收集物转得更急，用节奏变化回应选择。
 */
withDefaults(defineProps<{ active?: boolean }>(), { active: false })
const cell = 28
const originX = 60
const originY = 36
const cols = 10
const rows = 8

const gridLines = [
  ...Array.from({ length: cols + 1 }, (_, index) => ({
    key: `v${index}`,
    x1: originX + index * cell,
    y1: originY,
    x2: originX + index * cell,
    y2: originY + rows * cell,
  })),
  ...Array.from({ length: rows + 1 }, (_, index) => ({
    key: `h${index}`,
    x1: originX,
    y1: originY + index * cell,
    x2: originX + cols * cell,
    y2: originY + index * cell,
  })),
]

const tiles = [
  // 地面
  ...Array.from({ length: cols }, (_, col) => ({ col, row: 7, strong: true })),
  // 平台
  ...Array.from({ length: 5 }, (_, index) => ({ col: 5 + index, row: 4, strong: false })),
  // 台阶
  { col: 2, row: 5, strong: false },
  { col: 3, row: 5, strong: false },
]

const tileRect = (col: number, row: number) => ({
  x: originX + col * cell + 3,
  y: originY + row * cell + 3,
  width: cell - 6,
  height: cell - 6,
})
</script>

<template>
  <svg
    viewBox="0 0 400 300"
    class="h-full w-full"
    :class="{ 'is-active': active }"
    aria-hidden="true"
  >
    <rect width="400" height="300" fill="var(--color-navy-900)" />

    <g data-art-step stroke="#ffffff" stroke-opacity="0.07" stroke-width="1">
      <line
        v-for="line in gridLines"
        :key="line.key"
        :x1="line.x1"
        :y1="line.y1"
        :x2="line.x2"
        :y2="line.y2"
      />
    </g>

    <g data-art-step>
      <rect
        v-for="(tile, index) in tiles"
        :key="index"
        v-bind="tileRect(tile.col, tile.row)"
        rx="4"
        fill="var(--color-brand-purple)"
        :fill-opacity="tile.strong ? 0.85 : 0.4"
      />
    </g>

    <!-- 角色方块：持续起跳 -->
    <g data-art-step class="hero motion-loop">
      <rect
        v-bind="tileRect(1, 5)"
        rx="5"
        fill="var(--color-brand-purple)"
      />
      <rect
        :x="originX + 1 * cell + 8"
        :y="originY + 5 * cell + 9"
        width="5"
        height="5"
        rx="2"
        fill="var(--color-navy-900)"
      />
      <rect
        :x="originX + 1 * cell + 15"
        :y="originY + 5 * cell + 9"
        width="5"
        height="5"
        rx="2"
        fill="var(--color-navy-900)"
      />
    </g>

    <!-- 收集物 -->
    <circle
      data-art-step
      class="coin motion-loop"
      :cx="originX + 7 * cell + cell / 2"
      :cy="originY + 2 * cell + cell / 2"
      r="6"
      fill="none"
      stroke="var(--color-brand-purple)"
      stroke-width="2"
    />

    <!-- 方向键十字：放在网格之外，避免压住地块 -->
    <g fill="var(--color-brand-purple)" fill-opacity="0.55">
      <rect x="368" y="176" width="12" height="36" rx="3" />
      <rect x="356" y="188" width="36" height="12" rx="3" />
    </g>
  </svg>
</template>

<style scoped>
.hero {
  animation: hop 1.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@keyframes hop {
  0%,
  100% {
    transform: translateY(0);
  }
  35% {
    transform: translateY(-26px);
  }
  55% {
    transform: translateY(0);
  }
}

.coin {
  animation: spin 2.6s ease-in-out infinite;
  transform-origin: center;
  transform-box: fill-box;
}

@keyframes spin {
  0%,
  100% {
    transform: scaleX(1);
    opacity: 0.9;
  }
  50% {
    transform: scaleX(0.25);
    opacity: 0.45;
  }
}

.is-active .hero {
  animation-duration: 0.95s;
}

.is-active .coin {
  animation-duration: 1.4s;
}
</style>
