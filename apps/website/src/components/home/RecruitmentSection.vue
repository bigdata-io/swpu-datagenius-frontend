<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import { useMessageArray } from '@/composables/useMessages'
import { useRecruitmentApply } from '@/composables/useSiteEntries'
import SectionHeader from '@/components/common/SectionHeader.vue'

interface Principle {
  index: string
  title: string
  text: string
}

const { t } = useI18n()
const props = withDefaults(defineProps<{ showHeader?: boolean }>(), { showHeader: true })
const titleLines = useMessageArray<string>('recruitment.titleLines')
const principles = useMessageArray<Principle>('recruitment.principles')
const { url: applyUrl, available: applyAvailable } = useRecruitmentApply()
</script>

<template>
  <section
    id="recruitment"
    class="relative bg-navy-950 text-white surface-grid"
    :class="props.showHeader ? 'py-20 lg:py-32' : 'py-12 lg:py-16'"
  >
    <div class="page-container">
      <SectionHeader
        v-if="props.showHeader"
        :chapter="t('recruitment.chapter')"
        :label="t('recruitment.label')"
        :label-zh="t('recruitment.labelZh')"
        :title-lines="titleLines"
        :lead="t('recruitment.lead')"
        tone="dark"
      />

      <!-- 培养理念 -->
      <ul
        v-reveal="{ children: true, stagger: 0.1 }"
        class="grid gap-8 border-t border-white/12 pt-10 md:grid-cols-3 lg:gap-12"
      >
        <li v-for="principle in principles" :key="principle.index" data-reveal-item>
          <span class="text-xs font-semibold text-brand-teal tabular-nums">
            {{ principle.index }}
          </span>
          <h3 class="mt-3 text-lg font-semibold text-white">{{ principle.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-mist">{{ principle.text }}</p>
        </li>
      </ul>

      <div class="mt-16 lg:mt-24">
        <!-- 报名入口 -->
        <div v-reveal class="mx-auto max-w-2xl">
          <div class="rounded-panel border border-dashed border-white/25 p-6 sm:p-8">
            <h3 class="text-lg font-semibold text-white">{{ t('recruitment.applyTitle') }}</h3>
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <Button v-if="applyAvailable" :href="applyUrl" size="lg" variant="inverse">
                {{ t('recruitment.apply') }}
                <ArrowUpRight class="size-4" aria-hidden="true" />
              </Button>
              <Button v-else size="lg" variant="outlineInverse" disabled aria-disabled="true">
                {{ t('recruitment.applyTitle') }}
              </Button>

              <Button to="/directions" size="lg" variant="ghostInverse">
                {{ t('recruitment.secondaryCta') }}
                <ArrowRight class="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
