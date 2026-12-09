import type { SiteConfig } from '@swpu/types'
import { normalizeUrl } from '@swpu/utils'

const env = import.meta.env

/**
 * 站点统一配置。
 * 所有对外入口（OnlineJudge、报名、联系方式）都从这里读取；
 * 配置为空时对应入口必须禁用，不允许跳转到无效地址。
 */
export const siteConfig: SiteConfig = {
  name: 'SWPU-DataGenius',
  github: 'https://github.com/bigdata-io',
  apiBaseUrl: normalizeUrl(env.VITE_API_BASE_URL),
  onlineJudge: {
    url: normalizeUrl(env.VITE_OJ_URL),
  },
  recruitment: {
    applyUrl: normalizeUrl(env.VITE_RECRUITMENT_APPLY_URL),
  },
  contact: {
    email: env.VITE_CONTACT_EMAIL?.trim() || undefined,
    address: env.VITE_CONTACT_ADDRESS?.trim() || undefined,
  },
}
