import type { FaqItem } from '@swpu/types'

/**
 * 招新常见问题。
 * 只回答理念与流程方向，不编造招新时间、报名链接与考核安排。
 */
export const faqs: FaqItem[] = [
  {
    id: 'when',
    question: {
      zh: '什么时候招新？',
      en: 'When does recruitment open?',
    },
    answer: {
      zh: '招新时间尚未公布，确定后会在本页与团队动态中通知。',
      en: 'Recruitment dates are not announced yet. They will be posted here and in team updates once confirmed.',
    },
  },
  {
    id: 'requirements',
    question: {
      zh: '需要什么基础？',
      en: 'What background do I need?',
    },
    answer: {
      zh: '没有硬性门槛。我们更看重动手意愿与持续投入，基础可以在实践中补齐。',
      en: 'There is no hard requirement. Willingness to build and sustained effort matter more; the fundamentals can be filled in through practice.',
    },
  },
  {
    id: 'direction',
    question: {
      zh: '只能选一个方向吗？',
      en: 'Do I have to pick one direction?',
    },
    answer: {
      zh: '三个方向平等开放，可以从任意一个开始，也可以跨方向参与。',
      en: 'All three directions are equally open. Start with any of them, and cross over whenever you like.',
    },
  },
  {
    id: 'apply',
    question: {
      zh: '如何报名？',
      en: 'How do I apply?',
    },
    answer: {
      zh: '报名通道开放后，本页会提供入口。在此之前可以先通过 GitHub 组织页面了解团队。',
      en: 'An application entry will appear on this page once it opens. Until then, you can get to know the team through the GitHub organization.',
    },
  },
]
