<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { OjScreen } from '@/data/onlineJudge'
import { useLocalized } from '@/composables/useLocalized'

/**
 * OnlineJudge 占位屏。
 * 只画结构骨架并明确标注「占位」，不出现任何题目、竞赛、用户或排名数据。
 */
defineProps<{ screen: OjScreen }>()

const { t } = useI18n()
const { text } = useLocalized()
</script>

<template>
  <div
    class="flex h-full w-full flex-col overflow-hidden rounded-card border border-white/12 bg-navy-950 text-white"
  >
    <!-- 窗口栏 -->
    <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
      <span class="size-2.5 rounded-pill bg-white/20" aria-hidden="true" />
      <span class="size-2.5 rounded-pill bg-white/20" aria-hidden="true" />
      <span class="size-2.5 rounded-pill bg-white/20" aria-hidden="true" />
      <span class="ml-3 flex-1 truncate rounded-pill bg-white/6 px-3 py-1 text-[11px] text-mist">
        OnlineJudge · {{ t('onlineJudge.screenLabel') }}
      </span>
    </div>

    <div class="relative flex-1 overflow-hidden p-5">
      <div class="flex items-center justify-between gap-4">
        <p class="text-sm font-semibold text-white">{{ text(screen.heading) }}</p>
        <span class="text-[11px] text-mist tabular-nums">{{ screen.index }}</span>
      </div>

      <!-- 列表骨架 -->
      <div v-if="screen.variant === 'list'" class="mt-5 space-y-3">
        <div
          v-for="row in 5"
          :key="row"
          class="flex items-center gap-3 rounded-btn border border-white/8 px-3 py-2.5"
        >
          <span class="size-4 shrink-0 rounded-sm bg-white/12" />
          <span class="h-2.5 rounded-pill bg-white/14" :style="{ width: `${70 - row * 7}%` }" />
          <span class="ml-auto h-2.5 w-10 rounded-pill bg-white/8" />
        </div>
      </div>

      <!-- 时间线骨架 -->
      <div v-else-if="screen.variant === 'timeline'" class="mt-5 space-y-4">
        <div v-for="row in 3" :key="row" class="flex items-start gap-3">
          <span class="mt-1 size-2.5 shrink-0 rounded-pill bg-white/20" />
          <div class="flex-1 space-y-2">
            <span class="block h-2.5 w-1/2 rounded-pill bg-white/14" />
            <span class="block h-2.5 w-4/5 rounded-pill bg-white/8" />
          </div>
        </div>
      </div>

      <!-- 排行骨架 -->
      <div v-else class="mt-5 space-y-3">
        <div v-for="row in 5" :key="row" class="flex items-center gap-3">
          <span class="w-4 text-[11px] text-mist tabular-nums">{{ row }}</span>
          <span class="size-5 shrink-0 rounded-sm bg-white/12" />
          <span class="h-2.5 flex-1 rounded-pill bg-white/10" />
          <span class="h-2.5 rounded-pill bg-white/16" :style="{ width: `${56 - row * 7}%` }" />
        </div>
      </div>

      <!-- 占位水印 -->
      <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span
          class="-rotate-6 rounded-pill border border-dashed border-white/30 bg-navy-950/80 px-3 py-1 text-xs text-white/70"
        >
          {{ t('onlineJudge.screenLabel') }}
        </span>
      </div>
    </div>
  </div>
</template>
