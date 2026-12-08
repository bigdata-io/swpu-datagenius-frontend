<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/common/PageHero.vue'
import RecruitmentSection from '@/components/home/RecruitmentSection.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero
    :eyebrow="t('nav.recruitment')"
    :title="t('pages.recruitment.title')"
    :lead="t('pages.recruitment.lead')"
  />

  <RecruitmentSection :show-header="false" />
</template>
