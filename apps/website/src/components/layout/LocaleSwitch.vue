<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Globe } from 'lucide-vue-next'
import { usePreferencesStore } from '@/stores/preferences'

/** 中英文切换 */
const { t } = useI18n()
const preferences = usePreferencesStore()
</script>

<template>
  <button
    type="button"
    class="inline-flex h-10 items-center gap-1.5 rounded-pill border border-white/20 px-3 text-xs font-medium text-white/85 transition-colors duration-200 hover:border-white/50 hover:text-white sm:h-8 sm:py-1.5"
    :aria-label="t('nav.language')"
    @click="preferences.toggleLocale()"
  >
    <Globe class="size-3.5" aria-hidden="true" />
    <span>{{ t('nav.langCurrent') }}</span>
    <span class="opacity-40" aria-hidden="true">/</span>
    <span class="opacity-60">{{ t('nav.langTarget') }}</span>
  </button>
</template>
