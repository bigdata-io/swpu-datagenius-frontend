<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/common/PageHero.vue'
import RecruitmentSection from '@/components/home/RecruitmentSection.vue'

const { t } = useI18n()
</script>

<template>
  <div class="page-root">
    <PageHero
      :eyebrow="t('nav.recruitment')"
      :title="t('pages.recruitment.title')"
      :lead="t('pages.recruitment.lead')"
    />

    <RecruitmentSection :show-header="false" />
  </div>
</template>
