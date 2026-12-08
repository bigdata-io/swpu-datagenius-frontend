import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { STORAGE_KEYS } from '@swpu/shared'
import type { LocaleCode } from '@swpu/types'
import { i18n, setDocumentLang } from '@/i18n'
import { applyMotionState } from '@/lib/motion'

type MotionPreference = 'on' | 'off'

function readMotionPreference(): MotionPreference {
  if (typeof window === 'undefined') return 'on'
  const stored = window.localStorage.getItem(STORAGE_KEYS.motion)
  if (stored === 'on' || stored === 'off') return stored
  // 尊重系统偏好：用户未显式选择时跟随 prefers-reduced-motion
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on'
}

/** 语言与动效偏好 */
export const usePreferencesStore = defineStore('preferences', () => {
  const locale = ref<LocaleCode>(i18n.global.locale.value === 'en' ? 'en' : 'zh')
  const motion = ref<MotionPreference>(readMotionPreference())
  const motionEnabled = computed(() => motion.value === 'on')

  function setLocale(next: LocaleCode): void {
    locale.value = next
    i18n.global.locale.value = next
    window.localStorage.setItem(STORAGE_KEYS.locale, next)
    setDocumentLang(next)
  }

  function toggleLocale(): void {
    setLocale(locale.value === 'zh' ? 'en' : 'zh')
  }

  function setMotion(next: MotionPreference): void {
    motion.value = next
    window.localStorage.setItem(STORAGE_KEYS.motion, next)
    applyMotionState(next === 'on')
  }

  function toggleMotion(): void {
    setMotion(motion.value === 'on' ? 'off' : 'on')
  }

  /** 应用启动时把持久化的偏好同步到 DOM 与 i18n */
  function hydrate(): void {
    setDocumentLang(locale.value)
    applyMotionState(motionEnabled.value)
  }

  return {
    locale,
    motion,
    motionEnabled,
    setLocale,
    toggleLocale,
    setMotion,
    toggleMotion,
    hydrate,
  }
})
