import type { Post, PostCategory } from '@swpu/types'

export const postCategories: PostCategory[] = ['article', 'devlog', 'news', 'event']

/**
 * 技术博客与动态。
 * 当前全部为占位条目：不伪造文章标题、作者、日期与正文。
 * 真实内容就绪后逐条替换，并将 placeholder 改为 false。
 */
export const posts: Post[] = [
  {
    slug: 'placeholder-article',
    title: {
      zh: '占位标题 · 技术文章',
      en: 'Placeholder title · Technical article',
    },
    excerpt: {
      zh: '这里是一篇技术文章的摘要占位，用于验证列表与详情页的排版结构。',
      en: 'A placeholder excerpt for a technical article, used to verify the list and detail layout.',
    },
    body: [
      {
        zh: '这是占位正文的第一段。真实文章发布后，整段内容会被替换。',
        en: 'This is the first placeholder paragraph. It will be replaced once a real article is published.',
      },
      {
        zh: '这是占位正文的第二段，用来检查行宽、段间距与中英文混排的可读性。',
        en: 'This is the second placeholder paragraph, used to check line width, paragraph spacing and mixed CJK/Latin readability.',
      },
    ],
    category: 'article',
    tags: ['占位标签', '待替换'],
    placeholder: true,
  },
  {
    slug: 'placeholder-devlog',
    title: {
      zh: '占位标题 · 项目开发记录',
      en: 'Placeholder title · Development log',
    },
    excerpt: {
      zh: '这里是一篇开发记录的摘要占位，用于记录项目的进展、决策与踩坑。',
      en: 'A placeholder excerpt for a development log, meant for progress, decisions and pitfalls.',
    },
    body: [
      {
        zh: '这是占位正文。开发记录通常包含背景、做法、遇到的问题与结论。',
        en: 'Placeholder body. A development log usually covers context, approach, problems hit and conclusions.',
      },
    ],
    category: 'devlog',
    tags: ['占位标签'],
    placeholder: true,
  },
  {
    slug: 'placeholder-news',
    title: {
      zh: '占位标题 · 团队动态',
      en: 'Placeholder title · Team news',
    },
    excerpt: {
      zh: '这里是一条团队动态的摘要占位，用于发布团队相关的通知与进展。',
      en: 'A placeholder excerpt for a team news item, used for announcements and progress.',
    },
    body: [
      {
        zh: '这是占位正文。真实动态发布后替换本段内容。',
        en: 'Placeholder body. Replace this paragraph once real news is published.',
      },
    ],
    category: 'news',
    tags: ['占位标签'],
    placeholder: true,
  },
  {
    slug: 'placeholder-event',
    title: {
      zh: '占位标题 · 活动通知',
      en: 'Placeholder title · Event notice',
    },
    excerpt: {
      zh: '这里是一条活动通知的摘要占位，用于发布活动信息。',
      en: 'A placeholder excerpt for an event notice.',
    },
    body: [
      {
        zh: '这是占位正文。活动时间、地点与报名方式以正式通知为准。',
        en: 'Placeholder body. Time, place and registration details are subject to the official notice.',
      },
    ],
    category: 'event',
    tags: ['占位标签'],
    placeholder: true,
  },
]

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
