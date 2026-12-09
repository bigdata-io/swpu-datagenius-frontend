<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import { ACCENT_CLASS } from '@swpu/shared'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import PageHero from '@/components/common/PageHero.vue'
import DirectionArt from '@/components/directions/DirectionArt.vue'

const { t } = useI18n()
const { text } = useLocalized()
</script>

<template>
  <div class="page-root">
    <PageHero
      :eyebrow="t('nav.directions')"
      :title="t('pages.directions.title')"
      :lead="t('pages.directions.lead')"
    />

    <section class="bg-white py-14 lg:py-20">
      <div class="page-container space-y-20 lg:space-y-28">
        <article
          v-reveal="{ delay: 0.05 }"
          v-for="(direction, index) in directions"
          :key="direction.slug"
          class="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          <div class="lg:col-span-6" :class="index % 2 === 1 ? 'lg:order-2' : ''">
            <div v-mask class="aspect-[5/4] w-full">
              <DirectionArt :slug="direction.slug" :active="true" class="h-full w-full" />
            </div>
          </div>

          <div class="lg:col-span-6" :class="index % 2 === 1 ? 'lg:order-1' : ''">
            <span class="chapter-label" :class="ACCENT_CLASS[direction.accent].text">
              {{ direction.index }}
            </span>
            <h2 class="mt-3 text-2xl font-semibold text-ink lg:text-3xl">
              {{ text(direction.name) }}
            </h2>
            <p class="mt-1.5 text-sm text-ink-muted">
              {{ text(direction.localName) }} · {{ text(direction.tagline) }}
            </p>
            <p class="mt-4 text-base leading-relaxed text-ink-muted">
              {{ text(direction.summary) }}
            </p>

            <h3 class="mt-6 text-xs font-semibold tracking-wide text-ink">
              {{ t('directions.topicsTitle') }}
            </h3>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li
                v-for="topic in direction.topics"
                :key="topic.zh"
                class="rounded-pill border border-line bg-surface px-3 py-1 text-xs text-ink-muted"
              >
                {{ text(topic) }}
              </li>
            </ul>

            <h3 class="mt-6 text-xs font-semibold tracking-wide text-ink">
              {{ t('directions.practicesTitle') }}
            </h3>
            <ul class="mt-3 space-y-2">
              <li
                v-for="practice in direction.practices"
                :key="practice.zh"
                class="flex items-start gap-3 text-sm text-ink-muted"
              >
                <span
                  class="mt-2 size-1.5 shrink-0 rounded-pill"
                  :class="ACCENT_CLASS[direction.accent].dot"
                  aria-hidden="true"
                />
                {{ text(practice) }}
              </li>
            </ul>

            <Button class="mt-8" :to="`/directions/${direction.slug}`" variant="outline">
              {{ t('directions.detailCta') }}
              <ArrowUpRight class="size-4" aria-hidden="true" />
            </Button>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
