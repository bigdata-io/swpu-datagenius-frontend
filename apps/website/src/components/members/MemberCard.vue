<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Badge } from '@swpu/ui'
import { DIRECTION_ACCENT } from '@swpu/shared'
import type { Member } from '@swpu/types'
import { useLocalized } from '@/composables/useLocalized'
import DirectionTag from '@/components/common/DirectionTag.vue'
import PlaceholderAvatar from '@/components/common/PlaceholderAvatar.vue'

/**
 * 成员条目：竖向肖像位 + 姓名 / 角色 / 方向。
 * 头像为空时使用几何占位；成员数据标记为占位时显示「占位」徽标。
 */
defineProps<{ member: Member; index: number }>()

const { t } = useI18n()
const { text } = useLocalized()
</script>

<template>
  <RouterLink :to="`/members/${member.id}`" class="group block">
    <div
      class="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-card border border-line bg-surface transition-colors duration-300 group-hover:border-ink/20"
    >
      <img
        v-if="member.avatar"
        :src="member.avatar"
        :alt="text(member.name)"
        class="h-full w-full object-cover transition-transform duration-500 ease-brand group-hover:scale-105"
        loading="lazy"
      />
      <PlaceholderAvatar
        v-else
        :seed="member.id"
        :accent="DIRECTION_ACCENT[member.direction]"
        :size="104"
        class="scale-75 transition-transform duration-500 ease-brand group-hover:scale-105 sm:scale-100 sm:group-hover:scale-105"
      />

      <span class="absolute left-3 top-3 text-xs font-semibold text-ink-muted tabular-nums sm:left-4 sm:top-4">
        {{ String(index + 1).padStart(2, '0') }}
      </span>

      <Badge v-if="member.placeholder" variant="placeholder" class="absolute right-3 top-3 sm:right-4 sm:top-4">
        {{ t('members.placeholderBadge') }}
      </Badge>

      <span
        v-if="!member.avatar"
        class="absolute bottom-3 left-3 text-[11px] text-ink-muted sm:bottom-4 sm:left-4"
      >
        {{ t('members.photoPlaceholder') }}
      </span>

      <span
        class="absolute bottom-4 right-4 inline-flex size-9 translate-x-1 items-center justify-center rounded-pill bg-white text-ink opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        aria-hidden="true"
      >
        <ArrowUpRight class="size-4" />
      </span>
    </div>

    <div class="mt-3 flex flex-col gap-2 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div>
        <h3 class="text-sm font-semibold text-ink sm:text-base">{{ text(member.name) }}</h3>
        <p class="mt-1 text-xs text-ink-muted">{{ text(member.role) }}</p>
      </div>
      <DirectionTag :slug="member.direction" class="shrink-0 sm:pt-1" />
    </div>
  </RouterLink>
</template>
