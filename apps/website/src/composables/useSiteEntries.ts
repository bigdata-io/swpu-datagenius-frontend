import { computed } from 'vue'
import { siteConfig } from '@/config/site'

/**
 * OnlineJudge 入口的唯一判断来源。
 * url 为空时 available 为 false，调用方必须展示「即将开放」并禁止跳转。
 */
export function useOnlineJudge() {
  const url = computed(() => siteConfig.onlineJudge.url)
  const available = computed(() => Boolean(url.value))
  return { url, available }
}

/** 招新报名入口：同上，配置为空时禁止跳转 */
export function useRecruitmentApply() {
  const url = computed(() => siteConfig.recruitment.applyUrl)
  const available = computed(() => Boolean(url.value))
  return { url, available }
}
