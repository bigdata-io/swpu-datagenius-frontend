<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft } from 'lucide-vue-next'
import { Badge, Button } from '@swpu/ui'
import { formatDate } from '@swpu/utils'
import { getPost } from '@/data/posts'
import { useLocalized } from '@/composables/useLocalized'
import PageHero from '@/components/common/PageHero.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'

const props = defineProps<{ slug: string }>()

const { t } = useI18n()
const { locale, text } = useLocalized()

const post = computed(() => getPost(props.slug))
</script>

<template>
  <template v-if="post">
    <PageHero :eyebrow="t(`insights.categories.${post.category}`)" :title="text(post.title)">
      <div class="mt-6 flex flex-wrap items-center gap-4 text-sm text-mist">
        <Badge v-if="post.placeholder" variant="placeholderInverse">
          {{ t('common.placeholder') }}
        </Badge>
        <span v-if="post.author">{{ t('insights.authorLabel') }}：{{ text(post.author) }}</span>
        <span v-if="post.date">{{ t('insights.dateLabel') }} {{ formatDate(post.date, locale) }}</span>
      </div>
    </PageHero>

    <article class="bg-white py-14 lg:py-20">
      <div class="page-container max-w-3xl">
        <ContentNotice v-if="post.placeholder" :message="t('insights.placeholderNotice')" />

        <div v-reveal="{ children: true, stagger: 0.08 }" class="mt-8 space-y-6">
          <p
            v-for="(paragraph, index) in post.body"
            :key="index"
            data-reveal-item
            class="text-base leading-relaxed text-ink"
          >
            {{ text(paragraph) }}
          </p>
        </div>

        <ul v-if="post.tags.length" class="mt-10 flex flex-wrap gap-2">
          <li
            v-for="tag in post.tags"
            :key="tag"
            class="rounded-pill border border-line bg-surface px-3 py-1 text-xs text-ink-muted"
          >
            {{ tag }}
          </li>
        </ul>

        <Button class="mt-12" to="/blog" variant="outline">
          <ArrowLeft class="size-4" aria-hidden="true" />
          {{ t('insights.backToList') }}
        </Button>
      </div>
    </article>
  </template>

  <section v-else class="bg-white py-24 lg:py-32">
    <div class="page-container">
      <p class="text-lg text-ink">{{ t('insights.notFound') }}</p>
      <Button class="mt-6" to="/blog" variant="outline">
        <ArrowLeft class="size-4" aria-hidden="true" />
        {{ t('insights.backToList') }}
      </Button>
    </div>
  </section>
</template>
