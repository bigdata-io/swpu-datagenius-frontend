import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { LocaleCode, LocalizedText } from '@swpu/types'
import { pickLocale } from '@swpu/utils'

/**
 * 取双语文本中当前语言的字段。
 * 数据文件里的 LocalizedText 通过它渲染，避免组件里到处写 locale 判断。
 */
export function useLocalized() {
  const { locale } = useI18n()
  const current = computed<LocaleCode>(() => (locale.value === 'en' ? 'en' : 'zh'))
  const isZh = computed(() => current.value === 'zh')

  function text(value: LocalizedText): string {
    return pickLocale(value, current.value)
  }

  return { locale: current, isZh, text }
}
