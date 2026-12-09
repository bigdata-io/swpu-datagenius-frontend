import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { i18n } from '@/i18n'
import { siteConfig } from '@/config/site'
import HomeView from '@/views/HomeView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    /** 用于 document.title 的 i18n key */
    titleKey?: string
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { titleKey: 'meta.home' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { titleKey: 'meta.about' },
  },
  {
    path: '/directions',
    name: 'directions',
    component: () => import('@/views/DirectionsView.vue'),
    meta: { titleKey: 'meta.directions' },
  },
  {
    path: '/directions/:slug',
    name: 'direction-detail',
    component: () => import('@/views/DirectionDetailView.vue'),
    props: true,
    meta: { titleKey: 'meta.directions' },
  },
  {
    path: '/onlinejudge',
    name: 'onlinejudge',
    component: () => import('@/views/OnlineJudgeView.vue'),
    meta: { titleKey: 'meta.onlinejudge' },
  },
  {
    path: '/members',
    name: 'members',
    component: () => import('@/views/MembersView.vue'),
    meta: { titleKey: 'meta.members' },
  },
  {
    path: '/members/:id',
    name: 'member-detail',
    component: () => import('@/views/MemberDetailView.vue'),
    props: true,
    meta: { titleKey: 'meta.members' },
  },
  {
    path: '/recruitment',
    name: 'recruitment',
    component: () => import('@/views/RecruitmentView.vue'),
    meta: { titleKey: 'meta.recruitment' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { titleKey: 'meta.contact' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { titleKey: 'meta.notFound' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, top: 96, behavior: 'smooth' }
    }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

/** 标题跟随当前语言更新 */
export function updateDocumentTitle(titleKey?: string): void {
  if (typeof document === 'undefined') return
  const suffix = siteConfig.name
  document.title = titleKey ? `${i18n.global.t(titleKey)} — ${suffix}` : suffix
}

router.afterEach((to) => {
  updateDocumentTitle(to.meta.titleKey)
})

export default router
