<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Badge } from '@swpu/ui'

/**
 * 明确标记的视觉占位：用于还没有真实图片 / 截图的位置。
 * 不生成任何看似真实的图像内容。
 */
withDefaults(
  defineProps<{
    label: string
    hint?: string
    /** 宽高比，使用 Tailwind 类，例如 aspect-[4/3] */
    ratio?: string
    tone?: 'light' | 'dark'
  }>(),
  {
    ratio: 'aspect-[4/3]',
    tone: 'light',
  },
)

const { t } = useI18n()
</script>

<template>
  <figure
    class="relative overflow-hidden rounded-card border"
    :class="[
      ratio,
      tone === 'dark'
        ? 'border-white/12 bg-navy-800/60 text-mist'
        : 'border-line bg-surface text-ink-muted',
    ]"
  >
    <div class="placeholder-pattern absolute inset-0" aria-hidden="true" />
    <span class="corner corner--tl" aria-hidden="true" />
    <span class="corner corner--br" aria-hidden="true" />

    <div class="relative flex h-full flex-col items-center justify-center gap-2.5 p-6 text-center">
      <slot>
        <Badge :variant="tone === 'dark' ? 'placeholderInverse' : 'placeholder'">
          {{ t('common.placeholder') }}
        </Badge>
        <p class="text-sm font-medium" :class="tone === 'dark' ? 'text-white/85' : 'text-ink'">
          {{ label }}
        </p>
        <p v-if="hint" class="max-w-xs text-xs leading-relaxed opacity-75">{{ hint }}</p>
      </slot>
    </div>
  </figure>
</template>

<style scoped>
.placeholder-pattern {
  background-image: repeating-linear-gradient(
    -45deg,
    currentColor 0,
    currentColor 1px,
    transparent 1px,
    transparent 14px
  );
  opacity: 0.05;
}

.corner {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 1px solid currentColor;
  opacity: 0.35;
}

.corner--tl {
  top: 12px;
  left: 12px;
  border-right: none;
  border-bottom: none;
}

.corner--br {
  right: 12px;
  bottom: 12px;
  border-left: none;
  border-top: none;
}
</style>
