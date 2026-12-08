<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Badge } from '@swpu/ui'
import type { PostCategory } from '@swpu/types'
import { postCategories, posts } from '@/data/posts'
import { useLocalized } from '@/composables/useLocalized'
import { useMessageArray } from '@/composables/useMessages'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'
import PostRow from '@/components/blog/PostRow.vue'

/**
 * 技术博客与动态区块。
 * showHeader=false 时用于子页面（由 PageHero 提供标题）。
 */
const props = withDefaults(defineProps<{ showHeader?: boolean }>(), { showHeader: true })

const { t } = useI18n()
const { text } = useLocalized()
const titleLines = useMessageArray<string>('insights.titleLines')

type Filter = 'all' | PostCategory

const filters: Filter[] = ['all', ...postCategories]
const activeFilter = ref<Filter>('all')

const filtered = computed(() =>
  activeFilter.value === 'all'
    ? posts
    : posts.filter((post) => post.category === activeFilter.value),
)

const featured = computed(() => filtered.value[0])
const rest = computed(() => filtered.value.slice(1))
</script>

<template>
  <section
    id="insights"
    class="relative bg-surface"
    :class="props.showHeader ? 'py-20 lg:py-32' : 'py-12 lg:py-16'"
  >
    <div class="page-container">
      <SectionHeader
        v-if="props.showHeader"
        :chapter="t('insights.chapter')"
        :label="t('insights.label')"
        :label-zh="t('insights.labelZh')"
        :title-lines="titleLines"
        :lead="t('insights.lead')"
      />

      <ContentNotice :message="t('insights.notice')" />

      <!-- 分类筛选 -->
      <div
        v-reveal
        class="mt-8 flex flex-wrap items-center gap-2"
        role="group"
        :aria-label="t('insights.filterLabel')"
      >
        <button
          v-for="filter in filters"
          :key="filter"
          type="button"
          class="rounded-pill border px-4 py-2 text-sm transition-colors duration-200"
          :class="
            activeFilter === filter
              ? 'border-ink bg-navy-900 text-white'
              : 'border-line bg-white text-ink-muted hover:border-ink/25 hover:text-ink'
          "
          :aria-pressed="activeFilter === filter"
          @click="activeFilter = filter"
        >
          {{ t(`insights.categories.${filter}`) }}
        </button>
      </div>

      <div v-if="featured" class="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- 置顶：一篇大篇幅呈现 -->
        <article v-reveal class="lg:col-span-7">
          <RouterLink :to="`/blog/${featured.slug}`" class="group block">
            <div
              class="flex aspect-[16/9] flex-col justify-between rounded-card border border-line bg-white p-6 transition-colors duration-300 group-hover:border-ink/20 sm:p-8"
            >
              <div class="flex items-center gap-3">
                <span class="chapter-label text-ink-muted">
                  {{ t(`insights.categories.${featured.category}`) }}
                </span>
                <Badge v-if="featured.placeholder" variant="placeholder">
                  {{ t('common.placeholder') }}
                </Badge>
              </div>

              <div>
                <h3
                  class="text-2xl font-semibold text-ink transition-colors duration-200 group-hover:text-brand-blue sm:text-3xl"
                >
                  {{ text(featured.title) }}
                </h3>
                <p class="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                  {{ text(featured.excerpt) }}
                </p>
              </div>
            </div>

            <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
              <ul class="flex flex-wrap gap-2">
                <li
                  v-for="tag in featured.tags"
                  :key="tag"
                  class="rounded-pill border border-line bg-white px-2.5 py-1 text-xs text-ink-muted"
                >
                  {{ tag }}
                </li>
              </ul>
              <span class="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                {{ t('insights.readMore') }}
                <ArrowUpRight
                  class="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </RouterLink>
        </article>

        <!-- 其余条目：编辑式列表 -->
        <div class="lg:col-span-5">
          <ul v-if="rest.length" v-reveal="{ children: true, stagger: 0.08 }">
            <li
              v-for="post in rest"
              :key="post.slug"
              data-reveal-item
              class="border-t border-line last:border-b"
            >
              <PostRow :post="post" />
            </li>
          </ul>

          <p v-else class="border-t border-line py-8 text-sm text-ink-muted">
            {{ t('insights.empty') }}
          </p>
        </div>
      </div>

      <div v-if="props.showHeader" v-reveal class="mt-12">
        <RouterLink
          to="/blog"
          class="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand-blue"
        >
          {{ t('common.viewDetail') }}
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
