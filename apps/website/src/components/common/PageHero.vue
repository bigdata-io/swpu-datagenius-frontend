<script setup lang="ts">
import RevealLines from './RevealLines.vue'

/**
 * 子页面头部：深色底 + 眉标 + 标题 + 导语。
 * 与首页 Hero 使用同一套视觉语言，保证全站叙事连续。
 */
withDefaults(
  defineProps<{
    eyebrow: string
    title: string
    lead?: string
  }>(),
  {},
)
</script>

<template>
  <section class="relative overflow-hidden bg-navy-900 text-white surface-grid">
    <div class="page-container relative pb-16 pt-[calc(var(--header-h)+4rem)] lg:pb-24 lg:pt-[calc(var(--header-h)+6rem)]">
      <p v-reveal class="chapter-label text-mist">{{ eyebrow }}</p>

      <RevealLines
        :lines="[title]"
        as="h1"
        immediate
        :delay="0.08"
        class="mt-5 max-w-3xl text-3xl sm:text-5xl lg:text-[3.5rem]"
      />

      <p
        v-if="lead"
        v-reveal="{ delay: 0.3 }"
        class="mt-6 max-w-2xl text-base leading-relaxed text-mist"
      >
        {{ lead }}
      </p>

      <slot />
    </div>
  </section>
</template>
