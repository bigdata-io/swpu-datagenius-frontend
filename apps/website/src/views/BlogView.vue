<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/common/PageHero.vue'
import InsightsSection from '@/components/home/InsightsSection.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero
    :eyebrow="t('nav.blog')"
    :title="t('pages.blog.title')"
    :lead="t('pages.blog.lead')"
  />

  <InsightsSection :show-header="false" />
</template>
