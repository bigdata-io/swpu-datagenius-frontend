import type { Member } from '@swpu/types'
import { DIRECTION_ORDER } from '@swpu/shared'

/**
 * 团队成员。
 * 按入学级从 2018 到 2026 分组，当前全部为占位条目：不编造姓名、简介与个人介绍。
 * 真实成员资料就绪后，逐条替换 name / intro / bio / github / avatar，并将 placeholder 改为 false。
 */
export const GRADE_YEARS = Array.from({ length: 2026 - 2018 + 1 }, (_, index) => 2018 + index)

const placeholders: Member[] = GRADE_YEARS.map((grade, index) => ({
  id: `member-${grade}`,
  grade,
  name: {
    zh: `成员 ${String(index + 1).padStart(2, '0')}`,
    en: `Member ${String(index + 1).padStart(2, '0')}`,
  },
  intro: { zh: '', en: '' },
  direction: DIRECTION_ORDER[index % DIRECTION_ORDER.length]!,
  bio: {
    zh: '个人简介待补充。这里预留一段文字的位置，用于介绍成员关注的方向与正在做的事。',
    en: 'Bio to be added. This slot is reserved for a short introduction to what the member focuses on and is working on.',
  },
  github: undefined,
  avatar: undefined,
  placeholder: true,
}))

export const members: Member[] = placeholders

export function getMember(id: string): Member | undefined {
  return members.find((member) => member.id === id)
}
