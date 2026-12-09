<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/common/PageHero.vue'
import MembersSection from '@/components/home/MembersSection.vue'

const { t } = useI18n()
</script>

<template>
  <div class="page-root">
    <PageHero
      :eyebrow="t('nav.members')"
      :title="t('pages.members.title')"
    />

    <MembersSection :show-header="false" />
  </div>
</template>
