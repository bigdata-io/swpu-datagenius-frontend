import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { LocaleCode, LocalizedText } from '@swpu/types'

/** 合并 class，Tailwind 冲突类以后者为准 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value))
}

export function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t
}

/** 把 [inMin, inMax] 线性映射到 [outMin, outMax]，结果被 clamp 限制 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMin === inMax) return outMin
  const t = clamp((value - inMin) / (inMax - inMin))
  return lerp(outMin, outMax, t)
}

/** 按当前语言取双语文本的对应字段 */
export function pickLocale(text: LocalizedText, locale: LocaleCode): string {
  return text[locale] ?? text.zh
}

export function isExternalLink(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

/**
 * 规范化外部链接：只接受 http/https，非空且合法才返回。
 * 用于「配置为空时不允许跳转到无效地址」的守卫。
 */
export function normalizeUrl(input: string | undefined | null): string | undefined {
  if (!input) return undefined
  const value = input.trim()
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return undefined
    return url.toString()
  } catch {
    return undefined
  }
}

/** 格式化 ISO 日期；无日期时返回空字符串 */
export function formatDate(iso: string | undefined, locale: LocaleCode): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}
