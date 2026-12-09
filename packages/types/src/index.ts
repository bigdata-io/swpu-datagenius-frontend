/**
 * 全站共享的领域类型。
 * 仅包含结构定义，不包含任何具体内容，内容统一放在 apps/website/src/data 与 src/locales。
 */

/** 支持的语言代码 */
export type LocaleCode = 'zh' | 'en'

/** 双语文本：数据文件用它承载内容，渲染时按当前语言取值 */
export interface LocalizedText {
  zh: string
  en: string
}

/** 三个平等的技术方向 */
export type DirectionSlug = 'ai' | 'internet' | 'game'

/** 方向强调色（对应品牌三色） */
export type AccentKey = 'blue' | 'teal' | 'purple'

export interface Direction {
  slug: DirectionSlug
  /** 章节序号，例如 01 */
  index: string
  accent: AccentKey
  /** 官方英文名称 */
  name: LocalizedText
  /** 本地化名称（中文界面下为中文名） */
  localName: LocalizedText
  shortName: LocalizedText
  tagline: LocalizedText
  summary: LocalizedText
  /** 关注的技术主题 */
  topics: LocalizedText[]
  /** 我们在这一方向上做的事 */
  practices: LocalizedText[]
  /** 是否为占位内容（真实内容补齐后改为 false） */
  placeholder: boolean
}

export interface Member {
  id: string
  name: LocalizedText
  role: LocalizedText
  direction: DirectionSlug
  bio: LocalizedText
  /** GitHub 个人主页，留空则不渲染链接 */
  github?: string
  /** 头像图片地址，留空则使用几何占位头像 */
  avatar?: string
  placeholder: boolean
}

export type PostCategory = 'article' | 'devlog' | 'news' | 'event'

export interface Post {
  slug: string
  title: LocalizedText
  excerpt: LocalizedText
  /** 正文段落 */
  body: LocalizedText[]
  category: PostCategory
  tags: string[]
  /** ISO 日期，缺省时不展示日期 */
  date?: string
  author?: LocalizedText
  placeholder: boolean
}

export interface FaqItem {
  id: string
  question: LocalizedText
  answer: LocalizedText
}

export interface NavItem {
  key: string
  path: string
  /** vue-i18n 的 key */
  labelKey: string
  /** 需要强调的入口（例如 OnlineJudge） */
  emphasis?: boolean
}

/** 登录接口返回的用户信息 */
export interface AuthUser {
  email: string
  displayName?: string
}

/** 登录成功后的会话（token 仅保存在内存中） */
export interface AuthSession {
  token: string
  user: AuthUser
}

/** 认证流程的错误码，对应前端可展示的文案 key */
export type AuthErrorCode =
  | 'emailRequired'
  | 'emailInvalid'
  | 'codeRequired'
  | 'codeInvalid'
  | 'sendFailed'
  | 'verifyFailed'
  | 'serviceUnavailable'

export interface SiteConfig {
  name: string
  github: string
  /** REST API 服务地址；为空时认证接口不可用 */
  apiBaseUrl?: string
  onlineJudge: {
    /** 平台地址；为空时前端必须禁止跳转 */
    url?: string
  }
  recruitment: {
    /** 报名入口；为空时前端必须禁止跳转 */
    applyUrl?: string
  }
  contact: {
    email?: string
    address?: string
  }
}
