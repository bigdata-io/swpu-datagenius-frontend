<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { cva } from 'class-variance-authority'
import { cn } from '@swpu/utils'

const buttonVariants = cva(
  [
    'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'rounded-btn font-medium select-none',
    'transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-brand',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/60 focus-visible:ring-offset-2',
    'active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-brand-blue text-white hover:bg-brand-blue/90 shadow-[0_1px_0_0_rgba(255,255,255,0.18)_inset]',
        dark: 'bg-navy-900 text-white hover:bg-navy-800',
        inverse: 'bg-white text-navy-900 hover:bg-white/90',
        outline: 'border border-line bg-transparent text-ink hover:border-ink/25 hover:bg-surface',
        outlineInverse:
          'border border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/8',
        ghost: 'bg-transparent text-ink hover:bg-surface',
        ghostInverse: 'bg-transparent text-white/80 hover:bg-white/10 hover:text-white',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

/**
 * 变体类型手写而非用 VariantProps 推导：
 * SFC 编译器无法解析 cva 内部的条件类型，会导致 defineProps 解析失败。
 */
type ButtonVariant =
  | 'primary'
  | 'dark'
  | 'inverse'
  | 'outline'
  | 'outlineInverse'
  | 'ghost'
  | 'ghostInverse'

type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    /** 站内路由地址 */
    to?: string
    /** 站外链接地址 */
    href?: string
    target?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    class?: string
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
  },
)

const classes = computed(() => cn(buttonVariants({ variant: props.variant, size: props.size }), props.class))
const isExternal = computed(() => !!props.href && /^https?:\/\//i.test(props.href))
const linkTarget = computed(() => props.target ?? (isExternal.value ? '_blank' : undefined))
</script>

<template>
  <RouterLink v-if="to" :to="to" :class="classes" :aria-disabled="disabled ? true : undefined">
    <slot />
  </RouterLink>

  <a
    v-else-if="href"
    :href="href"
    :target="linkTarget"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    :class="classes"
    :aria-disabled="disabled ? true : undefined"
  >
    <slot />
  </a>

  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
