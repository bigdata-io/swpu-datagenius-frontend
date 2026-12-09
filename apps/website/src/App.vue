<script setup lang="ts">
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { motion } from '@swpu/shared'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import MobileNavigation from '@/components/layout/MobileNavigation.vue'
import { gsap, ScrollTrigger } from '@/lib/motion'
import { usePreferencesStore } from '@/stores/preferences'
import { updateDocumentTitle } from '@/router'

const route = useRoute()
const preferences = usePreferencesStore()

// 语言切换后同步标题，并让滚动触发器按新排版重新计算
watch(
  () => preferences.locale,
  () => {
    updateDocumentTitle(route.meta.titleKey)
    nextTick(() => ScrollTrigger.refresh())
  },
)

watch(
  () => route.fullPath,
  () => {
    nextTick(() => ScrollTrigger.refresh())
  },
)

function onEnter(element: Element, done: () => void): void {
  if (!preferences.motionEnabled || !(element instanceof HTMLElement)) {
    done()
    return
  }

  gsap.fromTo(
    element,
    { opacity: 0, y: motion.entry.pageY },
    {
      opacity: 1,
      y: 0,
      duration: motion.duration.base,
      ease: motion.ease.out,
      clearProps: 'transform,opacity',
      onComplete: done,
    },
  )
}

function onLeave(element: Element, done: () => void): void {
  if (!preferences.motionEnabled || !(element instanceof HTMLElement)) {
    done()
    return
  }

  gsap.to(element, {
    opacity: 0,
    y: -motion.entry.pageY / 2,
    duration: motion.duration.fast,
    ease: motion.ease.inOut,
    onComplete: done,
  })
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <MobileNavigation />

    <main class="flex-1">
      <RouterView v-slot="{ Component, route: current }">
        <Transition name="page" mode="out-in" @enter="onEnter" @leave="onLeave">
          <component :is="Component" :key="current.path" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>
