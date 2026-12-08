<script setup lang="ts">
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import MobileNavigation from '@/components/layout/MobileNavigation.vue'
import { usePreferencesStore } from '@/stores/preferences'
import { updateDocumentTitle } from '@/router'
import { ScrollTrigger } from '@/lib/motion'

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
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <MobileNavigation />

    <main class="flex-1">
      <RouterView v-slot="{ Component, route: current }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="current.path" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.24s var(--ease-brand);
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}

html[data-motion='off'] .page-enter-active,
html[data-motion='off'] .page-leave-active {
  transition: none;
}
</style>
