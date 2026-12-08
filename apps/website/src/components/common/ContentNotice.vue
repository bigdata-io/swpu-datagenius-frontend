<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Badge } from '@swpu/ui'

/** 占位内容提示条：出现在所有使用占位数据的区域顶部 */
defineProps<{ message: string; tone?: 'light' | 'dark' }>()

const { t } = useI18n()
</script>

<template>
  <div
    class="flex flex-wrap items-center gap-3 rounded-card border border-dashed px-4 py-3 text-sm"
    :class="
      tone === 'dark'
        ? 'border-white/25 text-mist'
        : 'border-ink/20 bg-surface/60 text-ink-muted'
    "
  >
    <Badge :variant="tone === 'dark' ? 'placeholderInverse' : 'placeholder'">
      {{ t('common.placeholderContent') }}
    </Badge>
    <span>{{ message }}</span>
  </div>
</template>
