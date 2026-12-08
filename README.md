# SWPU-DataGenius 官网前端

Frontend applications for the BigData team website and admin dashboard.

pnpm workspace 管理的 Vue 3 单体仓库，本次实现 `apps/website`。

```text
swpu-bigdata-frontend/
├── apps/website/          官网（Vue 3 + TS + Vite + Tailwind v4 + GSAP）
└── packages/
    ├── ui/                shadcn-vue 风格组件（Button / Badge / Accordion，基于 reka-ui）
    ├── shared/            品牌常量、导航结构、动效 token
    ├── types/             领域类型
    └── utils/             cn / 日期 / URL 规范化等
```

## 运行

```bash
pnpm install
pnpm dev          # 启动官网开发服务器
pnpm build        # 类型检查 + 生产构建
pnpm preview      # 预览构建产物
pnpm typecheck
```

## 内容在哪里改

| 内容 | 位置 |
| --- | --- |
| 中英文文案 | `apps/website/src/locales/{zh,en}.ts`（`en.ts` 以 `typeof zh` 校验结构一致） |
| 三个技术方向 | `apps/website/src/data/directions.ts` |
| 团队成员 | `apps/website/src/data/members.ts` |
| 文章与动态 | `apps/website/src/data/posts.ts` |
| 招新 FAQ | `apps/website/src/data/faq.ts` |
| OnlineJudge 占位屏 | `apps/website/src/data/onlineJudge.ts` |
| 站点入口配置 | `apps/website/src/config/site.ts` + `.env.local` |

占位数据都带 `placeholder: true` 与「占位」徽标，真实内容就绪后逐条替换即可。

## 对外入口的守卫

`VITE_OJ_URL`、`VITE_RECRUITMENT_APPLY_URL` 为空或非法时，前端展示「即将开放」并渲染禁用按钮，不会生成任何无效链接。参考 `apps/website/.env.example`。

## 设计系统

- 颜色 / 字体 / 圆角 / 动效曲线：`apps/website/src/styles/theme.css`（Tailwind v4 `@theme`）
- 动效时长与缓动参数：`packages/shared/src/motion.ts`
- 滚动触发指令：`v-reveal` / `v-mask` / `v-parallax`（`src/directives`）
- 局部 sticky 滚动驱动：`src/composables/useScrollStage.ts`（只读滚动进度，不接管滚动）
- 动效开关：页脚「动效 开/关」，并跟随 `prefers-reduced-motion`

## 字体

英文使用自托管的 Inter Variable（`@fontsource-variable/inter`）；中文优先使用系统中的 Noto Sans SC，回退到苹方 / 微软雅黑，避免依赖境外字体 CDN。

