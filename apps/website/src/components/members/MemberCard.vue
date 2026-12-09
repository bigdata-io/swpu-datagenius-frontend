<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { DIRECTION_ACCENT } from '@swpu/shared'
import type { Member } from '@swpu/types'
import { useLocalized } from '@/composables/useLocalized'
import PlaceholderAvatar from '@/components/common/PlaceholderAvatar.vue'

/**
 * 成员条目：圆形肖像 + 名字，简介留空时只展示名字。
 * 头像为空时使用几何占位，不使用任何真实人像。
 */
defineProps<{ member: Member }>()

const { text } = useLocalized()
</script>

<template>
  <RouterLink :to="`/members/${member.id}`" class="group inline-flex max-w-full items-center gap-3 py-1.5">
    <span
      class="size-11 shrink-0 overflow-hidden rounded-full border border-line bg-surface transition-colors duration-300 group-hover:border-ink/30"
    >
      <img
        v-if="member.avatar"
        :src="member.avatar"
        :alt="text(member.name)"
        class="h-full w-full object-cover"
        loading="lazy"
      />
      <PlaceholderAvatar
        v-else
        :seed="member.id"
        :accent="DIRECTION_ACCENT[member.direction]"
        :size="44"
        class="h-full w-full"
      />
    </span>

    <span class="min-w-0">
      <span class="block text-sm font-semibold text-ink sm:text-base">{{ text(member.name) }}</span>
      <span v-if="text(member.intro)" class="mt-0.5 block text-xs text-ink-muted">
        {{ text(member.intro) }}
      </span>
    </span>

    <ArrowUpRight
      class="size-4 shrink-0 text-ink-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      aria-hidden="true"
    />
  </RouterLink>
</template>
