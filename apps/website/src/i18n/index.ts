import { createI18n } from 'vue-i18n'
import { STORAGE_KEYS } from '@swpu/shared'
import type { LocaleCode } from '@swpu/types'
import zh from '@/locales/zh'
import en from '@/locales/en'

function detectLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'zh'
  const stored = window.localStorage.getItem(STORAGE_KEYS.locale)
  return stored === 'en' ? 'en' : 'zh'
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'zh',
  messages: { zh, en },
})

export function setDocumentLang(locale: LocaleCode): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
}
