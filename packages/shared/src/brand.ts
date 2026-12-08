import type { AccentKey, DirectionSlug, NavItem } from '@swpu/types'

/** 三个方向在所有页面中的固定顺序：地位平等，顺序稳定 */
export const DIRECTION_ORDER: DirectionSlug[] = ['ai', 'internet', 'game']

/** 方向 → 品牌强调色（与 CSS token 一一对应） */
export const DIRECTION_ACCENT: Record<DirectionSlug, AccentKey> = {
  ai: 'blue',
  internet: 'teal',
  game: 'purple',
}

/**
 * 强调色的工具类集合。
 * 写死完整类名而非拼接字符串，保证 Tailwind 能静态扫描到。
 */
export const ACCENT_CLASS: Record<
  AccentKey,
  { text: string; bg: string; softBg: string; border: string; dot: string; ring: string }
> = {
  blue: {
    text: 'text-brand-blue',
    bg: 'bg-brand-blue',
    softBg: 'bg-brand-blue/10',
    border: 'border-brand-blue/30',
    dot: 'bg-brand-blue',
    ring: 'ring-brand-blue/40',
  },
  teal: {
    text: 'text-brand-teal',
    bg: 'bg-brand-teal',
    softBg: 'bg-brand-teal/10',
    border: 'border-brand-teal/30',
    dot: 'bg-brand-teal',
    ring: 'ring-brand-teal/40',
  },
  purple: {
    text: 'text-brand-purple',
    bg: 'bg-brand-purple',
    softBg: 'bg-brand-purple/10',
    border: 'border-brand-purple/30',
    dot: 'bg-brand-purple',
    ring: 'ring-brand-purple/40',
  },
}

/** 供 Canvas / SVG 使用的 CSS 变量引用，保证与样式 token 同源 */
export const ACCENT_CSS_VAR: Record<AccentKey, string> = {
  blue: 'var(--color-brand-blue)',
  teal: 'var(--color-brand-teal)',
  purple: 'var(--color-brand-purple)',
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', path: '/', labelKey: 'nav.home' },
  { key: 'about', path: '/about', labelKey: 'nav.about' },
  { key: 'directions', path: '/directions', labelKey: 'nav.directions' },
  { key: 'onlinejudge', path: '/onlinejudge', labelKey: 'nav.onlinejudge', emphasis: true },
  { key: 'members', path: '/members', labelKey: 'nav.members' },
  { key: 'recruitment', path: '/recruitment', labelKey: 'nav.recruitment' },
  { key: 'contact', path: '/contact', labelKey: 'nav.contact' },
]

export const STORAGE_KEYS = {
  locale: 'swpu-datagenius:locale',
  motion: 'swpu-datagenius:motion',
} as const
