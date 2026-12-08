<script setup lang="ts">
/**
 * 品牌图形标识：三条等长的边围成一个开放的三角形。
 * 三条边分别对应三个技术方向，颜色与设计 token 同源。
 */
withDefaults(defineProps<{ size?: number }>(), { size: 28 })
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    class="triad"
  >
    <path
      class="triad__side triad__side--blue"
      d="M17.1 7.4 24.9 21.1"
      stroke="var(--color-brand-blue)"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path
      class="triad__side triad__side--teal"
      d="M23.8 23H8.2"
      stroke="var(--color-brand-teal)"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path
      class="triad__side triad__side--purple"
      d="M7.1 21.1 14.9 7.4"
      stroke="var(--color-brand-purple)"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle class="triad__core" cx="16" cy="17.4" r="1.9" fill="currentColor" />
  </svg>
</template>

<style scoped>
.triad__side {
  transform-origin: 16px 17px;
  transition: transform 0.5s var(--ease-brand);
}

.triad__core {
  transition: transform 0.5s var(--ease-brand);
  transform-origin: 16px 17.4px;
}

/* 悬停品牌标识时三条边轻微张开 */
:global(.group:hover) .triad__side--blue {
  transform: rotate(7deg);
}

:global(.group:hover) .triad__side--teal {
  transform: rotate(7deg);
}

:global(.group:hover) .triad__side--purple {
  transform: rotate(7deg);
}

:global(.group:hover) .triad__core {
  transform: scale(0.6);
}

html[data-motion='off'] .triad__side,
html[data-motion='off'] .triad__core {
  transition: none;
}
</style>
