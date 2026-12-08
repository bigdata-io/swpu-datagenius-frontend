import type { Direction, DirectionSlug } from '@swpu/types'

/**
 * 三个技术方向的内容。
 * 方向名称与技术主题来自团队定位，属于真实信息；实践方式为理念性描述，不涉及具体成果。
 */
export const directions: Direction[] = [
  {
    slug: 'ai',
    index: '01',
    accent: 'blue',
    name: { zh: 'Artificial Intelligence', en: 'Artificial Intelligence' },
    localName: { zh: '人工智能', en: 'Artificial Intelligence' },
    shortName: { zh: 'AI', en: 'AI' },
    tagline: {
      zh: '让模型解决真实问题',
      en: 'Make models solve real problems',
    },
    summary: {
      zh: '从经典机器学习到大语言模型应用，既关注方法本身，也关注它如何落地成能用的工具。',
      en: 'From classical machine learning to large language model applications — the method itself, and how it lands as something usable.',
    },
    topics: [
      { zh: '机器学习', en: 'Machine learning' },
      { zh: '深度学习', en: 'Deep learning' },
      { zh: '计算机视觉', en: 'Computer vision' },
      { zh: '自然语言处理', en: 'Natural language processing' },
      { zh: '大语言模型及应用', en: 'Large language models and applications' },
    ],
    practices: [
      { zh: '复现并改进经典方法', en: 'Reproduce and improve classic methods' },
      { zh: '围绕具体任务做数据与实验', en: 'Build datasets and experiments around concrete tasks' },
      { zh: '把模型能力封装成可用的工具', en: 'Package model capability into usable tools' },
    ],
    placeholder: false,
  },
  {
    slug: 'internet',
    index: '02',
    accent: 'teal',
    name: { zh: 'Internet Technology', en: 'Internet Technology' },
    localName: { zh: '互联网技术', en: 'Internet Technology' },
    shortName: { zh: 'Internet', en: 'Internet' },
    tagline: {
      zh: '把系统搭得稳，做得快',
      en: 'Systems that are solid and fast',
    },
    summary: {
      zh: '从界面到服务端、从单机到分布式，练习软件工程的完整链路。',
      en: 'From interface to backend, from a single machine to distributed systems — practicing the full software engineering chain.',
    },
    topics: [
      { zh: '前端开发', en: 'Frontend development' },
      { zh: '后端开发', en: 'Backend development' },
      { zh: '数据库', en: 'Databases' },
      { zh: '分布式系统', en: 'Distributed systems' },
      { zh: '云计算', en: 'Cloud computing' },
      { zh: '软件工程', en: 'Software engineering' },
    ],
    practices: [
      { zh: '搭建可维护的前后端工程', en: 'Build maintainable frontend and backend projects' },
      { zh: '设计数据模型与接口契约', en: 'Design data models and API contracts' },
      { zh: '练习部署、监控与性能优化', en: 'Practice deployment, monitoring and performance tuning' },
    ],
    placeholder: false,
  },
  {
    slug: 'game',
    index: '03',
    accent: 'purple',
    name: { zh: 'Game Development', en: 'Game Development' },
    localName: { zh: '游戏开发', en: 'Game Development' },
    shortName: { zh: 'Game', en: 'Game' },
    tagline: {
      zh: '玩法与手感决定一切',
      en: 'Gameplay and feel decide everything',
    },
    summary: {
      zh: '从引擎与程序到交互与玩法设计，把想法做成真正能玩的东西。',
      en: 'From engines and programming to interaction and gameplay design — turning ideas into things you can actually play.',
    },
    topics: [
      { zh: '游戏引擎', en: 'Game engines' },
      { zh: '游戏程序开发', en: 'Game programming' },
      { zh: '交互系统', en: 'Interaction systems' },
      { zh: '游戏玩法设计', en: 'Gameplay design' },
      { zh: '独立游戏开发', en: 'Indie game development' },
    ],
    practices: [
      { zh: '在引擎里实现核心玩法原型', en: 'Prototype core gameplay inside an engine' },
      { zh: '打磨交互反馈与手感', en: 'Polish interaction feedback and game feel' },
      { zh: '完成从原型到可发布的独立游戏', en: 'Take a prototype all the way to a shippable indie game' },
    ],
    placeholder: false,
  },
]

export function getDirection(slug: string): Direction | undefined {
  return directions.find((direction) => direction.slug === slug)
}

export function getNextDirection(slug: DirectionSlug): Direction {
  const index = directions.findIndex((direction) => direction.slug === slug)
  return directions[(index + 1) % directions.length]!
}
