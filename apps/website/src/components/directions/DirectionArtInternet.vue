<script setup lang="ts">
/**
 * 互联网技术方向视觉：分层系统栈。
 * 三层等距平面代表前端 / 服务 / 数据，层间的虚线代表请求在链路中流动。
 * 激活时三层按深度轻微错位，形成「链路展开」的反馈。
 */
withDefaults(defineProps<{ active?: boolean }>(), { active: false })
const planes = [86, 150, 214]

const planePath = (y: number) => `M200 ${y - 42} L316 ${y} L200 ${y + 42} L84 ${y} Z`

const connectors = [
  { x: 200, y1: 128, y2: 108 },
  { x: 128, y1: 178, y2: 158 },
  { x: 272, y1: 178, y2: 158 },
  { x: 200, y1: 192, y2: 172 },
]

const blocks = [
  { x: 176, y: 76, w: 48, h: 16 },
  { x: 150, y: 142, w: 100, h: 16 },
  { x: 168, y: 206, w: 64, h: 16 },
]
</script>

<template>
  <svg
    viewBox="0 0 400 300"
    class="h-full w-full"
    :class="{ 'is-active': active }"
    aria-hidden="true"
  >
    <rect width="400" height="300" fill="var(--color-navy-900)" />

    <g v-for="(y, index) in planes" :key="y" data-art-step>
      <path
        class="plane"
        :style="{ '--shift': active ? `${(index - 1) * 6}px` : '0px' }"
        :d="planePath(y)"
        fill="var(--color-brand-teal)"
        :fill-opacity="index === 1 ? 0.16 : 0.08"
        stroke="var(--color-brand-teal)"
        :stroke-opacity="index === 1 ? 0.9 : 0.5"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
    </g>

    <g data-art-step>
      <line
        v-for="item in connectors"
        :key="`${item.x}-${item.y1}`"
        class="flow motion-loop"
        :x1="item.x"
        :y1="item.y1"
        :x2="item.x"
        :y2="item.y2"
        stroke="var(--color-brand-teal)"
        stroke-width="1.5"
        stroke-dasharray="4 5"
        stroke-linecap="round"
      />
    </g>

    <g data-art-step>
      <rect
        v-for="(block, index) in blocks"
        :key="index"
        :x="block.x"
        :y="block.y"
        :width="block.w"
        :height="block.h"
        rx="4"
        fill="var(--color-navy-900)"
        stroke="var(--color-brand-teal)"
        stroke-opacity="0.7"
        stroke-width="1.2"
      />
    </g>

    <!-- 边缘节点 -->
    <g fill="var(--color-brand-teal)">
      <circle cx="84" cy="86" r="3" />
      <circle cx="316" cy="86" r="3" />
      <circle cx="84" cy="214" r="3" />
      <circle cx="316" cy="214" r="3" />
    </g>
  </svg>
</template>

<style scoped>
.flow {
  animation: flow 1.8s linear infinite;
}

@keyframes flow {
  to {
    stroke-dashoffset: -18;
  }
}

.plane {
  transform: translateY(var(--shift, 0px));
  transition: transform 0.7s var(--ease-brand);
}

.is-active .flow {
  animation-duration: 0.9s;
}
</style>
