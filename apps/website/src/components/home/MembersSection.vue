<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Button } from '@swpu/ui'
import { ACCENT_CLASS, DIRECTION_ACCENT } from '@swpu/shared'
import type { DirectionSlug } from '@swpu/types'
import { members } from '@/data/members'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import { useMessageArray } from '@/composables/useMessages'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'
import MemberCard from '@/components/members/MemberCard.vue'

/**
 * 成员区块。
 * showHeader=false 时用于子页面（由 PageHero 提供标题）。
 * filterable=true 时显示方向筛选（成员列表页使用）。
 */
const props = withDefaults(
  defineProps<{ showHeader?: boolean; filterable?: boolean }>(),
  { showHeader: true, filterable: false },
)

const { t } = useI18n()
const { text } = useLocalized()
const titleLines = useMessageArray<string>('members.titleLines')

type Filter = 'all' | DirectionSlug
const activeFilter = ref<Filter>('all')

const filters = computed(() => [
  { slug: 'all' as const, label: t('common.all'), dot: '' },
  ...directions.map((direction) => ({
    slug: direction.slug,
    label: text(direction.localName),
    dot: ACCENT_CLASS[DIRECTION_ACCENT[direction.slug]].dot,
  })),
])

const visibleMembers = computed(() =>
  activeFilter.value === 'all'
    ? members
    : members.filter((member) => member.direction === activeFilter.value),
)
</script>

<template>
  <section
    id="members"
    class="relative bg-white"
    :class="props.showHeader ? 'py-20 lg:py-32' : 'py-12 lg:py-16'"
  >
    <div class="page-container">
      <SectionHeader
        v-if="props.showHeader"
        :chapter="t('members.chapter')"
        :label="t('members.label')"
        :label-zh="t('members.labelZh')"
        :title-lines="titleLines"
        :lead="t('members.lead')"
      />

      <ContentNotice :message="t('members.notice')" />

      <div
        v-if="props.filterable"
        class="mt-8 flex flex-wrap items-center gap-2"
        role="group"
        :aria-label="t('members.filterLabel')"
      >
        <button
          v-for="filter in filters"
          :key="filter.slug"
          type="button"
          class="inline-flex items-center gap-2 rounded-pill border px-4 py-2 text-sm transition-colors duration-200"
          :class="
            activeFilter === filter.slug
              ? 'border-ink bg-navy-900 text-white'
              : 'border-line bg-white text-ink-muted hover:border-ink/25 hover:text-ink'
          "
          :aria-pressed="activeFilter === filter.slug"
          @click="activeFilter = filter.slug"
        >
          <span v-if="filter.dot" class="size-2 rounded-pill" :class="filter.dot" aria-hidden="true" />
          {{ filter.label }}
        </button>
      </div>

      <!-- 错落的三列网格：中间一列下沉，避免整齐划一的卡片阵列 -->
      <ul
        v-reveal="{ children: true, stagger: 0.08 }"
        class="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3"
      >
        <li
          v-for="(member, index) in visibleMembers"
          :key="member.id"
          data-reveal-item
          :class="index % 3 === 1 ? 'lg:mt-12' : ''"
        >
          <MemberCard :member="member" :index="index" />
        </li>
      </ul>

      <div v-if="props.showHeader" v-reveal class="mt-12">
        <Button to="/members" variant="outline">
          {{ t('common.viewDetail') }}
        </Button>
      </div>
    </div>
  </section>
</template>
