<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/common/PageHero.vue'
import OnlineJudgeSection from '@/components/home/OnlineJudgeSection.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero
    :eyebrow="t('nav.onlinejudge')"
    :title="t('pages.onlinejudge.title')"
    :lead="t('pages.onlinejudge.lead')"
  />

  <OnlineJudgeSection :show-header="false" />

  <section class="bg-white py-14 lg:py-20">
    <div class="page-container">
      <h2 v-reveal class="text-sm font-semibold tracking-wide text-ink">
        {{ t('onlineJudge.howToEnableTitle') }}
      </h2>
      <p v-reveal="{ delay: 0.08 }" class="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
        {{ t('onlineJudge.howToEnable') }}
      </p>
    </div>
  </section>
</template>
