<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Badge } from '@swpu/ui'
import type { Post } from '@swpu/types'
import { formatDate } from '@swpu/utils'
import { useLocalized } from '@/composables/useLocalized'

/** 文章列表行：分类 + 标题 + 摘要，悬停时标题变色、箭头位移 */
defineProps<{ post: Post }>()

const { t } = useI18n()
const { locale, text } = useLocalized()
</script>

<template>
  <RouterLink :to="`/blog/${post.slug}`" class="group flex items-start gap-4 py-5">
    <span class="chapter-label mt-1 shrink-0 text-ink-muted">
      {{ t(`insights.categories.${post.category}`) }}
    </span>

    <span class="flex-1">
      <span
        class="block text-base font-semibold text-ink transition-colors duration-200 group-hover:text-brand-blue"
      >
        {{ text(post.title) }}
      </span>
      <span class="mt-1.5 block text-sm leading-relaxed text-ink-muted">
        {{ text(post.excerpt) }}
      </span>
      <span class="mt-2 flex flex-wrap items-center gap-3">
        <Badge v-if="post.placeholder" variant="placeholder">
          {{ t('common.placeholder') }}
        </Badge>
        <span v-if="post.date" class="text-xs text-ink-muted">
          {{ formatDate(post.date, locale) }}
        </span>
      </span>
    </span>

    <ArrowUpRight
      class="mt-1 size-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  </RouterLink>
</template>
