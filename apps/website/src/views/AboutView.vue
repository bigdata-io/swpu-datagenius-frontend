<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import PageHero from '@/components/common/PageHero.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import { useMessageArray } from '@/composables/useMessages'

interface WhatItem {
  title: string
  text: string
}

const { t } = useI18n()
const what = useMessageArray<WhatItem>('pages.about.what')
const outcomes = useMessageArray<string>('about.outcomes')
const facts = useMessageArray<{ value: string; label: string }>('about.facts')
const founded = computed(() => facts.value[0]?.value ?? '')
</script>

<template>
  <div class="page-root">
    <PageHero
      :eyebrow="t('nav.about')"
      :title="t('pages.about.title')"
      :lead="t('pages.about.lead')"
    />

    <AboutSection :show-header="false" />

    <!-- 成员去向：只在关于页出现，首页不放 -->
    <section class="relative overflow-hidden border-t border-line bg-white py-16 lg:py-24">
      <span
        v-parallax="{ yPercent: -12 }"
        class="pointer-events-none absolute right-4 top-4 hidden text-[9rem] font-semibold leading-none tracking-tight text-navy-900/[0.035] lg:block"
        aria-hidden="true"
      >
        {{ founded }}
      </span>

      <div class="page-container relative">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 v-reveal class="text-2xl font-semibold text-ink lg:text-3xl">
              {{ t('about.outcomesTitle') }}
            </h2>
          </div>

          <div v-reveal="{ children: true, stagger: 0.1 }" class="space-y-5 lg:col-span-8">
            <p
              v-for="(paragraph, index) in outcomes"
              :key="index"
              data-reveal-item
              class="text-base leading-relaxed text-ink-muted"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-surface py-16 lg:py-24">
      <div class="page-container">
        <h2 v-reveal class="text-2xl font-semibold text-ink lg:text-3xl">
          {{ t('pages.about.whatTitle') }}
        </h2>

        <ul
          v-reveal="{ children: true, stagger: 0.08 }"
          class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          <li
            v-for="item in what"
            :key="item.title"
            data-reveal-item
            class="border-t border-line pt-5"
          >
            <h3 class="text-base font-semibold text-ink">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">{{ item.text }}</p>
          </li>
        </ul>

        <div v-reveal class="mt-12">
          <Button to="/directions" variant="dark">
            {{ t('pages.about.directionsCta') }}
            <ArrowRight class="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  </div>
</template>
