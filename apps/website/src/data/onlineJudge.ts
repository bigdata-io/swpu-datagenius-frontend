import type { LocalizedText } from '@swpu/types'

/**
 * OnlineJudge 展示用占位屏。
 * 不包含任何真实题目、竞赛、用户或排名数据；仅用于占位视觉与布局。
 */
export interface OjScreen {
  id: string
  index: string
  /** 占位屏内部的大标题 */
  heading: LocalizedText
  /** 占位屏类型，决定骨架屏的排布 */
  variant: 'list' | 'timeline' | 'board'
}

export const ojScreens: OjScreen[] = [
  {
    id: 'problems',
    index: '01',
    heading: { zh: '题库与练习', en: 'Problem set & practice' },
    variant: 'list',
  },
  {
    id: 'contests',
    index: '02',
    heading: { zh: '竞赛与训练', en: 'Contests & training' },
    variant: 'timeline',
  },
  {
    id: 'ranking',
    index: '03',
    heading: { zh: '记录与排行', en: 'Records & ranking' },
    variant: 'board',
  },
]
