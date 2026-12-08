import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * 读取数组型文案（locales 中的 string[] 或对象数组）。
 * 显式依赖 locale，保证语言切换后重新计算。
 */
export function useMessageArray<T>(key: string) {
  const { tm, locale } = useI18n()
  return computed<T[]>(() => {
    void locale.value
    return tm(key) as T[]
  })
}
