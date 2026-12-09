<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import { ACCENT_CLASS, DIRECTION_ACCENT, DIRECTION_ORDER, motion } from '@swpu/shared'
import { gsap, ScrollTrigger, registerTrigger, unregisterTrigger } from '@/lib/motion'
import RevealLines from '@/components/common/RevealLines.vue'
import { useMessageArray } from '@/composables/useMessages'
import { usePreferencesStore } from '@/stores/preferences'
import HeroCanvas from './HeroCanvas.vue'

const { t } = useI18n()
const titleLines = useMessageArray<string>('hero.titleLines')
const preferences = usePreferencesStore()

const root = ref<HTMLElement | null>(null)
const intro = ref<HTMLElement | null>(null)
const canvasWrap = ref<HTMLElement | null>(null)
const scrollHint = ref<HTMLElement | null>(null)

let context: gsap.Context | undefined
let scrollTrigger: ScrollTrigger | undefined

const pillars = computed(() =>
  DIRECTION_ORDER.map((slug) => ({
    slug,
    label: t(`hero.pillars.${slug}`),
    dot: ACCENT_CLASS[DIRECTION_ACCENT[slug]].dot,
  })),
)

/**
 * 首屏入场：一行眉标、两行标题、说明、行动区、方向标签依次进入；
 * 画布以更慢的速度从右侧浮入，形成文本与视觉两条节奏线。
 * 滚动时文案与画布分离位移，让首屏在离场前仍有纵深感。
 */
function setup(): void {
  if (!preferences.motionEnabled || !root.value) return

  context = gsap.context(() => {
    const timeline = gsap.timeline({ defaults: { ease: motion.ease.expo } })

    timeline
      .from('[data-hero-intro]', {
        opacity: 0,
        y: motion.entry.y,
        duration: motion.duration.reveal,
        stagger: motion.stagger.hero,
        clearProps: 'transform,opacity',
      }, 0.1)
      .from(canvasWrap.value, {
        opacity: 0,
        y: motion.entry.y * 1.5,
        scale: motion.entry.canvasScale,
        x: 36,
        duration: motion.duration.hero,
        ease: motion.ease.out,
        clearProps: 'transform,opacity',
      }, 0.18)
      .from(scrollHint.value, {
        opacity: 0,
        y: 12,
        duration: motion.duration.base,
        ease: motion.ease.soft,
        clearProps: 'transform,opacity',
      }, 0.95)

    const drift = gsap.to(intro.value, {
      yPercent: -7,
      opacity: 0.28,
      ease: 'none',
      scrollTrigger: {
        trigger: root.value,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
    scrollTrigger = drift.scrollTrigger
  }, root.value)

  registerTrigger(scrollTrigger)
  ScrollTrigger.refresh()
}

function teardown(): void {
  unregisterTrigger(scrollTrigger)
  scrollTrigger = undefined
  context?.revert()
  context = undefined
}

onMounted(() => nextTick(setup))
onBeforeUnmount(teardown)

watch(
  () => preferences.motionEnabled,
  (enabled) => {
    teardown()
    if (enabled) nextTick(setup)
  },
)
</script>

<template>
  <section
    ref="root"
    id="hero"
    class="relative min-h-[100svh] overflow-hidden bg-navy-900 pt-[var(--header-h)] text-white surface-grid"
  >
    <div
      v-parallax="{ yPercent: 10 }"
      class="pointer-events-none absolute -left-48 top-24 size-[520px] rounded-full bg-brand-signal/10 blur-3xl"
      aria-hidden="true"
    />
    <div
      v-parallax="{ yPercent: 6 }"
      class="pointer-events-none absolute -right-40 bottom-0 size-[420px] rounded-full bg-brand-blue/10 blur-3xl"
      aria-hidden="true"
    />

    <div
      class="page-container relative grid min-h-[calc(100svh-var(--header-h))] items-center gap-8 py-10 md:grid-cols-12 md:items-start md:gap-8 md:py-16 lg:items-center lg:py-20"
    >
      <div ref="intro" class="md:col-span-7">
        <div data-hero-intro class="flex items-center gap-3">
          <span class="h-px w-8 bg-brand-signal" aria-hidden="true" />
          <p class="chapter-label text-mist">{{ t('hero.eyebrow') }}</p>
        </div>

        <RevealLines
          :lines="titleLines"
          as="h1"
          immediate
          :delay="0.16"
          class="mt-5 text-[2rem] leading-[1.06] sm:mt-6 sm:text-[3rem] md:text-[2.5rem] lg:text-[2.75rem] xl:text-[3.25rem]"
        />

        <p data-hero-intro class="mt-5 max-w-xl text-lg font-medium text-white/90 sm:mt-6 sm:text-xl">
          {{ t('hero.subtitle') }}
        </p>

        <p data-hero-intro class="mt-3 max-w-xl text-sm leading-relaxed text-mist sm:mt-4 sm:text-base">
          {{ t('hero.description') }}
        </p>

        <div data-hero-intro class="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
          <Button to="/about" size="lg" variant="primary">
            {{ t('hero.primaryCta') }}
            <ArrowRight
              class="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>

          <Button to="/onlinejudge" size="lg" variant="outlineInverse">
            {{ t('hero.secondaryCta') }}
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </Button>
        </div>

        <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-3 sm:mt-10">
          <li
            v-for="pillar in pillars"
            :key="pillar.slug"
            data-hero-intro
            class="flex items-center gap-2 text-xs font-medium text-mist"
          >
            <span class="size-2 rounded-pill" :class="pillar.dot" aria-hidden="true" />
            {{ pillar.label }}
          </li>
        </ul>
      </div>

      <div ref="canvasWrap" class="md:col-span-5">
        <div class="relative mx-auto aspect-square w-full max-w-[300px] md:max-w-[360px] lg:max-w-[520px]">
          <div
            class="pointer-events-none absolute inset-[12%] rounded-full bg-brand-signal/8 blur-2xl"
            aria-hidden="true"
          />
          <HeroCanvas class="relative h-full w-full" />
          <span
            class="pointer-events-none absolute inset-x-[8%] bottom-[8%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>

    <a
      ref="scrollHint"
      href="#about"
      class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-mist transition-colors hover:text-white lg:inline-flex"
    >
      {{ t('hero.scrollHint') }}
      <ChevronDown class="size-4 animate-float-slow motion-loop" aria-hidden="true" />
    </a>
  </section>
</template>
