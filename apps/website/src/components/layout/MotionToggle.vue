<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePreferencesStore } from '@/stores/preferences'

/** 动效开关：关闭后全站滚动动画与循环动画停止，页面保持完整可用 */
const { t } = useI18n()
const preferences = usePreferencesStore()
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="text-xs text-mist">{{ t('footer.motionTitle') }}</span>
    <div
      class="inline-flex rounded-pill border border-white/20 p-0.5"
      role="group"
      :aria-label="t('footer.motionTitle')"
    >
      <button
        type="button"
        class="rounded-pill px-2.5 py-1 text-xs transition-colors duration-200"
        :class="
          preferences.motionEnabled ? 'bg-white text-navy-900' : 'text-mist hover:text-white'
        "
        :aria-pressed="preferences.motionEnabled"
        @click="preferences.setMotion('on')"
      >
        {{ t('footer.motionOn') }}
      </button>
      <button
        type="button"
        class="rounded-pill px-2.5 py-1 text-xs transition-colors duration-200"
        :class="
          !preferences.motionEnabled ? 'bg-white text-navy-900' : 'text-mist hover:text-white'
        "
        :aria-pressed="!preferences.motionEnabled"
        @click="preferences.setMotion('off')"
      >
        {{ t('footer.motionOff') }}
      </button>
    </div>
  </div>
</template>
