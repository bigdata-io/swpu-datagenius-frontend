import type zh from './zh'

/**
 * English content.
 * Typed as `typeof zh` so any structural drift fails the type check.
 */
const en: typeof zh = {
  brand: {
    nameZh: '大数据智能与创新团队',
    nameEn: 'SWPU-DataGenius',
  },

  meta: {
    home: 'Home',
    about: 'About',
    directions: 'Directions',
    onlinejudge: 'OnlineJudge',
    members: 'Members',
    recruitment: 'Recruitment',
    contact: 'Contact',
    notFound: 'Page not found',
  },

  nav: {
    home: 'Home',
    about: 'About',
    directions: 'Directions',
    onlinejudge: 'OnlineJudge',
    members: 'Members',
    recruitment: 'Recruitment',
    contact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    language: 'Switch language',
    langCurrent: 'EN',
    langTarget: '中',
  },

  common: {
    placeholder: 'Placeholder',
    placeholderContent: 'Placeholder content',
    comingSoon: 'Coming soon',
    learnMore: 'Learn more',
    viewDetail: 'View details',
    back: 'Back',
    backHome: 'Back to home',
    github: 'GitHub organization',
    all: 'All',
    readMore: 'Read more',
    tbd: 'To be added',
    scroll: 'Scroll',
    close: 'Close',
  },

  hero: {
    eyebrow: 'SWPU-DataGenius · A multidisciplinary tech R&D team',
    titleLines: ['Build with Intelligence.', 'Create with Technology.'],
    subtitle: 'Explore the boundaries of technology and turn ideas into reality.',
    description:
      'Artificial intelligence, internet technology and game development — three directions that matter equally. Through exploration, product building, knowledge sharing and collaboration, we turn ideas into things that actually run.',
    primaryCta: 'Explore the team',
    secondaryCta: 'OnlineJudge',
    scrollHint: 'Scroll',
    pillars: {
      ai: 'Artificial Intelligence',
      internet: 'Internet Technology',
      game: 'Game Development',
    },
  },

  about: {
    chapter: '01',
    label: 'About',
    labelZh: '关于我们',
    titleLines: ['A team that actually', 'builds what it imagines'],
    lead: 'Founded in 2018, the Big Data Intelligence and Innovation Team (SWPU-DataGenius) is jointly established by the Data Science and Big Data Technology teaching group of the School of Computer Science, the Intelligent and Networked Systems Research Center, and the Sugon Application Innovation Center. Artificial intelligence, internet technology and game development run here as three parallel tracks.',
    body: [
      'The team started out in big data technology. Its core research has now fully shifted to the frontiers of artificial intelligence: deep learning, large models, computer vision, natural language processing, intelligent game development and full-stack intelligent systems.',
      'We run a training system that treats academic research and engineering practice as equally important: AI algorithm design, model training and deployment, and intelligent system development, each trained end to end from theory to product.',
    ],
    facts: [
      { value: '2018', label: 'Founded' },
      { value: '3', label: 'Parallel technical directions' },
      { value: '1', label: 'OnlineJudge platform' },
    ],
    outcomesTitle: 'Where members go',
    outcomes: [
      'Since its founding, the team has built a solid record in both graduate study and industry employment. Some members work in R&D roles at companies such as Xiaomi and Tencent; others continue their studies at universities including UESTC, Chongqing University, Southwestern University of Finance and Economics and Zhengzhou University.',
      'We keep our focus on academic competitions and hands-on projects, giving members a rigorous and practical path to grow in AI.',
    ],
    principlesTitle: 'How we work',
    principles: [
      { title: 'Build first', text: 'Ideas have to land as something that runs. Start rough, then iterate.' },
      { title: 'Equal ground', text: 'No direction outranks another, and collaboration follows interest and problems.' },
      { title: 'Share openly', text: 'Write down the process and the conclusions so the next person walks less far.' },
    ],
    photoCaption: 'Team photo placeholder · to be replaced with a real photo',
    photoCaptionSecondary: 'Event photo placeholder · to be replaced with a real photo',
  },

  directions: {
    chapter: '02',
    label: 'Directions',
    labelZh: '技术方向',
    titleLines: ['Three parallel', 'technical tracks'],
    lead: 'The three directions are equal. Each grows on its own and crosses the others. You can start from any of them.',
    detailCta: 'View direction details',
    scrollHint: 'Scroll to switch direction',
    tapHint: 'Tap to switch direction',
    topicsTitle: 'Topics we focus on',
    practicesTitle: 'What we practice',
    projectsTitle: 'Featured projects',
    projectsNote: 'Project showcase pending: this slot is reserved for real project material.',
    next: 'Next direction',
    backToList: 'Back to directions',
    notFound: 'Direction not found',
  },

  onlineJudge: {
    chapter: '03',
    label: 'OnlineJudge',
    labelZh: '在线评测平台',
    titleLines: ['The team’s', 'OnlineJudge platform'],
    lead: 'OnlineJudge is an important product of the team. Platform material is not public yet, so this area uses clearly marked placeholders.',
    status: 'Coming soon',
    statusAvailable: 'Live',
    featuresTitle: 'What the platform offers',
    features: [
      {
        index: '01',
        title: 'Problem set & practice',
        text: 'Problems, difficulty tiers and practice paths will be added once the platform opens.',
      },
      {
        index: '02',
        title: 'Contests & training',
        text: 'Contest schedules and training plans will be announced after platform material is confirmed.',
      },
      {
        index: '03',
        title: 'Records & ranking',
        text: 'Personal records and rankings are subject to what the platform actually provides.',
      },
    ],
    screenLabel: 'Platform screenshot placeholder',
    screenHint: 'To be replaced with a real screenshot',
    visit: 'Visit the platform',
    visitDisabled: 'Coming soon',
    detail: 'Read the product overview',
    notice: 'This is placeholder content. No real platform data is connected.',
    howToEnableTitle: 'How to enable real content',
    howToEnable:
      'Set VITE_OJ_URL in apps/website/.env.local and replace the placeholder entries in src/data/onlineJudge.ts.',
  },

  members: {
    chapter: '04',
    label: 'Members',
    labelZh: '团队成员',
    titleLines: ['The people', 'who build it'],
    lead: 'Member information is pending. Below are field placeholders: name, direction, bio and GitHub address.',
    notice: 'Member entries are placeholder data. The field structure is ready; real profiles will replace them.',
    photoPlaceholder: 'Photo placeholder',
    placeholderBadge: 'Placeholder',
    nameLabel: 'Name',
    roleLabel: 'Role',
    directionLabel: 'Direction',
    bioLabel: 'Bio',
    githubLabel: 'GitHub',
    viewProfile: 'View member profile',
    filterLabel: 'Filter by direction',
    backToList: 'Back to members',
    notFound: 'Member not found',
    countUnit: 'members',
  },

  insights: {
    chapter: '05',
    label: 'Blog & Updates',
    labelZh: '技术博客与动态',
    titleLines: ['Write the', 'process down'],
    lead: 'Technical articles, development logs, team news and event notices. There are no real posts yet, so the entries below are placeholders.',
    notice: 'Post entries are placeholder data used to verify the list and detail layout. Real posts will replace them.',
    categories: {
      all: 'All',
      article: 'Articles',
      devlog: 'Dev logs',
      news: 'Team news',
      event: 'Events',
    },
    filterLabel: 'Category',
    tagsLabel: 'Tags',
    readMore: 'Read more',
    empty: 'Nothing here yet for this category.',
    placeholderNotice: 'This is a placeholder post used to verify the article layout. It will be replaced by a real post.',
    backToList: 'Back to posts',
    notFound: 'Post not found',
    authorLabel: 'Author',
    dateLabel: 'Published',
  },

  recruitment: {
    chapter: '05',
    label: 'Recruitment',
    labelZh: '招新培养',
    titleLines: ['Recruit', 'and grow'],
    lead: 'We welcome people who like building things and are willing to put in the work. Dates and application details will be announced separately.',
    principlesTitle: 'How we grow people',
    principles: [
      { index: '01', title: 'Research and engineering', text: 'AI algorithm design, model training and deployment, and intelligent system development are all trained systematically.' },
      { index: '02', title: 'From theory to product', text: 'Hands-on projects run through the whole training process, so members build complete engineering capability step by step.' },
      { index: '03', title: 'Role ready', text: 'Aimed at frontier roles such as AI algorithm engineer and intelligent system development engineer.' },
    ],
    applyTitle: 'Application',
    apply: 'Apply now',
    applyDisabled: 'Applications open soon',
    applyNote: 'Recruitment dates and application details are not announced yet. They will be posted here and in team updates.',
    secondaryCta: 'See what we are building',
    faqTitle: 'FAQ',
  },

  footer: {
    tagline: 'Build with Intelligence. Create with Technology.',
    taglineZh: '探索技术边界，将创意转化为现实。',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    contactTbd: 'Contact details to be added',
    github: 'GitHub organization',
    copyright: 'SWPU-DataGenius',
    rights: 'All rights reserved',
    motionTitle: 'Motion',
    motionOn: 'On',
    motionOff: 'Off',
    motionHint: 'Everything stays usable with motion turned off',
    languageTitle: 'Language',
  },

  pages: {
    about: {
      title: 'About SWPU-DataGenius',
      lead: 'The Big Data Intelligence and Innovation Team: artificial intelligence, internet technology and game development as parallel tracks.',
      whatTitle: 'What we do',
      what: [
        { title: 'Explore', text: 'Keep learning and experimenting across the three directions, and put new methods to work.' },
        { title: 'Build products', text: 'Turn ideas into things that run and can be demonstrated.' },
        { title: 'Share knowledge', text: 'Capture the process, the pitfalls and the conclusions as articles and docs.' },
        { title: 'Collaborate', text: 'Practice teamwork and engineering habits in shared projects.' },
      ],
      directionsCta: 'See the three directions',
    },
    directions: {
      title: 'Directions',
      lead: 'The three directions are equal. Open any of them for topics, practices and details.',
    },
    onlinejudge: {
      title: 'OnlineJudge',
      lead: 'The team’s online judge platform. Platform material is not public yet, so this page shows clearly marked placeholders.',
    },
    members: {
      title: 'Members',
      lead: 'Member information is pending. What you see are field placeholders.',
    },
    blog: {
      title: 'Blog & Updates',
      lead: 'Technical articles, development logs, team news and event notices.',
    },
    recruitment: {
      title: 'Recruitment',
      lead: 'Big Data Intelligence and Innovation Team · Recruitment dates and application details will be announced separately.',
    },
    contact: {
      title: 'Contact',
      lead: 'Contact details are to be added. You can follow the team through the GitHub organization.',
      githubLabel: 'GitHub organization',
      emailLabel: 'Email',
      addressLabel: 'Address',
      note: 'The fields above are placeholders. Real contact details will replace them automatically.',
    },
    notFound: {
      title: 'Page not found',
      lead: 'The address you visited does not exist, or it has moved.',
      cta: 'Back to home',
    },
  },
}

export default en
