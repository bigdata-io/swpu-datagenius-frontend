<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/common/PageHero.vue'
import OnlineJudgeSection from '@/components/home/OnlineJudgeSection.vue'

const { t } = useI18n()
</script>

<template>
  <div class="page-root">
    <PageHero
      :eyebrow="t('nav.onlinejudge')"
      :title="t('pages.onlinejudge.title')"
      :lead="t('pages.onlinejudge.lead')"
    />

    <OnlineJudgeSection :show-header="false" />

  </div>
</template>
