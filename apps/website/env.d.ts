/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** OnlineJudge 平台地址，留空则展示「即将开放」且禁止跳转 */
  readonly VITE_OJ_URL?: string
  /** 招新报名入口，留空则展示「即将开放」且禁止跳转 */
  readonly VITE_RECRUITMENT_APPLY_URL?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_CONTACT_ADDRESS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
