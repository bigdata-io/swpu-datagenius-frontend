import type { Member } from '@swpu/types'
import { DIRECTION_ORDER } from '@swpu/shared'

/**
 * 团队成员。
 * 当前全部为占位条目：不编造姓名、职务与个人介绍。
 * 真实成员资料就绪后，逐条替换 name / role / bio / github / avatar，并将 placeholder 改为 false。
 */
const placeholders: Member[] = Array.from({ length: 6 }, (_, index) => {
  const order = index % DIRECTION_ORDER.length
  return {
    id: `member-${String(index + 1).padStart(2, '0')}`,
    name: {
      zh: `成员占位 ${String(index + 1).padStart(2, '0')}`,
      en: `Member placeholder ${String(index + 1).padStart(2, '0')}`,
    },
    role: {
      zh: '角色待补充',
      en: 'Role to be added',
    },
    direction: DIRECTION_ORDER[order]!,
    bio: {
      zh: '个人简介待补充。这里预留一段文字的位置，用于介绍成员关注的方向与正在做的事。',
      en: 'Bio to be added. This slot is reserved for a short introduction to what the member focuses on and is working on.',
    },
    github: undefined,
    avatar: undefined,
    placeholder: true,
  }
})

export const members: Member[] = placeholders

export function getMember(id: string): Member | undefined {
  return members.find((member) => member.id === id)
}
