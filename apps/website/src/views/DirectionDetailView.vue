<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import { ACCENT_CLASS } from '@swpu/shared'
import { getDirection, getNextDirection } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import PageHero from '@/components/common/PageHero.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'
import DirectionArt from '@/components/directions/DirectionArt.vue'

const props = defineProps<{ slug: string }>()

const { t } = useI18n()
const { text } = useLocalized()

const direction = computed(() => getDirection(props.slug))
const next = computed(() => (direction.value ? getNextDirection(direction.value.slug) : undefined))
</script>

<template>
  <template v-if="direction">
    <PageHero
      :eyebrow="`${direction.index} · ${text(direction.name)}`"
      :title="text(direction.name)"
      :lead="text(direction.summary)"
    />

    <section class="bg-white py-14 lg:py-20">
      <div class="page-container grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <h2 v-reveal class="text-sm font-semibold tracking-wide text-ink">
            {{ t('directions.topicsTitle') }}
          </h2>
          <ul v-reveal="{ children: true, stagger: 0.06 }" class="mt-4 flex flex-wrap gap-2">
            <li
              v-for="topic in direction.topics"
              :key="topic.zh"
              data-reveal-item
              class="rounded-pill border border-line bg-surface px-3.5 py-1.5 text-sm text-ink-muted"
            >
              {{ text(topic) }}
            </li>
          </ul>

          <h2 v-reveal class="mt-12 text-sm font-semibold tracking-wide text-ink">
            {{ t('directions.practicesTitle') }}
          </h2>
          <ul v-reveal="{ children: true, stagger: 0.08 }" class="mt-4 border-t border-line">
            <li
              v-for="practice in direction.practices"
              :key="practice.zh"
              data-reveal-item
              class="flex items-start gap-3 border-b border-line py-4 text-base text-ink"
            >
              <span
                class="mt-2 size-1.5 shrink-0 rounded-pill"
                :class="ACCENT_CLASS[direction.accent].dot"
                aria-hidden="true"
              />
              {{ text(practice) }}
            </li>
          </ul>

          <h2 v-reveal class="mt-12 text-sm font-semibold tracking-wide text-ink">
            {{ t('directions.projectsTitle') }}
          </h2>
          <div v-reveal class="mt-4">
            <ContentNotice :message="t('directions.projectsNote')" />
          </div>

          <div v-reveal class="mt-10">
            <Button to="/directions" variant="outline">
              <ArrowLeft class="size-4" aria-hidden="true" />
              {{ t('directions.backToList') }}
            </Button>
          </div>
        </div>

        <aside class="lg:col-span-5">
          <div v-mask class="aspect-[5/4] w-full lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <DirectionArt :slug="direction.slug" class="h-full w-full" />
          </div>
        </aside>
      </div>
    </section>

    <section v-if="next" class="bg-surface py-14 lg:py-20">
      <div class="page-container">
        <p v-reveal class="chapter-label text-ink-muted">{{ t('directions.next') }}</p>
        <RouterLink
          v-reveal="{ delay: 0.08 }"
          :to="`/directions/${next.slug}`"
          class="group mt-4 flex flex-wrap items-baseline justify-between gap-4 border-t border-line py-6"
        >
          <span class="text-2xl font-semibold text-ink transition-colors group-hover:text-brand-blue lg:text-3xl">
            {{ text(next.name) }}
          </span>
          <span class="inline-flex items-center gap-2 text-sm text-ink-muted">
            {{ next.index }}
            <ArrowUpRight class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </RouterLink>
      </div>
    </section>
  </template>

  <section v-else class="bg-white py-24 lg:py-32">
    <div class="page-container">
      <p class="text-lg text-ink">{{ t('directions.notFound') }}</p>
      <Button class="mt-6" to="/directions" variant="outline">
        <ArrowLeft class="size-4" aria-hidden="true" />
        {{ t('directions.backToList') }}
      </Button>
    </div>
  </section>
</template>
