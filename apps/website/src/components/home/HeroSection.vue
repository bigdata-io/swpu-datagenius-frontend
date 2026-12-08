<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-vue-next'
import { Badge, Button } from '@swpu/ui'
import { ACCENT_CLASS, DIRECTION_ACCENT, DIRECTION_ORDER } from '@swpu/shared'
import RevealLines from '@/components/common/RevealLines.vue'
import { useMessageArray } from '@/composables/useMessages'
import { useOnlineJudge } from '@/composables/useSiteEntries'
import HeroCanvas from './HeroCanvas.vue'

const { t } = useI18n()
const titleLines = useMessageArray<string>('hero.titleLines')
const { available: ojAvailable } = useOnlineJudge()

const pillars = computed(() =>
  DIRECTION_ORDER.map((slug) => ({
    slug,
    label: t(`hero.pillars.${slug}`),
    dot: ACCENT_CLASS[DIRECTION_ACCENT[slug]].dot,
  })),
)
</script>

<template>
  <section
    id="hero"
    class="relative min-h-[100svh] overflow-hidden bg-navy-900 pt-[var(--header-h)] text-white surface-grid"
  >
    <div
      class="page-container relative grid min-h-[calc(100svh-var(--header-h))] items-center gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20"
    >
      <div class="lg:col-span-7">
        <p v-reveal class="chapter-label text-mist">{{ t('hero.eyebrow') }}</p>

        <RevealLines
          :lines="titleLines"
          as="h1"
          immediate
          :delay="0.12"
          class="mt-6 text-[2.25rem] leading-[1.06] sm:text-[3rem] lg:text-[2.75rem] xl:text-[3.25rem]"
        />

        <p
          v-reveal="{ delay: 0.5 }"
          class="mt-6 max-w-xl text-lg font-medium text-white/90 sm:text-xl"
        >
          {{ t('hero.subtitle') }}
        </p>

        <p
          v-reveal="{ delay: 0.6 }"
          class="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base"
        >
          {{ t('hero.description') }}
        </p>

        <div v-reveal="{ delay: 0.7 }" class="mt-8 flex flex-wrap items-center gap-3">
          <Button to="/about" size="lg" variant="primary">
            {{ t('hero.primaryCta') }}
            <ArrowRight
              class="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>

          <Button to="/onlinejudge" size="lg" variant="outlineInverse">
            {{ t('hero.secondaryCta') }}
            <Badge v-if="!ojAvailable" variant="placeholderInverse">
              {{ t('onlineJudge.status') }}
            </Badge>
            <ArrowUpRight v-else class="size-4" aria-hidden="true" />
          </Button>
        </div>

        <ul
          v-reveal="{ delay: 0.8, children: true, stagger: 0.08 }"
          class="mt-10 flex flex-wrap gap-x-6 gap-y-3"
        >
          <li
            v-for="pillar in pillars"
            :key="pillar.slug"
            data-reveal-item
            class="flex items-center gap-2 text-xs font-medium text-mist"
          >
            <span class="size-2 rounded-pill" :class="pillar.dot" aria-hidden="true" />
            {{ pillar.label }}
          </li>
        </ul>
      </div>

      <div class="lg:col-span-5">
        <HeroCanvas class="mx-auto aspect-square w-full max-w-[520px]" />
      </div>
    </div>

    <a
      href="#about"
      class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-mist transition-colors hover:text-white lg:inline-flex"
    >
      {{ t('hero.scrollHint') }}
      <ChevronDown class="size-4 animate-float-slow motion-loop" aria-hidden="true" />
    </a>
  </section>
</template>
