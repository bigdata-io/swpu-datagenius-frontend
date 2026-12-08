<script setup lang="ts">
import { cva } from 'class-variance-authority'
import { cn } from '@swpu/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs font-medium leading-none transition-colors duration-200',
  {
    variants: {
      variant: {
        neutral: 'bg-surface text-ink-muted border border-line',
        outline: 'border border-ink/15 text-ink-muted',
        inverse: 'border border-white/20 text-white/75',
        blue: 'bg-brand-blue/10 text-brand-blue',
        teal: 'bg-brand-teal/10 text-brand-teal',
        purple: 'bg-brand-purple/10 text-brand-purple',
        /** 用于明确标记「占位内容」的样式 */
        placeholder: 'border border-dashed border-ink/25 text-ink-muted',
        placeholderInverse: 'border border-dashed border-white/30 text-white/70',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

/** 变体类型手写：SFC 编译器无法解析 cva 内部的条件类型 */
type BadgeVariant =
  | 'neutral'
  | 'outline'
  | 'inverse'
  | 'blue'
  | 'teal'
  | 'purple'
  | 'placeholder'
  | 'placeholderInverse'

withDefaults(defineProps<{ variant?: BadgeVariant; class?: string }>(), { variant: 'neutral' })
</script>

<template>
  <span :class="cn(badgeVariants({ variant }), $props.class)">
    <slot />
  </span>
</template>
