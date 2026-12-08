<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import RevealLines from './RevealLines.vue'

/**
 * 章节头部：章节序号 + 英文标签 + 大标题 + 导语。
 * 桌面端标题与导语分成 7/5 两栏，避免所有内容都挤在中心窄栏。
 */
withDefaults(
  defineProps<{
    chapter: string
    label: string
    labelZh?: string
    titleLines: string[]
    lead?: string
    tone?: 'light' | 'dark'
  }>(),
  {
    tone: 'light',
  },
)

const { isZh } = useLocalized()
</script>

<template>
  <header class="mb-12 lg:mb-16">
    <div
      v-reveal
      class="flex items-center gap-4"
      :class="tone === 'dark' ? 'text-mist' : 'text-ink-muted'"
    >
      <span
        class="chapter-label tabular-nums"
        :class="tone === 'dark' ? 'text-white' : 'text-ink'"
      >
        {{ chapter }}
      </span>
      <span
        v-reveal="{ y: 0, scale: 0.05, duration: 0.9 }"
        class="h-px w-12 origin-left bg-current opacity-40"
      />
      <span class="chapter-label" :class="tone === 'dark' ? 'text-white' : 'text-ink'">
        {{ label }}
      </span>
      <span v-if="labelZh && isZh" class="text-xs opacity-70">{{ labelZh }}</span>
    </div>

    <div class="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
      <RevealLines
        :lines="titleLines"
        as="h2"
        class="text-3xl sm:text-4xl lg:col-span-7 lg:text-[2.75rem] xl:text-[3.25rem]"
        :class="tone === 'dark' ? 'text-white' : 'text-ink'"
      />
      <p
        v-if="lead"
        v-reveal="{ delay: 0.12 }"
        class="text-base leading-relaxed lg:col-span-5"
        :class="tone === 'dark' ? 'text-mist' : 'text-ink-muted'"
      >
        {{ lead }}
      </p>
    </div>
  </header>
</template>
