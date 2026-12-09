<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Button } from '@swpu/ui'
import { GRADE_YEARS, members } from '@/data/members'
import { useMessageArray } from '@/composables/useMessages'
import SectionHeader from '@/components/common/SectionHeader.vue'
import MemberCard from '@/components/members/MemberCard.vue'

/**
 * 成员区块：按入学级从 2018 到 2026 分组展示。
 * showHeader=false 时用于子页面（由 PageHero 提供标题）。
 */
const props = withDefaults(defineProps<{ showHeader?: boolean }>(), { showHeader: true })

const { t } = useI18n()
const titleLines = useMessageArray<string>('members.titleLines')

const gradeGroups = computed(() =>
  GRADE_YEARS.map((grade) => ({
    grade,
    members: members.filter((member) => member.grade === grade),
  })).filter((group) => group.members.length > 0),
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
      />

      <div v-reveal class="mt-6 flex items-center gap-2 text-sm text-ink-muted">
        <span class="font-semibold text-ink tabular-nums">{{ members.length }}</span>
        <span>{{ t('members.countUnit') }}</span>
      </div>

      <!-- 年级分组：左侧年份刻度，右侧成员名字；中间列下沉形成阅读节奏 -->
      <ul v-reveal="{ children: true, stagger: 0.05 }" class="mt-8 space-y-3">
        <li
          v-for="(group, index) in gradeGroups"
          :key="group.grade"
          data-reveal-item
          class="grid gap-2 rounded-card border border-line bg-surface/60 px-5 py-4 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-6"
          :class="index % 2 === 1 ? 'lg:ml-6' : ''"
        >
          <div class="text-xl font-semibold tabular-nums text-ink">
            {{ t('members.gradeLabel', { grade: group.grade }) }}
          </div>
          <ul class="flex flex-wrap gap-x-8 gap-y-1">
            <li v-for="member in group.members" :key="member.id">
              <MemberCard :member="member" />
            </li>
          </ul>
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
