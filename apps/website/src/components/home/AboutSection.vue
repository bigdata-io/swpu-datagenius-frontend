<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Button } from '@swpu/ui'
import SectionHeader from '@/components/common/SectionHeader.vue'
import PlaceholderMedia from '@/components/common/PlaceholderMedia.vue'
import { useMessageArray } from '@/composables/useMessages'

interface Fact {
  value: string
  label: string
}

interface Principle {
  title: string
  text: string
}

const { t } = useI18n()
const props = withDefaults(defineProps<{ showHeader?: boolean }>(), { showHeader: true })
const titleLines = useMessageArray<string>('about.titleLines')
const body = useMessageArray<string>('about.body')
const facts = useMessageArray<Fact>('about.facts')
const principles = useMessageArray<Principle>('about.principles')
</script>

<template>
  <section
    id="about"
    class="relative bg-white"
    :class="props.showHeader ? 'py-20 lg:py-32' : 'py-12 lg:py-16'"
  >
    <div class="page-container">
      <SectionHeader
        v-if="props.showHeader"
        :chapter="t('about.chapter')"
        :label="t('about.label')"
        :label-zh="t('about.labelZh')"
        :title-lines="titleLines"
        :lead="t('about.lead')"
      />

      <!-- 编辑式排版：左侧正文与事实，右侧错落的照片占位 -->
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-6">
          <div v-reveal="{ children: true, stagger: 0.1 }" class="space-y-5">
            <p
              v-for="(paragraph, index) in body"
              :key="index"
              data-reveal-item
              class="text-base leading-relaxed text-ink-muted"
            >
              {{ paragraph }}
            </p>
          </div>

          <dl
            v-reveal="{ children: true, stagger: 0.1, delay: 0.1 }"
            class="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-3"
          >
            <div v-for="fact in facts" :key="fact.label" data-reveal-item>
              <dt class="text-sm text-ink-muted">{{ fact.label }}</dt>
              <dd class="mt-1 text-4xl font-semibold tracking-tight text-ink tabular-nums lg:text-5xl">
                {{ fact.value }}
              </dd>
            </div>
          </dl>
        </div>

        <div class="lg:col-span-6 lg:pl-8">
          <PlaceholderMedia
            v-mask
            :label="t('about.photoCaption')"
            ratio="aspect-[16/11]"
            class="w-full"
          />
          <PlaceholderMedia
            v-mask="{ delay: 0.15 }"
            :label="t('about.photoCaptionSecondary')"
            ratio="aspect-[16/10]"
            class="mt-6 w-full sm:ml-auto sm:w-4/5"
          />
        </div>
      </div>

      <!-- 做事方式：不用卡片，用带序号的横向条目 -->
      <div class="mt-16 border-t border-line pt-10 lg:mt-24">
        <h3 v-reveal class="text-sm font-semibold tracking-wide text-ink">
          {{ t('about.principlesTitle') }}
        </h3>

        <ul v-reveal="{ children: true, stagger: 0.1 }" class="mt-6 grid gap-8 md:grid-cols-3 lg:gap-12">
          <li v-for="(principle, index) in principles" :key="principle.title" data-reveal-item>
            <span class="text-xs font-semibold text-ink-muted tabular-nums">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h4 class="mt-3 text-lg font-semibold text-ink">{{ principle.title }}</h4>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">{{ principle.text }}</p>
          </li>
        </ul>

        <div v-reveal class="mt-10">
          <Button to="/about" variant="outline">
            {{ t('common.learnMore') }}
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
